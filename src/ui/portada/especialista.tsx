"use client"

import Image from "next/image"
import { useEffect,useRef,useState } from "react"
import { WHATSAPP } from "@/src/ui/marketing/datos-contacto"
import { evento } from "@/src/ui/analitica"
import estilos from "./portada.module.css"

export function Especialista() {
  const [asoma,ponerAsoma]=useState(false)
  const mostrado=useRef(false)

  useEffect(() => {
    const trabajo=document.getElementById("trabajo")
    if(!trabajo) return
    let temporizador: ReturnType<typeof setTimeout>|undefined
    const observador=new IntersectionObserver(([entrada]) => {
      if(!entrada.isIntersecting||mostrado.current) return
      mostrado.current=true
      observador.disconnect()
      ponerAsoma(true)
      temporizador=setTimeout(() => ponerAsoma(false),6000)
    },{ threshold: 0.4 })
    observador.observe(trabajo)
    return () => {
      observador.disconnect()
      clearTimeout(temporizador)
    }
  },[])

  // wa.me espera %20, no "+", para los espacios
  const destino=`${WHATSAPP.url.split("?")[0]}?text=${encodeURIComponent("Hola César, vi su sitio y me gustaría platicar sobre mi negocio.")}`

  return (
    <a className={`${estilos.especialista} ${asoma? estilos.asoma:""}`} href={destino}
      target="_blank" rel="noopener noreferrer" aria-label="Habla con César por WhatsApp"
      {...evento("whatsapp",{ origen: "especialista" })}>
      <span className={estilos.globo}><b>¿Platicamos?</b> Habla con César</span>
      <span className={estilos.cara}><Image src="/portada/cesar.webp" width={136} height={136} sizes="60px" alt="" /><i /></span>
    </a>
  )
}
