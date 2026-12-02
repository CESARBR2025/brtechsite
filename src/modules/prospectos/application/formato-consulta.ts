/** Formatos compartidos por el panel y el aviso de consulta al dueño. */
export function formatearTelefono(telefono: string): string {
  return telefono.length === 10
    ? `${telefono.slice(0, 3)} ${telefono.slice(3, 6)} ${telefono.slice(6)}`
    : `+${telefono}`
}

export function fechaReunionLocal(instante: Date): string {
  const partes = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Mexico_City", year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(instante)
  const valor = (tipo: string) => partes.find((p) => p.type === tipo)!.value
  return `${valor("year")}-${valor("month")}-${valor("day")}`
}

export function formatearCita(inicio: string): string {
  const partes = new Intl.DateTimeFormat("es-MX", {
    timeZone: "America/Mexico_City", weekday: "short", day: "numeric", month: "short",
    hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  }).formatToParts(new Date(inicio))
  const valor = (tipo: string) => partes.find((p) => p.type === tipo)!.value
  return `${valor("weekday")} ${valor("day")} ${valor("month")}, ${valor("hour")}:${valor("minute")}`
}

export function enlaceWhatsAppProspecto(datos: {
  nombre: string
  telefono: string
  cita: { inicio: string; modalidad: "videollamada" | "llamada" } | null
}): string {
  const { nombre, telefono, cita } = datos
  let mensaje = `Hola ${nombre}, soy César de BR TECH. Recibí tu mensaje y me gustaría platicar sobre tu negocio.`
  if (cita) {
    const instante = new Date(cita.inicio)
    const fecha = new Intl.DateTimeFormat("es-MX", {
      timeZone: "America/Mexico_City", weekday: "long", day: "numeric", month: "long",
    }).format(instante).replace(",", "")
    const hora = new Intl.DateTimeFormat("es-MX", {
      timeZone: "America/Mexico_City", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
    }).format(instante)
    mensaje = `Hola ${nombre}, soy César de BR TECH. Te confirmo nuestra consulta por ${cita.modalidad} el ${fecha} a las ${hora}. ¿Te queda bien?`
  }
  return `https://wa.me/${telefono.length === 10 ? `52${telefono}` : telefono}?text=${encodeURIComponent(mensaje)}`
}
