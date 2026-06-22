"use client"

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react"
import Dialog from "@mui/material/Dialog"
import DialogTitle from "@mui/material/DialogTitle"
import DialogContent from "@mui/material/DialogContent"
import IconButton from "@mui/material/IconButton"
import TextField from "@mui/material/TextField"
import MenuItem from "@mui/material/MenuItem"
import Button from "@mui/material/Button"
import Stack from "@mui/material/Stack"
import Box from "@mui/material/Box"
import Typography from "@mui/material/Typography"
import { X, CircleCheckBig, Loader2 } from "lucide-react"
import type { ContactFormValues } from "@/types"

interface ContactModalContextValue {
  openModal: () => void
}

const ContactModalContext = createContext<ContactModalContextValue | null>(null)

/** Hook used by any CTA button to trigger the demo request dialog. */
export function useContactModal(): ContactModalContextValue {
  const ctx = useContext(ContactModalContext)
  if (!ctx) throw new Error("useContactModal must be used within <ContactModalProvider>")
  return ctx
}

const FLOTA_OPTIONS = ["1 - 5 vehículos", "6 - 20 vehículos", "21 - 50 vehículos", "Más de 50 vehículos"]

const EMPTY_FORM: ContactFormValues = { nombre: "", empresa: "", whatsapp: "", flota: "" }

export function ContactModalProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle")
  const [form, setForm] = useState<ContactFormValues>(EMPTY_FORM)

  const openModal = useCallback(() => {
    setStatus("idle")
    setForm(EMPTY_FORM)
    setOpen(true)
  }, [])

  const handleClose = useCallback(() => setOpen(false), [])

  const handleChange = (field: keyof ContactFormValues) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("submitting")
    // Simulated submission — wire to a server action / CRM endpoint in production.
    setTimeout(() => setStatus("success"), 1100)
  }

  const value = useMemo(() => ({ openModal }), [openModal])

  return (
    <ContactModalContext.Provider value={value}>
      {children}

      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="xs"
        fullWidth
        slotProps={{ paper: { sx: { borderRadius: 4, p: { xs: 1, sm: 2 } } } }}
      >
        <IconButton
          onClick={handleClose}
          aria-label="Cerrar"
          sx={{ position: "absolute", top: 12, right: 12, color: "text.secondary" }}
        >
          <X size={20} />
        </IconButton>

        {status === "success" ? (
          <DialogContent sx={{ textAlign: "center", py: 6 }}>
            <Box
              sx={{
                width: 64,
                height: 64,
                borderRadius: "50%",
                bgcolor: "rgba(0,200,150,0.12)",
                display: "grid",
                placeItems: "center",
                mx: "auto",
                mb: 2.5,
                color: "secondary.dark",
              }}
            >
              <CircleCheckBig size={32} />
            </Box>
            <Typography variant="h5" gutterBottom>
              ¡Solicitud recibida!
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 3 }}>
              Nuestro equipo te contactará por WhatsApp en menos de 24 horas para coordinar tu demo.
            </Typography>
            <Button variant="contained" color="secondary" onClick={handleClose}>
              Listo
            </Button>
          </DialogContent>
        ) : (
          <>
            <DialogTitle sx={{ pr: 6, pb: 0 }}>
              <Typography variant="h5" component="span">
                Hablemos de tu operación
              </Typography>
              <Typography color="text.secondary" variant="body2" sx={{ mt: 0.5 }}>
                Cuéntanos sobre tu flota y agendamos una demo personalizada.
              </Typography>
            </DialogTitle>
            <DialogContent sx={{ pt: 3 }}>
              <Box component="form" onSubmit={handleSubmit}>
                <Stack spacing={2.25}>
                  <TextField
                    label="Nombre completo"
                    value={form.nombre}
                    onChange={handleChange("nombre")}
                    required
                    fullWidth
                    size="small"
                  />
                  <TextField
                    label="Empresa"
                    value={form.empresa}
                    onChange={handleChange("empresa")}
                    required
                    fullWidth
                    size="small"
                  />
                  <TextField
                    label="WhatsApp"
                    value={form.whatsapp}
                    onChange={handleChange("whatsapp")}
                    required
                    fullWidth
                    size="small"
                    placeholder="+57 300 000 0000"
                    inputMode="tel"
                  />
                  <TextField
                    label="Vehículos en flota"
                    value={form.flota}
                    onChange={handleChange("flota")}
                    required
                    fullWidth
                    size="small"
                    select
                  >
                    {FLOTA_OPTIONS.map((opt) => (
                      <MenuItem key={opt} value={opt}>
                        {opt}
                      </MenuItem>
                    ))}
                  </TextField>
                  <Button
                    type="submit"
                    variant="contained"
                    color="secondary"
                    size="large"
                    disabled={status === "submitting"}
                    startIcon={
                      status === "submitting" ? (
                        <Box
                          component={Loader2}
                          size={18}
                          sx={{ animation: "spin 0.8s linear infinite", "@keyframes spin": { to: { transform: "rotate(360deg)" } } }}
                        />
                      ) : undefined
                    }
                  >
                    {status === "submitting" ? "Enviando..." : "Solicitar demo"}
                  </Button>
                </Stack>
              </Box>
            </DialogContent>
          </>
        )}
      </Dialog>
    </ContactModalContext.Provider>
  )
}
