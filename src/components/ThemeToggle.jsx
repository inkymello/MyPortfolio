import { useEffect, useState } from 'react'
import { THEME_KEY, applyTheme, getPreferredTheme } from '../theme'

export default function ThemeToggle() {
  const [theme, setTheme] = useState(() =>
    typeof document === 'undefined'
      ? 'dark'
      : document.documentElement.getAttribute('data-theme') || getPreferredTheme()
  )

  useEffect(() => {
    applyTheme(theme)
  }, [theme])

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: light)')

    const onSystemChange = () => {
      try {
        if (localStorage.getItem(THEME_KEY)) return
      } catch {
        return
      }
      setTheme(media.matches ? 'light' : 'dark')
    }

    media.addEventListener('change', onSystemChange)
    return () => media.removeEventListener('change', onSystemChange)
  }, [])

  const nextTheme = theme === 'dark' ? 'light' : 'dark'

  const toggleTheme = () => {
    const applied = applyTheme(nextTheme)
    try {
      localStorage.setItem(THEME_KEY, applied)
    } catch {
      // Theme still applies for this session if storage is unavailable.
    }
    setTheme(applied)
  }

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={`Switch to ${nextTheme} mode`}
      title={`Switch to ${nextTheme} mode`}
    >
      {theme === 'dark' ? (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 3v2M12 19v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M3 12h2M19 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4 7 7 0 0 0 20 14.5z" />
        </svg>
      )}
    </button>
  )
}
