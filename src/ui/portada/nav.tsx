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
          <li><Link href="/#trabajo">Trabajo</Link></li>
          <li><Link href="/#servicios">Servicios</Link></li>
          <li><Link href="/#metodo">Método</Link></li>
          <li><Link href="/#preguntas">Preguntas</Link></li>
          <li><Link href="/#contacto">Contacto</Link></li>
        </ul>
        <Link className={estilos.pildora} href="/agendar" {...evento("agendar-consulta",{ origen: "nav-portada" })}>Agendar consulta</Link>
      </div>
    </nav>
  )
}
