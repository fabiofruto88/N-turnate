"use client"

import { useEffect, useState } from "react"
import AppBar from "@mui/material/AppBar"
import Toolbar from "@mui/material/Toolbar"
import Container from "@mui/material/Container"
import Box from "@mui/material/Box"
import Button from "@mui/material/Button"
import IconButton from "@mui/material/IconButton"
import Drawer from "@mui/material/Drawer"
import Stack from "@mui/material/Stack"
import { Menu, X } from "lucide-react"
import Logo from "@/components/Logo"
import { useContactModal } from "@/components/ContactModal"
import type { NavLink } from "@/types"

const LINKS: NavLink[] = [
  { label: "Problema", href: "#problema" },
  { label: "Solución", href: "#solucion" },
  { label: "Cobertura", href: "#cobertura" },
  { label: "Para quién", href: "#para-quien" },
]

export default function Navbar() {
  const { openModal } = useContactModal()
  const [scrolled, setScrolled] = useState(false)
  const [drawer, setDrawer] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        bgcolor: scrolled ? "rgba(255,255,255,0.85)" : "transparent",
        backdropFilter: scrolled ? "saturate(180%) blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid" : "1px solid transparent",
        borderColor: "divider",
        transition: "background-color .3s, border-color .3s",
        color: "primary.main",
      }}
    >
      <Container>
        <Toolbar disableGutters sx={{ minHeight: { xs: 64, md: 76 }, gap: 2 }}>
          <Box component="a" href="#top" sx={{ display: "inline-flex", textDecoration: "none" }} aria-label="PortGate inicio">
            <Logo />
          </Box>

          <Box sx={{ flexGrow: 1 }} />

          <Stack direction="row" spacing={1} sx={{ display: { xs: "none", md: "flex" }, alignItems: "center" }}>
            {LINKS.map((l) => (
              <Button key={l.href} href={l.href} color="inherit" sx={{ fontWeight: 600, px: 1.5 }}>
                {l.label}
              </Button>
            ))}
            <Button variant="contained" color="secondary" onClick={openModal} sx={{ ml: 1.5 }}>
              Solicitar demo
            </Button>
          </Stack>

          <IconButton
            onClick={() => setDrawer(true)}
            sx={{ display: { xs: "inline-flex", md: "none" }, color: "primary.main" }}
            aria-label="Abrir menú"
          >
            <Menu />
          </IconButton>
        </Toolbar>
      </Container>

      <Drawer anchor="right" open={drawer} onClose={() => setDrawer(false)}>
        <Box sx={{ width: 280, p: 3 }} role="presentation">
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 4 }}>
            <Logo />
            <IconButton onClick={() => setDrawer(false)} aria-label="Cerrar menú">
              <X size={20} />
            </IconButton>
          </Box>
          <Stack spacing={1}>
            {LINKS.map((l) => (
              <Button
                key={l.href}
                href={l.href}
                color="inherit"
                fullWidth
                onClick={() => setDrawer(false)}
                sx={{ justifyContent: "flex-start", fontWeight: 600, py: 1.25 }}
              >
                {l.label}
              </Button>
            ))}
            <Button
              variant="contained"
              color="secondary"
              fullWidth
              sx={{ mt: 2 }}
              onClick={() => {
                setDrawer(false)
                openModal()
              }}
            >
              Solicitar demo
            </Button>
          </Stack>
        </Box>
      </Drawer>
    </AppBar>
  )
}
