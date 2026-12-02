import Image from "next/image"
import Link from "next/link"
import estilos from "./portada.module.css"
import { TARJETAS } from "./datos"
import { Carrusel } from "./carrusel"
import { evento } from "@/src/ui/analitica"

export function TrabajoReciente() {
  return (
    <section className={estilos.bloque} id="trabajo">
      <div className={`${estilos.cabeza} ${estilos.revela}`}>
        <h2 className={estilos.titular}><span className={estilos.acento}>Trabajo reciente.</span> <span className={estilos.gris}>Hecho a la medida de quien lo usa.</span></h2>
      </div>
      <Carrusel id="vitrina" tipo="vitrina">
        <article className={`${estilos.carta} ${estilos["verde-noche"]} ${estilos.revela}`}>
          <span className={`${estilos["logo-cliente"]} ${estilos["carta-logo"]} ${estilos.ovalo}`}><Image src="/portada/clientes/tio-beto.webp" alt="Tío Beto" width={442} height={274} sizes="65px" /></span>
          <p className={estilos.eti}>{TARJETAS[0].etiqueta}</p>
          <h3>{TARJETAS[0].titulo}</h3>
          <p className={estilos.dato}>{TARJETAS[0].descripcion}</p>
          <Image className={`${estilos.img} ${estilos.telefono}`} src="/portada/sistema/app-1.webp" alt="" width={1044} height={1988} sizes="(max-width: 760px) 59vw, 288px" />
          <span className={`${estilos.ir} ${estilos.claro}`}><svg viewBox="0 0 24 24"><path d="m9 18 6-6-6-6" /></svg></span>
        </article>
        <article className={`${estilos.carta} ${estilos.crema} ${estilos.revela}`}>
          <span className={`${estilos["logo-cliente"]} ${estilos["carta-logo"]} ${estilos.ovalo}`}><Image src="/portada/clientes/tio-beto.webp" alt="Tío Beto" width={442} height={274} sizes="65px" /></span>
          <p className={estilos.eti}>{TARJETAS[1].etiqueta}</p>
          <h3>{TARJETAS[1].titulo}</h3>
          <p className={estilos.dato}>{TARJETAS[1].descripcion}</p>
          <Image className={`${estilos.img} ${estilos.equipo} ${estilos.monitor}`} src="/portada/dispositivos/monitor-camionetas.webp" alt="" width={1400} height={978} sizes="(max-width: 760px) 123vw, 600px" />
          <span className={estilos.ir}><svg viewBox="0 0 24 24"><path d="m9 18 6-6-6-6" /></svg></span>
        </article>
        <article className={`${estilos.carta} ${estilos.brasa} ${estilos.revela}`}>
          <span className={`${estilos["logo-cliente"]} ${estilos["carta-logo"]}`}><Image src="/clientes/parrilla-nortena/logo-arracheras.png" alt="Parrilla Norteña" width={659} height={379} sizes="63px" /></span>
          <p className={estilos.eti}>{TARJETAS[2].etiqueta}</p>
          <h3>{TARJETAS[2].titulo}</h3>
          <p className={estilos.dato}>{TARJETAS[2].descripcion}</p>
          <Image className={`${estilos.img} ${estilos.equipo} ${estilos.macbook}`} src="/portada/dispositivos/macbook-cocina.webp" alt="" width={1400} height={811} sizes="(max-width: 760px) 130vw, 632px" />
          <span className={`${estilos.ir} ${estilos.claro}`}><svg viewBox="0 0 24 24"><path d="m9 18 6-6-6-6" /></svg></span>
        </article>
        <article className={`${estilos.carta} ${estilos["verde-claro"]} ${estilos.revela}`}>
          <span className={`${estilos["logo-cliente"]} ${estilos["carta-logo"]} ${estilos.ovalo}`}><Image src="/portada/clientes/tio-beto.webp" alt="Tío Beto" width={442} height={274} sizes="65px" /></span>
          <p className={estilos.eti}>{TARJETAS[3].etiqueta}</p>
          <h3>{TARJETAS[3].titulo}</h3>
          <p className={estilos.dato}>{TARJETAS[3].descripcion}</p>
          <Image className={`${estilos.img} ${estilos.telefono}`} src="/portada/sistema/app-2.webp" alt="" width={1044} height={1988} sizes="(max-width: 760px) 59vw, 288px" />
          <span className={estilos.ir}><svg viewBox="0 0 24 24"><path d="m9 18 6-6-6-6" /></svg></span>
        </article>

        <Link className={`${estilos.carta} ${estilos.siguiente} ${estilos.revela}`} href="/agendar" {...evento("agendar-consulta",{ origen: "tarjeta-siguiente" })}>
          <p className={estilos.eti}>{TARJETAS[4].etiqueta}</p>
          <h3>{TARJETAS[4].titulo}</h3>
          <p className={estilos.dato}>{TARJETAS[4].descripcion}</p>
          <div className={estilos.hueco} aria-hidden="true">
            <span /><span /><span />
            <svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /></svg>
          </div>
          <span className={estilos.ir}><svg viewBox="0 0 24 24"><path d="m9 18 6-6-6-6" /></svg></span>
        </Link>
      </Carrusel>

    </section>
  )
}
