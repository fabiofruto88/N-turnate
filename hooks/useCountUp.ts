"use client"

import { useEffect, useRef, useState } from "react"

interface UseCountUpOptions {
  /** Final value to count to. */
  target: number
  /** Whether the animation should run (e.g. when in view). */
  active: boolean
  /** Duration in milliseconds. */
  duration?: number
  /** Decimal places. */
  decimals?: number
}

/**
 * requestAnimationFrame-based count-up with an ease-out curve.
 * Runs once when `active` first becomes true.
 */
export function useCountUp({ target, active, duration = 1800, decimals = 0 }: UseCountUpOptions): string {
  const [value, setValue] = useState(0)
  const startedRef = useRef(false)

  useEffect(() => {
    if (!active || startedRef.current) return
    startedRef.current = true

    let frame = 0
    const start = performance.now()

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(target * eased)
      if (progress < 1) {
        frame = requestAnimationFrame(tick)
      } else {
        setValue(target)
      }
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [active, target, duration])

  return value.toLocaleString("es-CO", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })
}
