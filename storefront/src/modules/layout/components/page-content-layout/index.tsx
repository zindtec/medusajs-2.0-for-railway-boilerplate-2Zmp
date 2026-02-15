"use client"

export default function PageContentLayout({
  title,
  subtitle,
  children,
}: {
  title: string
  subtitle?: string
  children: React.ReactNode
}) {
  return (
    <div className="w-full min-h-[60vh]">
      <div className="container mx-auto px-4 py-10 sm:py-14 max-w-4xl">
        <header className="text-center mb-12">
          <h1 className="text-xl sm:text-2xl tracking-[0.2em] uppercase font-semibold text-foreground">
            {title}
          </h1>
          {subtitle && (
            <p className="text-sm text-muted-foreground mt-2 tracking-wide">
              {subtitle}
            </p>
          )}
        </header>
        <div className="text-foreground">{children}</div>
      </div>
    </div>
  )
}
