"use client"

import type { ReactNode } from "react"
import { motion, type Variants } from "framer-motion"
import Box, { type BoxProps } from "@mui/material/Box"

const MotionBox = motion.create(Box)

/** Shared easing + timing tokens so every section feels consistent. */
export const EASE = [0.22, 1, 0.36, 1] as const

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE },
  },
}

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
}

interface FadeUpProps extends BoxProps {
  children: ReactNode
  /** Optional manual delay in seconds. */
  delay?: number
}

/**
 * Fades + slides its content up when scrolled into view. Animates once.
 */
export function FadeUp({ children, delay = 0, ...boxProps }: FadeUpProps) {
  return (
    <MotionBox
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      variants={{
        hidden: { opacity: 0, y: 32 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, ease: EASE, delay },
        },
      }}
      {...boxProps}
    >
      {children}
    </MotionBox>
  )
}

interface StaggerProps extends BoxProps {
  children: ReactNode
}

/**
 * Parent wrapper that staggers any <StaggerItem> children on view.
 */
export function Stagger({ children, ...boxProps }: StaggerProps) {
  return (
    <MotionBox
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={staggerContainer}
      {...boxProps}
    >
      {children}
    </MotionBox>
  )
}

interface StaggerItemProps extends BoxProps {
  children: ReactNode
}

export function StaggerItem({ children, ...boxProps }: StaggerItemProps) {
  return (
    <MotionBox variants={fadeUpVariants} {...boxProps}>
      {children}
    </MotionBox>
  )
}

export { MotionBox }
