import Image from "next/image"
import estilos from "./portada.module.css"
import { GARANTIAS } from "./datos"
import { Carrusel } from "./carrusel"

export function SoloEnBrtech() {
  return (
    <section className={estilos.bloque} id="metodo">
      <div className={`${estilos.cabeza} ${estilos.revela}`}>
        <h2 className={estilos.titular}><span className={estilos.acento}>Solo en BR TECH.</span> <span className={estilos.gris}>Sin sorpresas, de principio a fin.</span></h2>
      </div>
      <Carrusel id="mosaico" tipo="mosaico">
        <article className={`${estilos.carta} ${estilos.mantequilla} ${estilos.alta} ${estilos.revela}`}>
          <p className={estilos.eti}>{GARANTIAS[0].etiqueta}</p>
          <h3>{GARANTIAS[0].titulo}</h3>
          <p className={estilos.dato}>{GARANTIAS[0].descripcion}</p>

          <div className={`${estilos.img} ${estilos.sello}`} aria-hidden="true">
            <div className={estilos.iphone}><div className={estilos.pantalla}>
              <span className={estilos.isla} />
              <span className={estilos.cerrar}><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" /></svg></span>
              <Image src="/portada/sello/sello.webp" alt="" width={1024} height={1536} sizes="(max-width: 760px) 56vw, 267px" />
            </div></div>
          </div>
          <span className={estilos.ir}><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /></svg></span>
        </article>
        <article className={`${estilos.carta} ${estilos.ciruela} ${estilos.chica} ${estilos.revela}`}>
          <svg className={estilos.icono} viewBox="0 0 24 24"><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" /></svg>
          <h3>{GARANTIAS[1].titulo}</h3>
          <span className={estilos.ir}><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /></svg></span>
        </article>
        <article className={`${estilos.carta} ${estilos.lavanda} ${estilos.chica} ${estilos.revela}`}>
          <svg className={estilos.icono} viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
          <h3>{GARANTIAS[2].titulo}</h3>
          <span className={estilos.ir}><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /></svg></span>
        </article>
        <article className={`${estilos.carta} ${estilos.salvia} ${estilos.chica} ${estilos.revela}`}>
          <svg className={estilos.icono} viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20M6 15h4" /></svg>
          <h3>{GARANTIAS[3].titulo}</h3>
          <span className={estilos.ir}><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /></svg></span>
        </article>
        <article className={`${estilos.carta} ${estilos.marino} ${estilos.chica} ${estilos.revela}`}>
          <svg className={estilos.icono} viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
          <h3>{GARANTIAS[4].titulo}<sup>1</sup></h3>
          <span className={estilos.ir}><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /></svg></span>
        </article>
        <article className={`${estilos.carta} ${estilos.cielo} ${estilos.alta} ${estilos["grande-txt"]} ${estilos.revela}`}>
          <h3>{GARANTIAS[5].titulo}</h3>
          <Image className={`${estilos.img} ${estilos.equipo} ${estilos.ipad}`} src="/portada/dispositivos/ipad-cierre.webp" alt="" width={1400} height={793} sizes="(max-width: 760px) 126vw, 600px" />
          <span className={estilos.ir}><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /></svg></span>
        </article>
      </Carrusel>

    </section>
  )
}
