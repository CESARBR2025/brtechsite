import { describe, expect, it } from "vitest"
import { DatosInvalidos, OperacionNoPermitida } from "@/src/modules/shared/domain/errors"
import { RelojFijo } from "@/src/testing/dobles"
import { Prospecto, type DatosProspecto } from "./prospecto"

const instante = new Date("2026-12-02T22:30:00Z")
const reloj = new RelojFijo(instante)
function registrar(datos: Partial<DatosProspecto> = {}) {
  return Prospecto.registrar({ origen: "formulario", nombre: "Ana", correo: "ana@negocio.mx", ...datos }, { id: "p1", folio: "PR-0001", reloj })
}

describe("Prospecto", () => {
  it("normaliza contacto, opcionales y dolores sin repetidos", () => {
    const s = registrar({ nombre: " Ana ", correo: " Ana@Negocio.MX ", telefono: "+52 (427) 201-1625", negocio: " ", dolores: ["mermas", "mermas", "faltantes"] }).instantanea()
    expect(s).toMatchObject({ nombre: "Ana", correo: "ana@negocio.mx", telefono: "524272011625", negocio: null, estado: "nuevo", notas: "", dolores: ["mermas", "faltantes"] })
    expect(s.creadoEn).toEqual(instante)
    expect(s.actualizadoEn).toEqual(instante)
  })

  it("acepta solo teléfono o solo correo", () => {
    expect(registrar({ correo: null, telefono: "4272011625" }).instantanea().correo).toBeNull()
    expect(registrar().instantanea().telefono).toBeNull()
  })

  it.each([
    { correo: null, telefono: null }, { telefono: "12345" }, { telefono: "1".repeat(16) },
    { correo: "correo-invalido" }, { nombre: " " }, { nombre: "a".repeat(121) },
    { negocio: "a".repeat(121) }, { mensaje: "a".repeat(2001) },
    { dolores: ["no-existe"] }, { interes: "toString" },
    { cita: { inicio: new Date("invalida"), modalidad: "llamada" as const } },
  ])("rechaza datos inválidos: %j", (datos) => {
    expect(() => registrar(datos)).toThrow(DatosInvalidos)
  })

  it("acepta los límites de longitud y un interés del catálogo", () => {
    expect(() => registrar({ nombre: "a".repeat(120), negocio: "a".repeat(120), mensaje: "a".repeat(2000), interes: "web", telefono: "1".repeat(15) })).not.toThrow()
  })

  it("contacta, descarta y reabre actualizando la fecha", () => {
    const p = registrar()
    const despues = new RelojFijo(new Date("2026-12-03T18:00:00Z"))
    p.marcarContactado(despues)
    expect(p.estado).toBe("contactado")
    expect(p.instantanea().actualizadoEn).toEqual(despues.ahora())
    expect(() => p.marcarContactado(reloj)).toThrow(OperacionNoPermitida)
    p.descartar(reloj)
    expect(p.estado).toBe("descartado")
    expect(() => p.marcarContactado(reloj)).toThrow(OperacionNoPermitida)
    expect(() => p.vincularLevantamiento("l1", reloj)).toThrow(OperacionNoPermitida)
    p.reabrir(reloj)
    expect(p.estado).toBe("nuevo")
    expect(() => p.reabrir(reloj)).toThrow(OperacionNoPermitida)
  })

  it.each([false, true])("convierte un prospecto activo (contactado: %s)", (contactado) => {
    const p = registrar()
    if (contactado) p.marcarContactado(reloj)
    p.vincularLevantamiento("l1", reloj)
    expect(p.estado).toBe("convertido")
    expect(p.levantamientoId).toBe("l1")
    expect(() => p.descartar(reloj)).toThrow(OperacionNoPermitida)
    expect(() => p.reabrir(reloj)).toThrow(OperacionNoPermitida)
    expect(() => p.marcarContactado(reloj)).toThrow(OperacionNoPermitida)
    expect(() => p.vincularLevantamiento("l2", reloj)).toThrow(OperacionNoPermitida)
  })

  it("limita las notas y no expone referencias mutables en la instantánea", () => {
    const p = registrar({ dolores: ["mermas"], cita: { inicio: instante, modalidad: "llamada" } })
    p.actualizarNotas("a".repeat(5000), reloj)
    expect(() => p.actualizarNotas("a".repeat(5001), reloj)).toThrow(DatosInvalidos)
    const s = p.instantanea()
    s.dolores.push("faltantes")
    s.cita!.inicio.setUTCFullYear(2000)
    expect(p.instantanea().dolores).toEqual(["mermas"])
    expect(p.instantanea().cita!.inicio).toEqual(instante)
    const copia = Prospecto.desdePersistencia(p.instantanea())
    expect(copia.instantanea()).toEqual(p.instantanea())
  })
})
