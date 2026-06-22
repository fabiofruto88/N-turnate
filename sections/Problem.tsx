"use client"

import Box from "@mui/material/Box"
import Container from "@mui/material/Container"
import Grid from "@mui/material/Grid"
import Card from "@mui/material/Card"
import Stack from "@mui/material/Stack"
import Typography from "@mui/material/Typography"
import { Clock, FileX, TriangleAlert, TrendingDown } from "lucide-react"
import { FadeUp, Stagger, StaggerItem } from "@/components/motion/MotionPrimitives"
import type { ProblemItem } from "@/types"

const PROBLEMS: ProblemItem[] = [
  {
    icon: Clock,
    title: "Filas interminables",
    description: "Camiones esperando horas en la entrada del puerto, quemando combustible y tiempo productivo.",
  },
  {
    icon: FileX,
    title: "Papeleo manual",
    description: "Documentos físicos que se pierden, se duplican y retrasan cada autorización de ingreso.",
  },
  {
    icon: TriangleAlert,
    title: "Cero visibilidad",
    description: "No saber dónde está tu vehículo ni en qué etapa del proceso se encuentra en cada momento.",
  },
  {
    icon: TrendingDown,
    title: "Sobrecostos ocultos",
    description: "Demoras que se traducen en multas, horas extra y entregas incumplidas a tus clientes.",
  },
]

export default function Problem() {
  return (
    <Box id="problema" component="section" sx={{ py: { xs: 8, md: 12 }, bgcolor: "grey.50" }}>
      <Container>
        <FadeUp sx={{ textAlign: "center", maxWidth: 720, mx: "auto", mb: { xs: 5, md: 7 } }}>
          <Typography variant="overline" sx={{ color: "secondary.dark", fontWeight: 700, letterSpacing: 1.5 }}>
            El problema
          </Typography>
          <Typography variant="h2" sx={{ mt: 1, mb: 2, fontSize: { xs: "1.9rem", md: "2.5rem" } }}>
            Mover carga por el puerto sigue siendo un caos
          </Typography>
          <Typography color="text.secondary" sx={{ fontSize: "1.1rem" }}>
            Cada minuto perdido en la terminal le cuesta dinero a tu empresa. Estos son los dolores que viven los
            transportadores todos los días.
          </Typography>
        </FadeUp>

        <Stagger>
          <Grid container spacing={3}>
            {PROBLEMS.map((p) => {
              const Icon = p.icon
              return (
                <Grid key={p.title} size={{ xs: 12, sm: 6, md: 3 }}>
                  <StaggerItem sx={{ height: "100%" }}>
                    <Card
                      variant="outlined"
                      sx={{
                        height: "100%",
                        p: 3,
                        borderColor: "divider",
                        transition: "transform .25s, box-shadow .25s, border-color .25s",
                        "&:hover": {
                          transform: "translateY(-6px)",
                          boxShadow: "0 18px 40px -22px rgba(10,37,64,0.45)",
                          borderColor: "secondary.main",
                        },
                      }}
                    >
                      <Stack spacing={2}>
                        <Box
                          sx={{
                            width: 52,
                            height: 52,
                            borderRadius: 2.5,
                            display: "grid",
                            placeItems: "center",
                            bgcolor: "rgba(244,87,87,0.1)",
                            color: "#D64545",
                          }}
                        >
                          <Icon size={26} />
                        </Box>
                        <Typography variant="h6">{p.title}</Typography>
                        <Typography color="text.secondary" variant="body2">
                          {p.description}
                        </Typography>
                      </Stack>
                    </Card>
                  </StaggerItem>
                </Grid>
              )
            })}
          </Grid>
        </Stagger>
      </Container>
    </Box>
  )
}
