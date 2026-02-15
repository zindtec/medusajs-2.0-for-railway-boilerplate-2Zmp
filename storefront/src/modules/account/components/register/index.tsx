"use client"

import { useActionState, useState } from "react"
import Input from "@modules/common/components/input"
import { LOGIN_VIEW } from "@modules/account/templates/login-template"
import ErrorMessage from "@modules/checkout/components/error-message"
import { SubmitButton } from "@modules/checkout/components/submit-button"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { signup } from "@lib/data/customer"
import { getGoogleAuthUrl } from "@lib/data/google-auth"
import { Button } from "@medusajs/ui"

type Props = {
  setCurrentView: (view: LOGIN_VIEW) => void
}

const Register = ({ setCurrentView }: Props) => {
  const [message, formAction] = useActionState(signup, null)
  const [googleError, setGoogleError] = useState<string | null>(null)
  const [googleLoading, setGoogleLoading] = useState(false)

  const handleGoogleSignUp = async () => {
    setGoogleError(null)
    setGoogleLoading(true)
    try {
      const result = await getGoogleAuthUrl()
      if (result.error) {
        setGoogleError(result.error)
        return
      }
      if (result.location) {
        window.location.href = result.location
        return
      }
      if (result.token) {
        window.location.reload()
        return
      }
    } finally {
      setGoogleLoading(false)
    }
  }

  return (
    <div
      className="max-w-sm flex flex-col items-center"
      data-testid="register-page"
    >
      <h1 className="text-large-semi uppercase mb-6">
        Become a Bijoux Lune Member
      </h1>
      <p className="text-center text-base-regular text-ui-fg-base mb-4">
        Create your Bijoux Lune Member profile, and get access to an enhanced
        shopping experience.
      </p>

      <Button
        type="button"
        variant="secondary"
        className="w-full mb-4"
        onClick={handleGoogleSignUp}
        disabled={googleLoading}
      >
        {googleLoading ? "Redirecting…" : "Continue with Google"}
      </Button>

      <div className="relative w-full my-4">
        <span className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-ui-border-base" />
        </span>
        <span className="relative flex justify-center text-xs uppercase text-ui-fg-muted bg-white px-2">
          or
        </span>
      </div>

      <form className="w-full flex flex-col" action={formAction}>
        <div className="flex flex-col w-full gap-y-2">
          <Input
            label="First name"
            name="first_name"
            required
            autoComplete="given-name"
            data-testid="first-name-input"
          />
          <Input
            label="Last name"
            name="last_name"
            required
            autoComplete="family-name"
            data-testid="last-name-input"
          />
          <Input
            label="Email"
            name="email"
            required
            type="email"
            autoComplete="email"
            data-testid="email-input"
          />
          <Input
            label="Phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            data-testid="phone-input"
          />
          <Input
            label="Password"
            name="password"
            required
            type="password"
            autoComplete="new-password"
            data-testid="password-input"
          />
        </div>
        <ErrorMessage error={message} data-testid="register-error" />
        <ErrorMessage error={googleError} data-testid="google-register-error-message" />
        <span className="text-center text-ui-fg-base text-small-regular mt-6">
          By creating an account, you agree to Bijoux Lune&apos;s{" "}
          <LocalizedClientLink href="/privacy" className="underline">
            Privacy Policy
          </LocalizedClientLink>{" "}
          and{" "}
          <LocalizedClientLink href="/terms-of-service" className="underline">
            Terms of Use
          </LocalizedClientLink>
          .
        </span>
        <SubmitButton className="w-full mt-6" data-testid="register-button">
          Join
        </SubmitButton>
      </form>
      <span className="text-center text-ui-fg-base text-small-regular mt-6">
        Already a member?{" "}
        <button
          onClick={() => setCurrentView(LOGIN_VIEW.SIGN_IN)}
          className="underline"
        >
          Sign in
        </button>
        .
      </span>
    </div>
  )
}

export default Register
