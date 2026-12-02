import "server-only"

import { getPool } from "@/src/modules/shared/infrastructure/db/pool"
import { generadorIdCrypto } from "@/src/modules/shared/infrastructure/generador-id-crypto"
import { relojSistema } from "@/src/modules/shared/infrastructure/reloj-sistema"
import { RegistrarProspecto } from "../application/registrar-prospecto"
import { ConsultarProspectos } from "../application/consultar-prospectos"
import { CambiarEstadoProspecto } from "../application/cambiar-estado-prospecto"
import { GuardarNotasProspecto } from "../application/guardar-notas-prospecto"
import { ConvertirEnLevantamiento } from "../application/convertir-en-levantamiento"
import { creadorLevantamientos } from "./creador-levantamientos"
import { RepositorioProspectosPostgres } from "./repositorio-prospectos-postgres"
import { ConsultarDisponibilidad } from "../application/consultar-disponibilidad"
import { AgendarConsulta } from "../application/agendar-consulta"
import { NotificadorProspectosResend } from "./notificador-prospectos-resend"

function construir() {
  const repo = new RepositorioProspectosPostgres(getPool())
  return {
    consultarDisponibilidad: new ConsultarDisponibilidad(repo, relojSistema),
    agendarConsulta: new AgendarConsulta(repo, generadorIdCrypto, relojSistema, new NotificadorProspectosResend()),
    registrarProspecto: new RegistrarProspecto(repo, generadorIdCrypto, relojSistema),
    consultarProspectos: new ConsultarProspectos(repo, relojSistema),
    cambiarEstado: new CambiarEstadoProspecto(repo, relojSistema),
    guardarNotas: new GuardarNotasProspecto(repo, relojSistema),
    convertirEnLevantamiento: new ConvertirEnLevantamiento(repo, creadorLevantamientos, relojSistema),
  }
}

let instancia: ReturnType<typeof construir> | null = null
export function prospectos() {
  instancia ??= construir()
  return instancia
}
