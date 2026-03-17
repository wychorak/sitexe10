"use client"
import { ReactNode } from 'react'

// Lenis smooth scroll removed — native scroll is faster and more performant
export default function LenisProvider({ children }: { children: ReactNode }) {
  return <>{children}</>
}
