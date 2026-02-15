"use client"

export default function AnnouncementBar() {
  return (
    <div
      className="relative top-0 left-0 right-0 h-[30px] flex items-center justify-center z-50 w-full !bg-black border-0 border-b border-b-white/[0.16]"
      role="region"
      aria-label="Top main header"
    >
      <p className="text-[10px] tracking-[0.2em] uppercase font-medium text-white">
        Free Shipping Above £80 · 2-Year Warranty
      </p>
    </div>
  )
}
