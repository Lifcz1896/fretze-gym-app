import { useEffect, useRef, useState } from 'react'

/** Misst die Breite eines Elements und aktualisiert sie bei Grössenänderung. */
export function useBreite<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [breite, setBreite] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setBreite(e.contentRect.width))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return [ref, breite] as const
}
