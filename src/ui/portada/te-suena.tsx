"use client"

import { useState } from "react"
import { DOLORES,type IdDolor } from "@/src/modules/prospectos/domain/dolores"
import { WHATSAPP } from "@/src/ui/marketing/datos-contacto"
import { evento } from "@/src/ui/analitica"
import Link from "next/link"
import estilos from "./portada.module.css"

const iconos=[
  <svg key="0" className={estilos.icono} viewBox="0 0 24 24"><rect x="4" y="2" width="16" height="20" rx="2" /><path d="M8 6h8M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h4" /></svg>,
  <svg key="1" className={estilos.icono} viewBox="0 0 24 24"><path d="M21 8 12 3 3 8v8l9 5 9-5Z" /><path d="m3 8 9 5 9-5M12 13v8" /></svg>,
  <svg key="2" className={estilos.icono} viewBox="0 0 24 24"><path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2Z" /><path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1" /></svg>,
  <svg key="3" className={estilos.icono} viewBox="0 0 24 24"><circle cx="10" cy="8" r="5" /><path d="M2 21a8 8 0 0 1 12.9-6.3M17 17l5 5M22 17l-5 5" /></svg>,
  <svg key="4" className={estilos.icono} viewBox="0 0 24 24"><path d="M21 8 12 3 3 8v8l9 5 9-5Z" /><path d="m9.5 10.5 5 5M14.5 10.5l-5 5" /></svg>,
  <svg key="5" className={estilos.icono} viewBox="0 0 24 24"><path d="m22 17-8.5-8.5-5 5L2 7" /><path d="M16 17h6v-6" /></svg>
]

function enumerar(mensajes: string[]) {
  return mensajes.length<2? mensajes.join(""):`${mensajes.slice(0,-1).join(", ")} y ${mensajes.at(-1)}`
}

export function TeSuena() {
  const [seleccion,ponerSeleccion]=useState<IdDolor[]>([])
  // El orden de las frases coincide con el de las tarjetas, como en la maqueta.
  const marcados=DOLORES.filter((dolor) => seleccion.includes(dolor.id))
  const cantidad=marcados.length
  // wa.me espera %20, no "+", para los espacios
  const destino=`${WHATSAPP.url.split("?")[0]}?text=${encodeURIComponent(`Hola, vi su sitio y me gustaría platicar sobre mi negocio. Hoy ${enumerar(marcados.map((dolor) => dolor.mensaje))}.`)}`
  const lectura=cantidad===1? "Ya es una fuga que vale la pena atender antes de que crezca."
    :cantidad<4? "Tu operación está perdiendo margen en varios frentes a la vez."
      :"Es momento de ordenar tu operación. No es normal, y tiene solución."

  function alternar(id: IdDolor) {
    ponerSeleccion((actual) => actual.includes(id)? actual.filter((valor) => valor!==id):[...actual,id])
  }

  return (
    <section className={estilos.bloque} id="suena">
      <div className={`${estilos.cabeza} ${estilos.revela}`}>
        <h2 className={estilos.titular}><span className={estilos.acento}>¿Te suena?</span> <span className={estilos.gris}>Lo que más nos cuentan.</span></h2>
        <p className={estilos.bajada}>Toca lo que te pasa hoy y te decimos por dónde empezar.</p>
      </div>
      <div className={estilos.dolores} id="dolores">
        {DOLORES.map((dolor,indice) => (
          <button key={dolor.id} className={`${estilos.dolor} ${estilos.revela}`} type="button"
            aria-pressed={seleccion.includes(dolor.id)} onClick={() => alternar(dolor.id)}>
            {iconos[indice]}
            <strong>{dolor.titulo}</strong>
            <span>{dolor.solucion}</span>
            <i className={estilos["marca-check"]} aria-hidden="true"><svg viewBox="0 0 24 24">
              <path className={estilos.mas} d="M12 5v14M5 12h14" />
              <path className={estilos.palomita} d="m5 12.5 4.5 4.5L19 7.5" />
            </svg></i>
          </button>
        ))}
      </div>
      <div className={estilos.veredicto} id="veredicto">
        <p id="veredicto-texto" aria-live="polite">{cantidad? <><b>Marcaste {cantidad}.</b> {lectura}</>:"Marca lo que te pase. No hay respuestas incorrectas."}</p>
        <div className={estilos.opciones}>
          <a className={estilos.boton} id="veredicto-boton" href={cantidad? destino:undefined}
            aria-disabled={!cantidad} tabIndex={cantidad? 0:-1} target="_blank" rel="noopener noreferrer"
            {...evento("whatsapp",{ origen: "te-suena",marcados: cantidad })}>Cuéntanoslo por WhatsApp</a>
          <Link className={estilos.enlace} href={cantidad? `/agendar?dolores=${marcados.map((dolor) => dolor.id).join(",")}`:"/agendar"}
            {...evento("agendar-consulta",{ origen: "te-suena" })}>Prefiero agendar una consulta</Link>
        </div>
      </div>
    </section>
  )
}
