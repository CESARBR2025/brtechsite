"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import estilos from "./portada.module.css"

export function Pie() {
  // La nota ¹ explica la garantía de soporte que solo aparece en la portada
  const enPortada = usePathname() === "/"
  return (
    <footer className={estilos.footer}>
      <div className={estilos.dentro}>
        {enPortada && (
          <p className={estilos.notas}>1. El soporte incluido cubre 6 meses a partir de la entrega, en horario de atención. Las operaciones críticas pueden contratar atención a emergencias.</p>
        )}
        <div className={estilos.pie}>
          <span>© 2026 BR TECH Digital Systems</span>
          <Link href="/privacidad">Aviso de privacidad</Link>
        </div>
      </div>
    </footer>
  )
}
