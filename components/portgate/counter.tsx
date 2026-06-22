'use client'

import { useEffect, useRef, useState } from 'react'

type CounterProps = {
  target: number
  prefix?: string
  suffix?: string
  decimals?: number
  thousands?: boolean
}

function format(value: number, decimals: number, thousands: boolean) {
  const fixed = value.toFixed(decimals)
  if (!thousands) return fixed
  const [intPart, decPart] = fixed.split('.')
  const grouped = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, '.')
  return decPart ? `${grouped},${decPart}` : grouped
}

export function Counter({
  target,
  prefix = '',
  suffix = '',
  decimals = 0,
  thousands = false,
}: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const [value, setValue] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          observer.unobserve(entry.target)
          if (reduce) {
            setValue(target)
            return
          }
          const duration = 1600
          const startTime = performance.now()
          const tick = (now: number) => {
            const t = Math.min(1, (now - startTime) / duration)
            const eased = 1 - Math.pow(1 - t, 3)
            setValue(target * eased)
            if (t < 1) raf = requestAnimationFrame(tick)
          }
          raf = requestAnimationFrame(tick)
        }
      },
      { threshold: 0.4 },
    )
    observer.observe(el)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [target])

  return (
    <span ref={ref}>
      {prefix}
      {format(value, decimals, thousands)}
      {suffix}
    </span>
  )
}
