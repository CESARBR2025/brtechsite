import type { Viewport } from "next"
import { Inter } from "next/font/google"
import { Analitica } from "@/src/ui/analitica"
import { Nav } from "@/src/ui/portada/nav"
import { Pie } from "@/src/ui/portada/pie"
import { Especialista } from "@/src/ui/portada/especialista"
import { ActivadorRevela } from "@/src/ui/portada/revela"
import estilos from "@/src/ui/portada/portada.module.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" })

export const viewport: Viewport = { themeColor: "rgba(255, 255, 255, 0.72)" }

export default function PortadaLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${estilos.raiz} ${inter.variable}`}>
      <Nav />
      <main>{children}</main>
      <Pie />
      <Especialista />
      <ActivadorRevela />
      <Analitica />
    </div>
  )
}
