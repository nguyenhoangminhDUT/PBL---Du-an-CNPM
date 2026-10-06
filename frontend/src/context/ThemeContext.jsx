import { createContext, useContext, useState, useEffect } from 'react'

const ThemeContext = createContext(null)

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(() => {
    const saved = localStorage.getItem('pbl_theme')
    if (saved) return saved
    return 'dark' // Mặc định dark mode
  })

  useEffect(() => {
    const root = document.documentElement
    const applyTheme = (t) => {
      if (t === 'dark') {
        root.classList.add('dark')
        root.classList.remove('light')
        root.style.colorScheme = 'dark'
      } else if (t === 'light') {
        root.classList.remove('dark')
        root.classList.add('light')
        root.style.colorScheme = 'light'
      } else if (t === 'system') {
        const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches
        if (isDark) {
          root.classList.add('dark')
          root.classList.remove('light')
          root.style.colorScheme = 'dark'
        } else {
          root.classList.remove('dark')
          root.classList.add('light')
          root.style.colorScheme = 'light'
        }
      }
    }

    applyTheme(theme)
    localStorage.setItem('pbl_theme', theme)

    if (theme === 'system') {
      const media = window.matchMedia('(prefers-color-scheme: dark)')
      const listener = (e) => applyTheme(e.matches ? 'dark' : 'light')
      media.addEventListener('change', listener)
      return () => media.removeEventListener('change', listener)
    }
  }, [theme])

  const setTheme = (newTheme) => {
    setThemeState(newTheme)
  }

  const toggleTheme = () => {
    setThemeState(prev => (prev === 'dark' ? 'light' : 'dark'))
  }

  const isDark = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme, isDark }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider')
  return ctx
}
