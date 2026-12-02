import { MensajeContacto } from "../domain/mensaje-contacto"
import type { NotificadorContacto } from "../domain/notificador-contacto"
import type { RegistroProspectos } from "../domain/registro-prospectos"

export interface DatosMensajeEntrada {
  nombre: string
  email: string
  mensaje: string
  interes?: string | null
  telefono?: string | null
}

export class EnviarMensajeContacto {
  constructor(
    private readonly notificador: NotificadorContacto,
    private readonly registro: RegistroProspectos,
  ) {}

  async ejecutar(datos: DatosMensajeEntrada): Promise<void> {
    const mensaje = MensajeContacto.crear(datos)
    let prospecto: { id: string } | null = null
    try {
      prospecto = await this.registro.registrar(mensaje)
    } catch (err) {
      console.error("[contacto] fallo al registrar prospecto:", err)
    }
    await this.notificador.enviar(mensaje, prospecto?.id)
  }
}
