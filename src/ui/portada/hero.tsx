import Image from "next/image"
import estilos from "./portada.module.css"

export function Hero() {
  return (
    <header className={estilos.portada}>
      <h1 className={estilos["logo-portada"]}><Image src="/portada/brtech-horizontal-oscuro.svg" alt="BR TECH Digital Systems" width={1633} height={512} sizes="(max-width: 640px) 76vw, 430px" /></h1>
      <section className={estilos.bajo} aria-label="Eslogan y acciones">
        <p className={estilos.eslogan}><span className={estilos.fuerte}>Tu negocio es diferente.</span> Tu software también debería serlo.</p>
        <div className={estilos.acciones}>
          <a className={estilos.boton} href="#contacto">Contáctanos</a>
          <a className={estilos.enlace} href="#servicios">Lo que hacemos</a>
        </div>
      </section>
      <a className={estilos.desliza} href="#servicios" aria-label="Seguir bajando"><svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6" /></svg></a>
    </header>
  )
}
