import { useEffect } from 'react'
import type { Darstellung } from '../data/types'

/** Setzt die Darstellung auf <html> und passt die iOS-Statusleiste an. */
export function useDarstellung(darstellung: Darstellung) {
  useEffect(() => {
    const root = document.documentElement
    if (darstellung === 'navy') root.dataset.theme = 'navy'
    else delete root.dataset.theme
    const bg = getComputedStyle(root).getPropertyValue('--c-bg').trim()
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', bg)
  }, [darstellung])
}
