import type { LucideIcon } from "lucide-react"

export interface NavLink {
  label: string
  href: string
}

export interface ProblemItem {
  icon: LucideIcon
  title: string
  description: string
}

export interface ProcessStep {
  step: number
  icon: LucideIcon
  title: string
  description: string
}

export interface StatItem {
  /** Numeric target the counter animates to. */
  value: number
  /** Optional prefix shown before the number (e.g. "$"). */
  prefix?: string
  /** Optional suffix shown after the number (e.g. "%", "h", "x"). */
  suffix?: string
  /** Decimal places to render while counting. */
  decimals?: number
  label: string
}

export interface AudienceItem {
  icon: LucideIcon
  title: string
  description: string
  points: string[]
}

export interface PortItem {
  name: string
  region: string
  /** Position as a percentage of the radar container (0-100). */
  x: number
  y: number
}

export interface ContactFormValues {
  nombre: string
  empresa: string
  whatsapp: string
  flota: string
}
