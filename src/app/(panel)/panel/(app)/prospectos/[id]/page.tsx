import { notFound } from "next/navigation"
import { RecursoNoEncontrado } from "@/src/modules/shared/domain/errors"
import { prospectos } from "@/src/modules/prospectos/infrastructure/contenedor"
import { DetalleProspecto } from "@/src/ui/prospectos/detalle-prospecto"

export const dynamic = "force-dynamic"

export default async function PaginaProspecto({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  let dto
  try {
    dto = await prospectos().consultarProspectos.obtenerDetalle(id)
  } catch (err) {
    if (err instanceof RecursoNoEncontrado) notFound()
    throw err
  }
  return <DetalleProspecto dto={dto} />
}
