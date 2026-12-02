"use client"

import { useEffect,useRef,useState,type ReactNode } from "react"
import estilos from "./portada.module.css"

export function Carrusel({ id,tipo,children }: {
  id: string
  tipo: "vitrina"|"mosaico"
  children: ReactNode
}) {
  const contenedor=useRef<HTMLDivElement>(null)
  const [extremos,ponerExtremos]=useState({ inicio: true,fin: false })

  useEffect(() => {
    const elemento=contenedor.current
    if(!elemento) return
    const actualizar=() => ponerExtremos({
      inicio: elemento.scrollLeft<=2,
      fin: elemento.scrollLeft+elemento.clientWidth>=elemento.scrollWidth-2,
    })
    elemento.addEventListener("scroll",actualizar,{ passive: true })
    const observador=new ResizeObserver(actualizar)
    observador.observe(elemento)
    actualizar()
    return () => {
      elemento.removeEventListener("scroll",actualizar)
      observador.disconnect()
    }
  },[])

  function avanzar(direccion: number) {
    const elemento=contenedor.current
    if(!elemento) return
    const paso=(elemento.querySelector<HTMLElement>(`.${estilos.carta}`)?.offsetWidth||400)+20
    elemento.scrollBy({
      left: paso*direccion,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches? "instant":"smooth",
    })
  }

  return (
    <>
      <div className={estilos[tipo]} id={id} ref={contenedor}>{children}</div>
      <div className={estilos.flechas}>
        <button type="button" aria-label="Anterior" aria-controls={id} disabled={extremos.inicio} onClick={() => avanzar(-1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14.5 6-6 6 6 6" /></svg>
        </button>
        <button type="button" aria-label="Siguiente" aria-controls={id} disabled={extremos.fin} onClick={() => avanzar(1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9.5 6 6 6-6 6" /></svg>
        </button>
      </div>
    </>
  )
}
