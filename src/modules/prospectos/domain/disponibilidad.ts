export const ZONA_HORARIA = "America/Mexico_City"
export const DURACION_MINUTOS = 30
export const ANTICIPACION_MINIMA_HORAS = 3
/** Días naturales, incluido el día local actual. */
export const DIAS_VENTANA = 14

export const HORARIO: Partial<Record<number, { inicio: string; fin: string }[]>> = {
  1: [{ inicio: "16:30", fin: "19:00" }],
  2: [{ inicio: "16:30", fin: "19:00" }],
  3: [{ inicio: "16:30", fin: "19:00" }],
  4: [{ inicio: "16:30", fin: "19:00" }],
  5: [{ inicio: "16:30", fin: "19:00" }],
  6: [{ inicio: "09:00", fin: "13:00" }],
}

const formatoLocal = new Intl.DateTimeFormat("en-CA", {
  timeZone: ZONA_HORARIA, year: "numeric", month: "2-digit", day: "2-digit",
  hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23",
})

function partesLocales(instante: Date) {
  const partes = formatoLocal.formatToParts(instante)
  const valor = (tipo: string) => Number(partes.find((p) => p.type === tipo)!.value)
  return {
    anio: valor("year"), mes: valor("month"), dia: valor("day"),
    hora: valor("hour"), minuto: valor("minute"), segundo: valor("second"),
  }
}

/** Resuelve el desfase de la fecha consultada con Intl, también para fechas históricas. */
function instanteLocal(anio: number, mes: number, dia: number, minutos: number): Date {
  const civil = Date.UTC(anio, mes - 1, dia, 0, minutos)
  let instante = civil
  for (let intento = 0; intento < 4; intento++) {
    const p = partesLocales(new Date(instante))
    const observado = Date.UTC(p.anio, p.mes - 1, p.dia, p.hora, p.minuto, p.segundo)
    const diferencia = civil - observado
    if (diferencia === 0) break
    instante += diferencia
  }
  return new Date(instante)
}

function minutosDe(hora: string): number {
  const [horas, minutos] = hora.split(":").map(Number)
  return horas * 60 + minutos
}

export function espaciosDisponibles(ahora: Date, ocupados: Date[]): { fecha: string; espacios: Date[] }[] {
  if (!Number.isFinite(ahora.getTime())) return []
  const hoy = partesLocales(ahora)
  const minimo = ahora.getTime() + ANTICIPACION_MINIMA_HORAS * 60 * 60 * 1000
  const reservados = new Set(ocupados.map((inicio) => inicio.getTime()))
  const dias: { fecha: string; espacios: Date[] }[] = []
  for (let indice = 0; indice < DIAS_VENTANA; indice++) {
    // UTC se usa como calendario civil: nunca como desfase de Ciudad de México.
    const fechaCivil = new Date(Date.UTC(hoy.anio, hoy.mes - 1, hoy.dia + indice))
    const espacios: Date[] = []
    for (const bloque of HORARIO[fechaCivil.getUTCDay()] ?? []) {
      for (let minuto = minutosDe(bloque.inicio); minuto + DURACION_MINUTOS <= minutosDe(bloque.fin); minuto += DURACION_MINUTOS) {
        const inicio = instanteLocal(fechaCivil.getUTCFullYear(), fechaCivil.getUTCMonth() + 1, fechaCivil.getUTCDate(), minuto)
        if (inicio.getTime() >= minimo && !reservados.has(inicio.getTime())) espacios.push(inicio)
      }
    }
    if (espacios.length) dias.push({ fecha: fechaCivil.toISOString().slice(0, 10), espacios })
  }
  return dias
}

export function esEspacioValido(inicio: Date, ahora: Date): boolean {
  if (!Number.isFinite(inicio.getTime())) return false
  return espaciosDisponibles(ahora, []).some((dia) => dia.espacios.some((espacio) => espacio.getTime() === inicio.getTime()))
}
