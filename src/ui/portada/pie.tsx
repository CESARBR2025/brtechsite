import Link from "next/link"
import estilos from "./portada.module.css"

export function Pie() {
  return (
    <footer className={estilos.footer}>
      <div className={estilos.dentro}>
        <p className={estilos.notas}>1. El soporte incluido cubre 6 meses a partir de la entrega, en horario de atención. Las operaciones críticas pueden contratar atención a emergencias.</p>
        <div className={estilos.pie}>
          <span>© 2026 BR TECH Digital Systems</span>
          <Link href="/privacidad">Aviso de privacidad</Link>
        </div>
      </div>
    </footer>
  )
}
