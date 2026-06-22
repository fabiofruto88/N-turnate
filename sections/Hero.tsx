"use client"

import Box from "@mui/material/Box"
import Container from "@mui/material/Container"
import Grid from "@mui/material/Grid"
import Stack from "@mui/material/Stack"
import Typography from "@mui/material/Typography"
import Button from "@mui/material/Button"
import Chip from "@mui/material/Chip"
import { ArrowRight, CirclePlay, MapPin } from "lucide-react"
import Particles from "@/components/Particles"
import PortIllustration from "@/components/PortIllustration"
import { FadeUp, MotionBox } from "@/components/motion/MotionPrimitives"
import { useContactModal } from "@/components/ContactModal"

export default function Hero() {
  const { openModal } = useContactModal()

  return (
    <Box
      id="top"
      component="section"
      sx={{
        position: "relative",
        bgcolor: "primary.main",
        color: "common.white",
        overflow: "hidden",
        pt: { xs: 14, md: 20 },
        pb: { xs: 10, md: 16 },
      }}
    >
      <Particles />
      {/* glow accent */}
      <Box
        aria-hidden
        sx={{
          position: "absolute",
          top: -120,
          right: -80,
          width: 420,
          height: 420,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(0,200,150,0.22), transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <Container sx={{ position: "relative" }}>
        <Grid container spacing={{ xs: 6, md: 4 }} alignItems="center">
          <Grid size={{ xs: 12, md: 6 }}>
            <Stack spacing={3} alignItems="flex-start">
              <FadeUp>
                <Chip
                  icon={<Box component={MapPin} size={15} sx={{ color: "secondary.main !important" }} />}
                  label="Logística portuaria en el Caribe"
                  sx={{
                    bgcolor: "rgba(255,255,255,0.08)",
                    color: "common.white",
                    border: "1px solid rgba(255,255,255,0.16)",
                  }}
                />
              </FadeUp>

              <FadeUp delay={0.05}>
                <Typography variant="h1" sx={{ fontSize: { xs: "2.4rem", sm: "3.1rem", md: "3.6rem" } }}>
                  El control total de tu{" "}
                  <Box component="span" sx={{ color: "secondary.main" }}>
                    tractomula
                  </Box>{" "}
                  en el puerto
                </Typography>
              </FadeUp>

              <FadeUp delay={0.1}>
                <Typography sx={{ fontSize: { xs: "1.05rem", md: "1.2rem" }, color: "rgba(255,255,255,0.78)", maxWidth: 520 }}>
                  PortGate digitaliza el ingreso, cargue y salida de vehículos de carga. Menos filas, cero papeleo y
                  trazabilidad en tiempo real para tu operación.
                </Typography>
              </FadeUp>

              <FadeUp delay={0.15}>
                <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ width: { xs: "100%", sm: "auto" } }}>
                  <Button
                    variant="contained"
                    color="secondary"
                    size="large"
                    onClick={openModal}
                    endIcon={<ArrowRight size={18} />}
                  >
                    Solicitar demo
                  </Button>
                  <Button
                    href="#solucion"
                    variant="outlined"
                    size="large"
                    startIcon={<CirclePlay size={18} />}
                    sx={{
                      color: "common.white",
                      borderColor: "rgba(255,255,255,0.4)",
                      "&:hover": { borderColor: "common.white", bgcolor: "rgba(255,255,255,0.06)" },
                    }}
                  >
                    Ver cómo funciona
                  </Button>
                </Stack>
              </FadeUp>
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <MotionBox
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
              sx={{ display: "flex", justifyContent: { xs: "center", md: "flex-end" } }}
            >
              <PortIllustration />
            </MotionBox>
          </Grid>
        </Grid>
      </Container>
    </Box>
  )
}
