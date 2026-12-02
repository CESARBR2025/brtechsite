import type { Metadata } from "next"
import type { DisponibilidadConsulta } from "@/src/modules/prospectos/application/consultar-disponibilidad"
import { esIdDolor } from "@/src/modules/prospectos/domain/dolores"
import { prospectos } from "@/src/modules/prospectos/infrastructure/contenedor"
import { AgendaConsulta } from "@/src/ui/portada/agenda/agenda-consulta"

export const dynamic = "force-dynamic"
export const metadata: Metadata = {
  title: "Agenda tu consulta | BR TECH Digital Systems",
  description: "Treinta minutos, sin costo. Elige un horario para platicar sobre tu negocio con César y recibe la confirmación por WhatsApp.",
}

export default async function AgendarPage({ searchParams }: {
  searchParams: Promise<{ dolores?: string | string[] }>
}) {
  const parametros = await searchParams
  const dolores = [...new Set((typeof parametros.dolores === "string" ? parametros.dolores.split(",") : []).filter(esIdDolor))]
  let disponibilidad: DisponibilidadConsulta = { dias: [] }
  let errorInicial: string | undefined
  try {
    disponibilidad = await prospectos().consultarDisponibilidad.ejecutar()
  } catch (error) {
    console.error("[agenda] No se pudo cargar la disponibilidad:", error)
    errorInicial = "No pudimos consultar los horarios en este momento. Escríbenos por WhatsApp para agendar tu consulta."
  }
  return <AgendaConsulta disponibilidad={disponibilidad} doloresIniciales={dolores} errorInicial={errorInicial} />
}
