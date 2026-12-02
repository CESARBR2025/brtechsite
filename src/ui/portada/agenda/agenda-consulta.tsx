"use client"

import Link from "next/link"
import { useEffect, useRef, useState, type FormEvent } from "react"
import type { DisponibilidadConsulta } from "@/src/modules/prospectos/application/consultar-disponibilidad"
import { DOLORES, type IdDolor } from "@/src/modules/prospectos/domain/dolores"
import { agendarConsulta, consultarDisponibilidadAgenda } from "@/src/modules/prospectos/infrastructure/acciones-agenda"
import { evento, registrarEvento } from "@/src/ui/analitica"
import { WHATSAPP } from "@/src/ui/marketing/datos-contacto"
import { enlaceCalendario, fechaConsulta, horaConsulta } from "./formato-agenda"
import estilos from "../portada.module.css"

export function AgendaConsulta({ disponibilidad, doloresIniciales, errorInicial }: {
  disponibilidad: DisponibilidadConsulta
  doloresIniciales: IdDolor[]
  errorInicial?: string
}) {
  const [dias, ponerDias] = useState(disponibilidad.dias)
  const [fecha, ponerFecha] = useState(disponibilidad.dias[0]?.fecha ?? "")
  const [inicio, ponerInicio] = useState("")
  const [dolores, ponerDolores] = useState(doloresIniciales)
  const [modalidad, ponerModalidad] = useState<"videollamada" | "llamada">("videollamada")
  const [pendiente, ponerPendiente] = useState(false)
  const [error, ponerError] = useState(errorInicial ?? "")
  const [errorHorario, ponerErrorHorario] = useState(false)
  const [confirmacion, ponerConfirmacion] = useState<{ nombre: string; inicio: string; modalidad: "videollamada" | "llamada" } | null>(null)
  const horas = useRef<HTMLDivElement>(null)
  const exito = useRef<HTMLHeadingElement>(null)
  const dia = dias.find((d) => d.fecha === fecha)

  useEffect(() => { if (errorHorario) horas.current?.focus() }, [errorHorario, dias])
  useEffect(() => { if (confirmacion) exito.current?.focus() }, [confirmacion])

  async function enviar(eventoFormulario: FormEvent<HTMLFormElement>) {
    eventoFormulario.preventDefault()
    if (pendiente || !inicio) return
    const datos = new FormData(eventoFormulario.currentTarget)
    ponerPendiente(true)
    ponerError("")
    ponerErrorHorario(false)
    try {
      const resultado = await agendarConsulta(datos)
      if (resultado.ok) {
        ponerConfirmacion({ nombre: String(datos.get("nombre") ?? "").trim(), inicio: resultado.inicio ?? inicio, modalidad })
        registrarEvento("consulta-agendada", { modalidad, dolores: dolores.length })
      } else {
        ponerError(resultado.error ?? "No pudimos agendar la consulta. Intenta de nuevo.")
        if (resultado.error === "Ese horario se acaba de ocupar. Elige otro." || resultado.error === "Ese horario ya no está disponible. Elige otro.") {
          ponerInicio("")
          const actualizada = await consultarDisponibilidadAgenda()
          if (actualizada.ok && actualizada.dias) {
            ponerDias(actualizada.dias)
            ponerFecha(actualizada.dias.some((d) => d.fecha === fecha) ? fecha : actualizada.dias[0]?.fecha ?? "")
          } else {
            // Retira al menos el espacio rechazado si falla la actualización.
            const restantes = dias.map((d) => ({ ...d, espacios: d.espacios.filter((h) => h !== inicio) })).filter((d) => d.espacios.length)
            ponerDias(restantes)
            ponerFecha(restantes.some((d) => d.fecha === fecha) ? fecha : restantes[0]?.fecha ?? "")
            ponerError(`${resultado.error} ${actualizada.error}`)
          }
          ponerErrorHorario(true)
        }
      }
    } catch {
      ponerError("No pudimos completar la solicitud. Revisa tu conexión e intenta de nuevo o escríbenos por WhatsApp.")
    } finally {
      ponerPendiente(false)
    }
  }

  return (
    <section className={`${estilos.bloque} ${estilos.agenda}`} aria-labelledby="titulo-agenda">
      <div className={estilos.cabeza}>
        <h1 id="titulo-agenda" className={estilos.titular}><span className={estilos.acento}>Agenda tu consulta.</span> <span className={estilos.gris}>Treinta minutos, sin costo.</span></h1>
        <p className={estilos["agenda-bajada"]}>Platiquemos de tu negocio y de lo que te gustaría mejorar.</p>
      </div>
      <div className={estilos["agenda-contenido"]}>
        {confirmacion ? (
          <div className={estilos["agenda-tarjeta"]} data-clarity-mask="true">
            <h2 ref={exito} tabIndex={-1} className={estilos.titular}>Listo, {confirmacion.nombre}. Te esperamos el {fechaConsulta(confirmacion.inicio)} a las {horaConsulta(confirmacion.inicio)}.</h2>
            <p>Te confirmamos por WhatsApp en menos de 24 horas hábiles.</p>
            <p className={estilos.gris}>Horario de Ciudad de México · {confirmacion.modalidad === "videollamada" ? "Videollamada" : "Llamada"}</p>
            <div className={estilos["agenda-acciones"]}>
              <a className={estilos.boton} href={enlaceCalendario(confirmacion.inicio, confirmacion.modalidad)} target="_blank" rel="noopener noreferrer">Agregar a mi calendario</a>
              <Link className={estilos.enlace} href="/">Volver al inicio</Link>
            </div>
          </div>
        ) : !dias.length ? (
          <div className={estilos["agenda-tarjeta"]}>
            <h2 className={estilos.titular}>{errorInicial ? "Platiquemos por WhatsApp." : "Por ahora, todos los espacios están ocupados."}</h2>
            <p role="status">{error || "No hay espacios disponibles en los próximos 14 días. Escríbenos y buscamos un horario contigo."}</p>
            <a className={estilos.boton} href={WHATSAPP.url} target="_blank" rel="noopener noreferrer" {...evento("whatsapp", { origen: "agenda-sin-espacios" })}>Escríbenos por WhatsApp</a>
          </div>
        ) : (
          <form className={estilos["agenda-formulario"]} onSubmit={enviar} data-clarity-mask="true" aria-busy={pendiente}>
            <div className={estilos["agenda-tarjeta"]}>
              <fieldset disabled={pendiente}>
                <legend>1. Elige el día</legend>
                <p className={estilos.gris}>Todos los horarios son de Ciudad de México.</p>
                <div className={estilos["agenda-opciones"]}>
                  {dias.map((d) => (
                    <button key={d.fecha} type="button" className={estilos["agenda-pastilla"]} aria-pressed={fecha === d.fecha}
                      onClick={() => { ponerFecha(d.fecha); ponerInicio("") }}>
                      {fechaConsulta(d.espacios[0], true)}
                    </button>
                  ))}
                </div>
              </fieldset>
              <fieldset disabled={pendiente}>
                <legend>2. Elige la hora</legend>
                <div ref={horas} tabIndex={-1} aria-label="Horarios disponibles" className={estilos["agenda-opciones"]}>
                  {dia?.espacios.map((hora) => (
                    <button key={hora} type="button" className={estilos["agenda-pastilla"]} aria-pressed={inicio === hora}
                      onClick={() => { ponerInicio(hora); ponerErrorHorario(false) }}>{horaConsulta(hora)}</button>
                  ))}
                </div>
              </fieldset>
              {error && <p className={estilos["agenda-aviso"]} role="alert">{error}</p>}
            </div>
            <div className={estilos["agenda-tarjeta"]}>
              <fieldset disabled={pendiente}>
                <legend>3. Cuéntanos de ti</legend>
                <p className={estilos.gris}>Los campos con * son obligatorios.</p>
                <input type="hidden" name="inicio" value={inicio} />
                {dolores.map((id) => <input key={id} type="hidden" name="dolores" value={id} />)}
                <div className={estilos["agenda-campos"]}>
                  <label>Nombre *<input name="nombre" autoComplete="name" required maxLength={120} /></label>
                  <label>WhatsApp *<input name="telefono" type="tel" autoComplete="tel" required maxLength={30} aria-describedby="ayuda-whatsapp" /></label>
                  <p id="ayuda-whatsapp" className={estilos.gris}>De 10 a 15 dígitos, con lada si estás fuera de México.</p>
                  <label>Nombre del negocio<input name="negocio" autoComplete="organization" maxLength={120} /></label>
                  <div role="group" aria-labelledby="etiqueta-modalidad" className={estilos["agenda-modalidad"]}>
                    <span id="etiqueta-modalidad">¿Cómo prefieres platicar?</span>
                    <input type="hidden" name="modalidad" value={modalidad} />
                    <div className={estilos["agenda-opciones"]}>
                      {(["videollamada", "llamada"] as const).map((m) => (
                        <button key={m} type="button" className={estilos["agenda-pastilla"]} aria-pressed={modalidad === m}
                          onClick={() => ponerModalidad(m)}>{m === "videollamada" ? "Videollamada" : "Llamada"}</button>
                      ))}
                    </div>
                  </div>
                  <label>¿Qué te gustaría resolver? <span className={estilos.gris}>(opcional)</span><textarea name="mensaje" rows={4} maxLength={2000} /></label>
                </div>
                {dolores.length > 0 && <div className={estilos["agenda-dolores"]}>
                  <p>Lo que marcaste</p>
                  <div className={estilos["agenda-opciones"]}>
                    {dolores.map((id) => {
                      const titulo = DOLORES.find((dolor) => dolor.id === id)!.titulo
                      return <button type="button" key={id} className={estilos["agenda-pastilla"]} aria-label={`Quitar: ${titulo}`}
                        onClick={() => ponerDolores(dolores.filter((dolor) => dolor !== id))}>{titulo} <span aria-hidden="true">×</span></button>
                    })}
                  </div>
                </div>}
                <div className={estilos["agenda-trampa"]} aria-hidden="true">
                  <label>Sitio web<input name="sitio_web" tabIndex={-1} autoComplete="off" /></label>
                </div>
                <p className={estilos["agenda-privacidad"]}>Usaremos tus datos para coordinar la consulta. Lee nuestro <Link href="/privacidad">aviso de privacidad</Link>.</p>
                <button type="submit" disabled={!inicio || pendiente} className={estilos.boton}>{pendiente ? "Agendando…" : "Agendar mi consulta"}</button>
                <p className={estilos["agenda-nota"]} aria-live="polite">{inicio ? `${fechaConsulta(inicio)} · ${horaConsulta(inicio)} · 30 minutos` : "Elige un día y una hora para agendar."}</p>
              </fieldset>
            </div>
          </form>
        )}
      </div>
    </section>
  )
}
