"use server"

import { sdk } from "@lib/config"
import { getCacheTag, setAuthToken, getAuthHeaders } from "./cookies"
import { revalidateTag } from "next/cache"

/** Start Google OAuth: returns redirect URL or sets token if already logged in. */
export async function getGoogleAuthUrl(): Promise<{
  location?: string
  token?: string
  error?: string
}> {
  try {
    const result = await sdk.auth.login("customer", "google", {})
    if (typeof result === "string") {
      await setAuthToken(result)
      const customerCacheTag = await getCacheTag("customers")
      revalidateTag(customerCacheTag)
      return { token: result }
    }
    if (result && typeof result === "object" && "location" in result) {
      return { location: (result as { location: string }).location }
    }
    return { error: "Invalid response from auth" }
  } catch (err: unknown) {
    return { error: err instanceof Error ? err.message : "Google sign-in failed" }
  }
}

function decodeJwtPayload(token: string): Record<string, unknown> | null {
  try {
    const parts = token.split(".")
    if (parts.length !== 3) return null
    const payload = parts[1].replace(/-/g, "+").replace(/_/g, "/")
    return JSON.parse(Buffer.from(payload, "base64").toString()) as Record<
      string,
      unknown
    >
  } catch {
    return null
  }
}

/** Validate Google OAuth callback, set token, return decoded payload. */
export async function validateGoogleCallback(
  code: string,
  state?: string
): Promise<{
  decoded?: { actor_id?: string; user_metadata?: Record<string, unknown> }
  error?: string
}> {
  try {
    const query: Record<string, string> = { code }
    if (state) query.state = state
    const token = await sdk.auth.callback("customer", "google", query)
    if (!token || typeof token !== "string") return { error: "No token returned" }
    await setAuthToken(token)
    const customerCacheTag = await getCacheTag("customers")
    revalidateTag(customerCacheTag)
    const decoded = decodeJwtPayload(token) as
      | { actor_id?: string; user_metadata?: Record<string, unknown> }
      | null
    return { decoded: decoded ?? undefined }
  } catch (err: unknown) {
    return {
      error: err instanceof Error ? err.message : "Callback validation failed",
    }
  }
}

/** Refresh auth token (e.g. after creating customer from social login). */
export async function refreshAuthToken(): Promise<{ error?: string }> {
  try {
    const token = await sdk.auth.refresh()
    if (token && typeof token === "string") {
      await setAuthToken(token)
      const customerCacheTag = await getCacheTag("customers")
      revalidateTag(customerCacheTag)
    }
    return {}
  } catch (err: unknown) {
    return {
      error: err instanceof Error ? err.message : "Refresh failed",
    }
  }
}

/** Create customer with email only (for first-time Google sign-in). */
export async function createCustomerFromSocial(email: string) {
  const headers = await getAuthHeaders()
  if (!headers || !("authorization" in headers)) {
    return { error: "Not authenticated" }
  }
  return sdk.store.customer
    .create({ email }, {}, headers)
    .then(async () => {
      const customerCacheTag = await getCacheTag("customers")
      revalidateTag(customerCacheTag)
      return { error: null }
    })
    .catch((err) => ({ error: err?.message ?? String(err) }))
}
