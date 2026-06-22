"use client"

import { motion } from "framer-motion"
import Box from "@mui/material/Box"

/**
 * Stylized port scene: crane, stacked containers, water, and a truck
 * that drives in from the left on a loop.
 */
export default function PortIllustration() {
  return (
    <Box
      component="svg"
      viewBox="0 0 520 360"
      sx={{ width: "100%", height: "auto", display: "block", maxWidth: 560 }}
      role="img"
      aria-label="Ilustración de un puerto con grúa, contenedores y un tractocamión"
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#15406A" />
          <stop offset="100%" stopColor="#0A2540" />
        </linearGradient>
        <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0E3357" />
          <stop offset="100%" stopColor="#061E36" />
        </linearGradient>
      </defs>

      {/* backdrop */}
      <rect x="0" y="0" width="520" height="360" rx="24" fill="url(#sky)" />
      <rect x="0" y="250" width="520" height="110" fill="url(#water)" />

      {/* water shimmer */}
      {[270, 295, 320].map((y, i) => (
        <motion.line
          key={y}
          x1="20"
          x2="500"
          y1={y}
          y2={y}
          stroke="#00C896"
          strokeOpacity={0.18}
          strokeWidth={2}
          strokeDasharray="6 14"
          animate={{ x1: [20, 0, 20], x2: [500, 480, 500] }}
          transition={{ duration: 5 + i, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        />
      ))}

      {/* gantry crane */}
      <g stroke="#33D4AC" strokeWidth="5" fill="none" strokeLinecap="round">
        <line x1="360" y1="70" x2="360" y2="250" />
        <line x1="470" y1="100" x2="470" y2="250" />
        <line x1="330" y1="70" x2="500" y2="70" />
      </g>
      <motion.g
        animate={{ y: [0, 26, 0] }}
        transition={{ duration: 3.4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      >
        <line x1="415" y1="70" x2="415" y2="120" stroke="#33D4AC" strokeWidth="3" />
        <rect x="398" y="120" width="34" height="22" rx="3" fill="#00C896" />
      </motion.g>

      {/* stacked containers */}
      {[
        { x: 60, y: 210, c: "#00C896" },
        { x: 116, y: 210, c: "#F5A623" },
        { x: 88, y: 182, c: "#2E8BFF" },
        { x: 172, y: 210, c: "#2E8BFF" },
        { x: 228, y: 210, c: "#00C896" },
        { x: 200, y: 182, c: "#F5A623" },
      ].map((b, i) => (
        <g key={i}>
          <rect x={b.x} y={b.y} width="52" height="26" rx="3" fill={b.c} opacity={0.92} />
          <line x1={b.x + 13} y1={b.y} x2={b.x + 13} y2={b.y + 26} stroke="#06231B" strokeOpacity={0.25} />
          <line x1={b.x + 26} y1={b.y} x2={b.x + 26} y2={b.y + 26} stroke="#06231B" strokeOpacity={0.25} />
          <line x1={b.x + 39} y1={b.y} x2={b.x + 39} y2={b.y + 26} stroke="#06231B" strokeOpacity={0.25} />
        </g>
      ))}

      {/* truck driving in */}
      <motion.g
        initial={{ x: -160 }}
        animate={{ x: [-160, 60, 60, 540] }}
        transition={{
          duration: 7,
          times: [0, 0.4, 0.6, 1],
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      >
        <g transform="translate(0,238)">
          <rect x="40" y="-30" width="78" height="34" rx="4" fill="#EDF1F5" />
          <rect x="118" y="-22" width="30" height="26" rx="4" fill="#00C896" />
          <rect x="124" y="-16" width="16" height="11" rx="2" fill="#0A2540" />
          <circle cx="62" cy="10" r="9" fill="#0A2540" stroke="#33D4AC" strokeWidth="2.5" />
          <circle cx="100" cy="10" r="9" fill="#0A2540" stroke="#33D4AC" strokeWidth="2.5" />
          <circle cx="132" cy="10" r="9" fill="#0A2540" stroke="#33D4AC" strokeWidth="2.5" />
        </g>
      </motion.g>
    </Box>
  )
}
