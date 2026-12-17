import Image from "next/image"
import Link from "next/link"
import estilos from "./portada.module.css"
import { PANELES } from "./datos"

export function Paneles() {
  return (
    <section className={estilos.paneles} id="servicios" aria-label="Lo que hacemos">
      <article className={`${estilos.panel} ${estilos.ruta}`}>
        <p className={estilos.eti}>{PANELES[0].etiqueta}</p>
        <h2>{PANELES[0].titulo}</h2>
        <p className={estilos.sub}>{PANELES[0].descripcion}</p>
        <div className={estilos.acciones}>
          <Link className={estilos.boton} href="/servicios#inventarios">Más información</Link>
          <a className={estilos.enlace} href="#trabajo">Ver el caso</a>
        </div>
        <div className={estilos.escena}>
          <Image className={estilos.web} src="/portada/sistema/web-8.webp" alt="Panel de ventas y finanzas de Cesmar Soft" width={1840} height={1200} sizes="(max-width: 760px) 118vw, 960px" priority />
          <Image className={estilos.movil} src="/portada/sistema/app-3.webp" alt="App de venta en ruta de Cesmar Soft" width={1044} height={1988} sizes="(max-width: 760px) 36vw, 221px" />
        </div>

        <div className={`${estilos["sello-cliente"]} ${estilos.claro}`}>
          <span className={`${estilos["logo-cliente"]} ${estilos.ovalo}`}><Image src="/portada/clientes/tio-beto.webp" alt="Tío Beto, productos de maíz" width={442} height={274} sizes="100px" /></span>
          <span><b>Tío Beto</b><br />su distribuidora estrena Cesmar Soft muy pronto</span>
        </div>
      </article>

      <article className={`${estilos.panel} ${estilos.sucursal}`}>
        <div className={estilos.foto}><Image src="/clientes/parrilla-nortena/sistema-en-piso.webp" alt="Parrilla Soft en el piso de Parrilla Norteña" sizes="100vw" fill /></div>
        <p className={estilos.eti}>{PANELES[1].etiqueta}</p>
        <h2>{PANELES[1].titulo}</h2>
        <p className={estilos.sub}>{PANELES[1].descripcion}</p>
        <div className={estilos.acciones}>
          <Link className={estilos.boton} href="/servicios#restaurantes">Más información</Link>
          <Link className={estilos.enlace} href="/proyectos/parrilla-nortena">Ver el caso</Link>
        </div>
        <div className={estilos.escena}><Image src="/portada/sistema/parrillasoft.webp" alt="Resumen de sucursales en Parrilla Soft" width={980} height={1888} sizes="(max-width: 760px) 220px, 300px" /></div>

        <div className={estilos["sello-cliente"]}>
          <span className={estilos["logo-cliente"]}><Image src="/clientes/parrilla-nortena/logo-arracheras.png" alt="Parrilla Norteña" width={659} height={379} sizes="100px" /></span>
          <span><b>Parrilla Norteña</b><br />opera sus sucursales con Parrilla Soft</span>
        </div>
      </article>

      <article className={`${estilos.panel} ${estilos.media} ${estilos.presencia}`}>
        <p className={estilos.eti}>{PANELES[2].etiqueta}</p>
        <h2>{PANELES[2].titulo}</h2>
        <p className={estilos.sub}>{PANELES[2].descripcion}</p>
        <div className={estilos.acciones}>
          <Link className={estilos.enlace} href="/servicios#web">Más información</Link>
        </div>
        <div className={estilos.escena}><div className={estilos.navegador}><div className={estilos.barra}><i /><i /><i /></div><Image src="/portada/sitio-portada.webp" alt="Portada de un sitio hecho por BR TECH" width={1200} height={750} sizes="(max-width: 760px) 96vw, 42vw" /></div></div>
      </article>

      <article className={`${estilos.panel} ${estilos.media} ${estilos.cliente}`}>
        <p className={estilos.eti}>{PANELES[3].etiqueta}</p>
        <h2>{PANELES[3].titulo}</h2>
        <p className={estilos.sub}>{PANELES[3].descripcion}</p>
        <div className={estilos.acciones}>
          <Link className={estilos.enlace} href="/servicios#web">Más información</Link>
        </div>
        <div className={estilos.escena}><Image src="/portada/sistema/app-4.webp" alt="Ticket digital en el celular" width={1044} height={1988} sizes="(max-width: 760px) 230px, 320px" /></div>
      </article>
    </section>
  )
}
