import Image from "next/image"
import { REDES } from "@/src/ui/marketing/datos-contacto"
import type { Testimonio as DatosTestimonio } from "./datos"
import estilos from "./portada.module.css"

export function Testimonio({ testimonio }: { testimonio: DatosTestimonio|null }) {
  if(!testimonio) return null

  return (
    <section className={estilos.bloque} id="testimonio">
      <div className={`${estilos.cabeza} ${estilos.revela}`}>
        <h2 className={estilos.titular}><span className={estilos.acento}>Lo dicen ellos.</span> <span className={estilos.gris}>Quien ya trabaja con nosotros.</span></h2>
      </div>
      <div className={estilos.cabeza}>
        <figure className={`${estilos.cita} ${estilos.revela}`}>
          <div className={estilos.foto}><Image src="/clientes/parrilla-nortena/galeria-caja-sucursal.webp" alt="" fill sizes="(max-width: 1240px) 100vw, 1192px" /></div>
          <p className={estilos.eti}>{testimonio.etiqueta}</p>
          <blockquote>“{testimonio.cita}”</blockquote>
          <figcaption>
            <span className={estilos["logo-cliente"]}><Image src="/clientes/parrilla-nortena/logo-arracheras.png" width={659} height={379} sizes="100px" alt="Parrilla Norteña" /></span>
            <span><b>{testimonio.nombre}</b><br />{testimonio.negocio}</span>
          </figcaption>
          <a className={estilos.enlace} href={REDES.google} target="_blank" rel="noopener noreferrer">Ver nuestras reseñas en Google</a>
        </figure>
      </div>
    </section>
  )
}
