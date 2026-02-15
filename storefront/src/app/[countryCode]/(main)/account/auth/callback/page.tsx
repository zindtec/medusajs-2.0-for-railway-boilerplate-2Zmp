"use client"

import { useSearchParams, useParams, useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import {
  validateGoogleCallback,
  refreshAuthToken,
  createCustomerFromSocial,
} from "@lib/data/google-auth"
import { Text } from "@medusajs/ui"

export default function AuthCallbackPage() {
  const searchParams = useSearchParams()
  const params = useParams()
  const router = useRouter()
  const countryCode = (params?.countryCode as string) || "us"
  const [status, setStatus] = useState<"loading" | "error">("loading")
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  useEffect(() => {
    const code = searchParams.get("code")
    const state = searchParams.get("state")

    if (!code) {
      setStatus("error")
      setErrorMessage("Missing authorization code")
      return
    }

    let cancelled = false

    const run = async () => {
      const result = await validateGoogleCallback(code, state ?? undefined)
      if (cancelled) return
      if (result.error) {
        setStatus("error")
        setErrorMessage(result.error)
        return
      }
      const decoded = result.decoded
      const shouldCreateCustomer =
        decoded && (decoded.actor_id === "" || !decoded.actor_id)
      const email =
        decoded?.user_metadata?.email as string | undefined

      if (shouldCreateCustomer && email) {
        const createResult = await createCustomerFromSocial(email)
        if (cancelled) return
        if (createResult?.error) {
          setStatus("error")
          setErrorMessage(createResult.error)
          return
        }
        await refreshAuthToken()
        if (cancelled) return
      }

      router.replace(`/${countryCode}/account`)
      router.refresh()
    }

    run()
    return () => {
      cancelled = true
    }
  }, [searchParams, countryCode, router])

  if (status === "error") {
    return (
      <div className="flex flex-col items-center justify-center min-h-[200px] px-4">
        <Text className="text-ui-fg-error mb-4">{errorMessage}</Text>
        <a
          href={`/${countryCode}/account`}
          className="text-ui-fg-interactive hover:underline"
        >
          Back to account
        </a>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[200px] px-4">
      <Text className="text-ui-fg-muted">Completing sign-in…</Text>
    </div>
  )
}
