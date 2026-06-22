import Box from "@mui/material/Box"
import Typography from "@mui/material/Typography"

interface LogoProps {
  /** Render the wordmark in white (for dark backgrounds). */
  light?: boolean
}

/**
 * PortGate wordmark: an abstract "gate" mark plus the brand name.
 */
export default function Logo({ light = false }: LogoProps) {
  const textColor = light ? "#FFFFFF" : "primary.main"

  return (
    <Box sx={{ display: "inline-flex", alignItems: "center", gap: 1.25 }}>
      <Box
        component="svg"
        viewBox="0 0 32 32"
        sx={{ width: 30, height: 30, flexShrink: 0 }}
        aria-hidden="true"
      >
        <rect x="2" y="2" width="28" height="28" rx="8" fill="#0A2540" />
        <path d="M9 22V11a7 7 0 0 1 14 0v11" stroke="#00C896" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <rect x="14.5" y="15" width="3" height="9" rx="1.5" fill="#00C896" />
      </Box>
      <Typography
        component="span"
        sx={{ fontWeight: 800, fontSize: "1.2rem", letterSpacing: "-0.02em", color: textColor }}
      >
        Port
        <Box component="span" sx={{ color: "secondary.main" }}>
          Gate
        </Box>
      </Typography>
    </Box>
  )
}
