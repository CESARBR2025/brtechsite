import { prospectos } from "@/src/modules/prospectos/infrastructure/contenedor"
import { ListaProspectos } from "@/src/ui/prospectos/lista-prospectos"

export const dynamic = "force-dynamic"

export default async function PaginaProspectos({ searchParams }: {
  searchParams: Promise<{ filtro?: string | string[] }>
}) {
  const { filtro: valor } = await searchParams
  const filtro = valor === "convertidos" || valor === "descartados" ? valor : "activos"
  const lista = await prospectos().consultarProspectos.listar({ filtro })
  return <ListaProspectos lista={lista} filtro={filtro} />
}
