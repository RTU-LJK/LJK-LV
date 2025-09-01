// src/PageScrollRestoration.tsx
import {useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import type { ReactNode } from 'react'

interface Props { children: ReactNode }

export default function PageScrollRestoration({ children }: Props) {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash)
      if (el) { el.scrollIntoView({ behavior: 'smooth' }); return }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname, hash])

  return <>{children}</>
}
