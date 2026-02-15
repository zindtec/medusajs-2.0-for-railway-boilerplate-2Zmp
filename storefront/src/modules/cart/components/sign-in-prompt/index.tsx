"use client"

import LocalizedClientLink from "@modules/common/components/localized-client-link"

const SignInPrompt = () => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <p className="text-xs tracking-[0.15em] uppercase font-semibold text-foreground mb-1 text-center">
          Already have an account?
        </p>
        <p className="text-sm text-muted-foreground leading-relaxed text-center">
          Sign in for a smoother checkout and to save your preferences.
        </p>
      </div>
      <LocalizedClientLink href="/account" className="shrink-0 rounded-[7px] text-center">
        <button
          type="button"
          className="border border-foreground bg-black text-white px-6 py-2.5 text-[11px] tracking-[0.2em] uppercase font-semibold hover:bg-foreground hover:text-background transition-all duration-300 rounded-[7px]"
          data-testid="sign-in-button"
        >
          Sign in
        </button>
      </LocalizedClientLink>
    </div>
  )
}

export default SignInPrompt
