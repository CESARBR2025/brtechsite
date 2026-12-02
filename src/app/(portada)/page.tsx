import { Hero } from "@/src/ui/portada/hero"
import { Paneles } from "@/src/ui/portada/paneles"
import { TrabajoReciente } from "@/src/ui/portada/trabajo-reciente"
import { TeSuena } from "@/src/ui/portada/te-suena"
import { SoloEnBrtech } from "@/src/ui/portada/solo-en-brtech"
import { Testimonio } from "@/src/ui/portada/testimonio"
import { Preguntas } from "@/src/ui/portada/preguntas"
import { Cierre } from "@/src/ui/portada/cierre"
import { TESTIMONIO } from "@/src/ui/portada/datos"
import { EMPRESA } from "@/src/ui/marketing/datos-contacto"
import { metadatosPagina, negocioJsonLd } from "@/src/ui/marketing/metadatos"

export const metadata = metadatosPagina({
  titulo: EMPRESA.nombre,
  descripcion: EMPRESA.descripcion,
  ruta: "/",
})

export default function PortadaPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(negocioJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Hero />
      <Paneles />
      <TrabajoReciente />
      <TeSuena />
      <SoloEnBrtech />
      <Testimonio testimonio={TESTIMONIO} />
      <Preguntas />
      <Cierre />
    </>
  )
}
