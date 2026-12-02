import Image from "next/image"
import Link from "next/link"
import estilos from "./portada.module.css"
import { evento } from "@/src/ui/analitica"

export function Nav() {
  return (
    <nav className={estilos.nav}>
      <div className={estilos.dentro}>
        <Link className={estilos.logotipo} href="/"><Image src="/portada/brtech-horizontal-oscuro.svg" alt="BR TECH Digital Systems" style={{ "height": "30px","width": "auto" }} width={1633} height={512} sizes="96px" /></Link>
        <ul>
          <li><a href="#trabajo">Trabajo</a></li>
          <li><a href="#servicios">Servicios</a></li>
          <li><a href="#metodo">Método</a></li>
          <li><a href="#preguntas">Preguntas</a></li>
          <li><a href="#contacto">Contacto</a></li>
        </ul>
        <Link className={estilos.pildora} href="/agendar" {...evento("agendar-consulta",{ origen: "nav-portada" })}>Agendar consulta</Link>
      </div>
    </nav>
  )
}
