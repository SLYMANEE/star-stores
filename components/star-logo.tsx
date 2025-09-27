"use client"

import Image from "next/image"

export function StarLogo({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <div className={`${className} flex items-center justify-center relative`}>
      <Image src="/star-stores-logo.jpg" alt="Star Stores Logo" fill className="object-contain" priority />
    </div>
  )
}

export function StarLogoWithText({ className = "w-auto h-8" }: { className?: string }) {
  return (
    <div className={`${className} flex items-center space-x-2`}>
      <StarLogo className="w-8 h-8" />
      <span className="text-xl font-bold text-foreground">Star Stores</span>
    </div>
  )
}
