import { describe, expect, it } from "vitest"
import { esEspacioValido, espaciosDisponibles } from "./disponibilidad"

const ahora = new Date("2026-12-07T15:00:00Z") // Lunes, 09:00 local.

describe("Disponibilidad de consultas", () => {
  it("ofrece lunes desde 16:30 hasta 18:30 locales", () => {
    const lunes = espaciosDisponibles(ahora, [])[0]
    expect(lunes.fecha).toBe("2026-12-07")
    expect(lunes.espacios.map((e) => e.toISOString())).toEqual([
      "2026-12-07T22:30:00.000Z", "2026-12-07T23:00:00.000Z", "2026-12-07T23:30:00.000Z",
      "2026-12-08T00:00:00.000Z", "2026-12-08T00:30:00.000Z",
    ])
  })

  it("sábado comienza a las 9:00 y termina con el espacio de 12:30; domingo no ofrece espacios", () => {
    const dias = espaciosDisponibles(ahora, [])
    const sabado = dias.find((d) => d.fecha === "2026-12-12")!
    expect(sabado.espacios).toHaveLength(8)
    expect(sabado.espacios[0].toISOString()).toBe("2026-12-12T15:00:00.000Z")
    expect(sabado.espacios.at(-1)!.toISOString()).toBe("2026-12-12T18:30:00.000Z")
    expect(dias.some((d) => d.fecha === "2026-12-13")).toBe(false)
    expect(esEspacioValido(new Date("2026-12-13T22:30:00Z"), ahora)).toBe(false)
  })

  it("incluye el límite exacto de tres horas y omite todo espacio anterior", () => {
    const inicio = new Date("2026-12-07T22:30:00Z")
    expect(esEspacioValido(inicio, new Date("2026-12-07T19:30:00Z"))).toBe(true)
    expect(esEspacioValido(inicio, new Date("2026-12-07T19:30:00.001Z"))).toBe(false)
    expect(espaciosDisponibles(new Date("2026-12-07T21:30:00Z"), [])[0].espacios.map((e) => e.toISOString())).toEqual(["2026-12-08T00:30:00.000Z"])
  })

  it("omite ocupados y días sin espacios libres", () => {
    const iniciales = espaciosDisponibles(ahora, [])
    const ocupado = iniciales[0].espacios[0]
    expect(espaciosDisponibles(ahora, [ocupado])[0].espacios).not.toContainEqual(ocupado)
    expect(espaciosDisponibles(ahora, iniciales[0].espacios)[0].fecha).toBe("2026-12-08")
    expect(espaciosDisponibles(ahora, iniciales.flatMap((d) => d.espacios))).toEqual([])
  })

  it("rechaza :15, segundos, milisegundos, cierre, fechas inválidas y pasado", () => {
    for (const inicio of ["2026-12-07T22:15:00Z", "2026-12-07T22:30:01Z", "2026-12-07T22:30:00.001Z", "2026-12-08T01:00:00Z", "2026-12-12T19:00:00Z", "2026-12-04T22:30:00Z", "invalido"]) {
      expect(esEspacioValido(new Date(inicio), ahora), inicio).toBe(false)
    }
  })

  it("cuenta 14 días civiles desde hoy en México, incluso al cruzar año o medianoche UTC", () => {
    const hoy = new Date("2026-12-29T00:30:00Z") // Todavía lunes 28.
    expect(esEspacioValido(new Date("2027-01-09T15:00:00Z"), hoy)).toBe(true)
    expect(esEspacioValido(new Date("2027-01-11T22:30:00Z"), hoy)).toBe(false)
    const miercoles = new Date("2026-12-02T15:00:00Z")
    expect(esEspacioValido(new Date("2026-12-15T22:30:00Z"), miercoles)).toBe(true)
    expect(esEspacioValido(new Date("2026-12-16T22:30:00Z"), miercoles)).toBe(false)
  })

  it("obtiene el desfase de Intl para la fecha; no presupone UTC-6", () => {
    const verano = espaciosDisponibles(new Date("2021-07-05T12:00:00Z"), [])
    expect(verano[0].espacios[0].toISOString()).toBe("2021-07-05T21:30:00.000Z")
    expect(verano.find((d) => d.fecha === "2021-07-10")!.espacios[0].toISOString()).toBe("2021-07-10T14:00:00.000Z")
  })
})
