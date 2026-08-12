'use client'

import { Moon, Sun } from 'lucide-react'

import { THEME_STORAGE_KEY } from './ThemeScript'

/**
 * The current theme lives on `<html data-theme>`, so the toggle needs no
 * React state: both icons are rendered and CSS shows the right one. That keeps
 * the server and client markup identical and avoids a mount flicker.
 */
export function ThemeToggle({ className = '' }: { className?: string }) {
  const toggle = () => {
    const root = document.documentElement
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'
    root.setAttribute('data-theme', next)
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next)
    } catch {
      // Storage can be unavailable (private mode); the theme still switches.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch colour theme"
      className={`inline-flex size-11 items-center justify-center text-ink transition-colors hover:text-accent ${className}`.trim()}
    >
      <Sun className="size-[1.15rem] dark:hidden" aria-hidden="true" />
      <Moon className="hidden size-[1.15rem] dark:block" aria-hidden="true" />
    </button>
  )
}
