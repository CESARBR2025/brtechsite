import Image from "next/image"
import Link from "next/link"
import estilos from "./portada.module.css"
import { WHATSAPP } from "@/src/ui/marketing/datos-contacto"
import { evento } from "@/src/ui/analitica"

export function Cierre() {
  return (
    <section className={estilos.cierre} id="contacto">
      <div className={`${estilos.marca} ${estilos.revela}`} aria-hidden="true"><Image src="/LOGO-EMPRESA/logo-brtech-new.png" width={669} height={373} sizes="206px" alt="" /></div>
      <h2 className={`${estilos.titular} ${estilos.revela}`}>Platiquemos de tu operación.</h2>
      <p className={`${estilos.bajada} ${estilos.revela}`}>Elige cómo prefieres empezar. Te respondemos en menos de 24 horas hábiles.</p>
      <div className={estilos.caminos}>
        <a className={`${estilos.camino} ${estilos.whatsapp} ${estilos.revela}`} href={WHATSAPP.url} target="_blank" rel="noopener" {...evento("whatsapp",{ origen: "cierre" })}>
          <svg className={`${estilos.icono} ${estilos.lleno}`} viewBox="0 0 24 24"><path d={WHATSAPP.path} /></svg>
          <p className={estilos.eti}>Lo más rápido</p>
          <h3>Escríbenos por WhatsApp.</h3>
          <span className={estilos.enlace}>{WHATSAPP.visible}</span>
        </a>
        <Link className={`${estilos.camino} ${estilos.revela}`} href="/agendar" {...evento("agendar-consulta",{ origen: "cierre" })}>
          <svg className={estilos.icono} viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" /></svg>
          <p className={estilos.eti}>Sin costo</p>
          <h3>Agenda una consulta.</h3>
          <span className={estilos.enlace}>Elige el día</span>
        </Link>
        <a className={`${estilos.camino} ${estilos.revela}`} href="#trabajo">
          <svg className={estilos.icono} viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" /></svg>
          <p className={estilos.eti}>Sin prisa</p>
          <h3>Mira el trabajo reciente.</h3>
          <span className={estilos.enlace}>Ver los casos</span>
        </a>
      </div>
      <p className={`${estilos.horario} ${estilos.revela}`}>Te respondemos en menos de 24 horas hábiles · San Juan del Río, Querétaro</p>
    </section>
  )
}
