"use client"

import Box from "@mui/material/Box"
import Container from "@mui/material/Container"
import Grid from "@mui/material/Grid"
import Stack from "@mui/material/Stack"
import Typography from "@mui/material/Typography"
import { ClipboardCheck, QrCode, Truck, ShieldCheck } from "lucide-react"
import { motion } from "framer-motion"
import { FadeUp, MotionBox } from "@/components/motion/MotionPrimitives"
import type { ProcessStep } from "@/types"

const STEPS: ProcessStep[] = [
  {
    step: 1,
    icon: ClipboardCheck,
    title: "Pre-registro digital",
    description: "El conductor agenda su cita y carga los documentos desde el celular antes de llegar al puerto.",
  },
  {
    step: 2,
    icon: QrCode,
    title: "Ingreso con QR",
    description: "Un código único valida la identidad y autoriza el acceso en segundos, sin filas ni papeles.",
  },
  {
    step: 3,
    icon: Truck,
    title: "Cargue monitoreado",
    description: "Cada etapa del cargue se registra en tiempo real con notificaciones para todos los involucrados.",
  },
  {
    step: 4,
    icon: ShieldCheck,
    title: "Salida certificada",
    description: "La salida queda documentada con trazabilidad completa y evidencia digital de toda la operación.",
  },
]

export default function Solution() {
  return (
    <Box id="solucion" component="section" sx={{ py: { xs: 8, md: 12 } }}>
      <Container>
        <FadeUp sx={{ textAlign: "center", maxWidth: 720, mx: "auto", mb: { xs: 6, md: 9 } }}>
          <Typography variant="overline" sx={{ color: "secondary.dark", fontWeight: 700, letterSpacing: 1.5 }}>
            La solución
          </Typography>
          <Typography variant="h2" sx={{ mt: 1, mb: 2, fontSize: { xs: "1.9rem", md: "2.5rem" } }}>
            Un flujo digital de principio a fin
          </Typography>
          <Typography color="text.secondary" sx={{ fontSize: "1.1rem" }}>
            PortGate conecta cada paso del vehículo por la terminal en una sola plataforma.
          </Typography>
        </FadeUp>

        {/* Animated timeline */}
        <Box sx={{ position: "relative", mb: { xs: 0, md: 2 } }}>
          {/* base line (desktop) */}
          <Box
            aria-hidden
            sx={{
              display: { xs: "none", md: "block" },
              position: "absolute",
              top: 36,
              left: "12.5%",
              right: "12.5%",
              height: 4,
              borderRadius: 2,
              bgcolor: "grey.100",
            }}
          />
          {/* progress fill */}
          <MotionBox
            aria-hidden
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 2, ease: "easeInOut" }}
            sx={{
              display: { xs: "none", md: "block" },
              position: "absolute",
              top: 36,
              left: "12.5%",
              right: "12.5%",
              height: 4,
              borderRadius: 2,
              bgcolor: "secondary.main",
              transformOrigin: "left center",
            }}
          />
          {/* truck travelling along the line */}
          <MotionBox
            aria-hidden
            initial={{ left: "12.5%", opacity: 0 }}
            whileInView={{ left: "87.5%", opacity: [0, 1, 1, 1, 0] }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 2, ease: "easeInOut" }}
            sx={{
              display: { xs: "none", md: "grid" },
              placeItems: "center",
              position: "absolute",
              top: 16,
              width: 44,
              height: 44,
              ml: "-22px",
              borderRadius: "50%",
              bgcolor: "primary.main",
              color: "common.white",
              boxShadow: "0 8px 20px -6px rgba(10,37,64,0.5)",
              zIndex: 2,
            }}
          >
            <Truck size={22} />
          </MotionBox>

          <Grid container spacing={4}>
            {STEPS.map((s, i) => {
              const Icon = s.icon
              return (
                <Grid key={s.step} size={{ xs: 12, sm: 6, md: 3 }}>
                  <MotionBox
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.5, delay: i * 0.18, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Stack alignItems={{ xs: "flex-start", md: "center" }} textAlign={{ xs: "left", md: "center" }} spacing={2}>
                      <Box
                        sx={{
                          position: "relative",
                          width: 76,
                          height: 76,
                          borderRadius: "50%",
                          display: "grid",
                          placeItems: "center",
                          bgcolor: "common.white",
                          border: "4px solid",
                          borderColor: "secondary.main",
                          color: "primary.main",
                        }}
                      >
                        <Icon size={30} />
                        <Box
                          sx={{
                            position: "absolute",
                            top: -6,
                            right: -6,
                            width: 26,
                            height: 26,
                            borderRadius: "50%",
                            bgcolor: "primary.main",
                            color: "common.white",
                            fontSize: 13,
                            fontWeight: 700,
                            display: "grid",
                            placeItems: "center",
                          }}
                        >
                          {s.step}
                        </Box>
                      </Box>
                      <Typography variant="h6">{s.title}</Typography>
                      <Typography color="text.secondary" variant="body2" sx={{ maxWidth: 240 }}>
                        {s.description}
                      </Typography>
                    </Stack>
                  </MotionBox>
                </Grid>
              )
            })}
          </Grid>
        </Box>
      </Container>
    </Box>
  )
}
