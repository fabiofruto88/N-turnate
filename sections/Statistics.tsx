"use client"

import { useState } from "react"
import Box from "@mui/material/Box"
import Container from "@mui/material/Container"
import Grid from "@mui/material/Grid"
import Stack from "@mui/material/Stack"
import Typography from "@mui/material/Typography"
import { motion } from "framer-motion"
import { useCountUp } from "@/hooks/useCountUp"
import type { StatItem } from "@/types"

const STATS: StatItem[] = [
  { value: 70, suffix: "%", label: "Menos tiempo de espera en la terminal" },
  { value: 100, suffix: "%", label: "Documentación digital y trazable" },
  { value: 3, suffix: "x", label: "Más vehículos procesados por jornada" },
  { value: 24, suffix: "/7", label: "Monitoreo de la operación en tiempo real" },
]

function Stat({ item, active }: { item: StatItem; active: boolean }) {
  const display = useCountUp({ target: item.value, active, decimals: item.decimals ?? 0 })
  return (
    <Stack spacing={1} alignItems="center" textAlign="center">
      <Typography
        sx={{ fontWeight: 800, fontSize: { xs: "2.6rem", md: "3.4rem" }, lineHeight: 1, color: "secondary.main" }}
      >
        {item.prefix}
        {display}
        {item.suffix}
      </Typography>
      <Typography sx={{ color: "rgba(255,255,255,0.74)", maxWidth: 220 }}>{item.label}</Typography>
    </Stack>
  )
}

export default function Statistics() {
  const [active, setActive] = useState(false)

  return (
    <Box component="section" sx={{ py: { xs: 8, md: 12 }, bgcolor: "primary.main", color: "common.white" }}>
      <Container>
        <Box
          component={motion.div}
          onViewportEnter={() => setActive(true)}
          viewport={{ once: true, amount: 0.4 }}
        >
          <Stack spacing={2} textAlign="center" sx={{ mb: { xs: 5, md: 8 }, maxWidth: 640, mx: "auto" }}>
            <Typography variant="h2" sx={{ fontSize: { xs: "1.9rem", md: "2.5rem" } }}>
              Resultados que se sienten en la operación
            </Typography>
            <Typography sx={{ color: "rgba(255,255,255,0.74)", fontSize: "1.1rem" }}>
              Cifras que reflejan el impacto de digitalizar el paso de tu flota por el puerto.
            </Typography>
          </Stack>

          <Grid container spacing={{ xs: 5, md: 3 }}>
            {STATS.map((s) => (
              <Grid key={s.label} size={{ xs: 6, md: 3 }}>
                <Stat item={s} active={active} />
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    </Box>
  )
}
