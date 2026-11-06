import { getEnv, type Env } from "@/src/modules/shared/infrastructure/config/env"
import type { DatosPagoDTO } from "../application/dtos"
import { esClabeValida } from "../domain/clabe"
import { esTarjetaValida } from "../domain/tarjeta"

type EntornoPago = Pick<Env, "PAGO_BANCO" | "PAGO_TITULAR" | "PAGO_CLABE" | "PAGO_TARJETA">

/** Configuración del servidor; el entorno se puede inyectar en las pruebas. */
export function obtenerDatosPago(entorno: EntornoPago = getEnv()): DatosPagoDTO | null {
  const banco = entorno.PAGO_BANCO?.trim()
  const titular = entorno.PAGO_TITULAR?.trim()
  const clabe = entorno.PAGO_CLABE?.trim()
  const tarjeta = entorno.PAGO_TARJETA?.replace(/\s/g, "")
  const clabeValida = clabe ? esClabeValida(clabe) : false
  const tarjetaValida = tarjeta ? esTarjetaValida(tarjeta) : false

  if (clabe && !clabeValida) {
    console.error("Datos de pago no disponibles: la CLABE configurada no es válida.")
  }
  if (tarjeta && !tarjetaValida) {
    console.error("Datos de pago no disponibles: la tarjeta configurada no es válida.")
  }
  if (!banco || !titular) return null

  if (clabe && clabeValida) return { banco, titular, cuenta: { tipo: "clabe", numero: clabe } }
  if (tarjeta && tarjetaValida) return { banco, titular, cuenta: { tipo: "tarjeta", numero: tarjeta } }
  return null
}
