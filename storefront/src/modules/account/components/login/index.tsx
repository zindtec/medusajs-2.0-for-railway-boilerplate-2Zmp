"use client"

import { login } from "@lib/data/customer"
import { LOGIN_VIEW } from "@modules/account/templates/login-template"
import ErrorMessage from "@modules/checkout/components/error-message"
import { SubmitButton } from "@modules/checkout/components/submit-button"
import Input from "@modules/common/components/input"
import { useActionState, useState } from "react"
import { getGoogleAuthUrl } from "@lib/data/google-auth"
import { Button } from "@medusajs/ui"

type Props = {
  setCurrentView: (view: LOGIN_VIEW) => void
}

const Login = ({ setCurrentView }: Props) => {
  const [message, formAction] = useActionState(login, null)
  const [googleError, setGoogleError] = useState<string | null>(null)
  const [googleLoading, setGoogleLoading] = useState(false)

  const handleGoogleLogin = async () => {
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
      className="max-w-sm w-full flex flex-col items-center"
      data-testid="login-page"
    >
      <h1 className="text-large-semi uppercase mb-6">Welcome back</h1>
      <p className="text-center text-base-regular text-ui-fg-base mb-8">
        Sign in to access an enhanced shopping experience.
      </p>

      <Button
        type="button"
        variant="secondary"
        className="w-full mb-4"
        onClick={handleGoogleLogin}
        disabled={googleLoading}
      >
        {googleLoading ? "Redirecting…" : "Login with Google"}
      </Button>

      <div className="relative w-full my-4">
        <span className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-ui-border-base" />
        </span>
        <span className="relative flex justify-center text-xs uppercase text-ui-fg-muted bg-white px-2">
          or
        </span>
      </div>

      <form className="w-full" action={formAction}>
        <div className="flex flex-col w-full gap-y-2">
          <Input
            label="Email"
            name="email"
            type="email"
            title="Enter a valid email address."
            autoComplete="email"
            required
            data-testid="email-input"
          />
          <Input
            label="Password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            data-testid="password-input"
          />
        </div>
        <ErrorMessage error={message} data-testid="login-error-message" />
        <ErrorMessage error={googleError} data-testid="google-login-error-message" />
        <SubmitButton data-testid="sign-in-button" className="w-full mt-6">
          Sign in
        </SubmitButton>
      </form>
      <span className="text-center text-ui-fg-base text-small-regular mt-6">
        Not a member?{" "}
        <button
          onClick={() => setCurrentView(LOGIN_VIEW.REGISTER)}
          className="underline"
          data-testid="register-button"
        >
          Join us
        </button>
        .
      </span>
    </div>
  )
}

export default Login
