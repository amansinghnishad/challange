import { useEffect, useState } from 'react'

export type Theme = 'light' | 'dark' | 'system'

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === 'undefined') return 'light'
    const stored = localStorage.getItem('theme') as Theme | null
    return stored ?? 'system'
  })

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'system') {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)')
      const apply = () => root.classList.toggle('dark', prefersDark.matches)
      apply()
      const listener = (e: MediaQueryListEvent) => root.classList.toggle('dark', e.matches)
      prefersDark.addEventListener?.('change', listener)
      localStorage.removeItem('theme')
      return () => prefersDark.removeEventListener?.('change', listener)
    } else {
      root.classList.toggle('dark', theme === 'dark')
      localStorage.setItem('theme', theme)
    }
  }, [theme])

  return { theme, setTheme }
}
