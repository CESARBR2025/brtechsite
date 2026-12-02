import { DURACION_MINUTOS, ZONA_HORARIA } from "@/src/modules/prospectos/domain/disponibilidad"

export function horaConsulta(inicio: string): string {
  return new Intl.DateTimeFormat("es-MX", {
    timeZone: ZONA_HORARIA, hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  }).format(new Date(inicio))
}

export function fechaConsulta(inicio: string, corta = false): string {
  const texto = new Intl.DateTimeFormat("es-MX", {
    timeZone: ZONA_HORARIA, weekday: corta ? "short" : "long", day: "numeric", month: corta ? "short" : "long",
  }).format(new Date(inicio)).replace(",", "")
  // Pastilla: «Jue 3 dic»; frase: «jueves 3 de diciembre»
  return corta ? texto.replace(" de ", " ").replace(/^./, (c) => c.toUpperCase()) : texto
}

export function enlaceCalendario(inicio: string, modalidad: "videollamada" | "llamada"): string {
  const fecha = new Date(inicio)
  const fin = new Date(fecha.getTime() + DURACION_MINUTOS * 60_000)
  const utc = (instante: Date) => instante.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "")
  const parametros = new URLSearchParams({
    action: "TEMPLATE", text: "Consulta con BR TECH", dates: `${utc(fecha)}/${utc(fin)}`,
    details: `Consulta sin costo por ${modalidad}. Te confirmamos por WhatsApp en menos de 24 horas hábiles.`,
    ctz: ZONA_HORARIA,
  })
  return `https://calendar.google.com/calendar/render?${parametros}`
}
