"use client"

import { useEffect } from "react"
import estilos from "./portada.module.css"

export function ActivadorRevela() {
  useEffect(() => {
    const elementos=document.querySelectorAll<HTMLElement>(`.${estilos.raiz} .${estilos.revela}, .${estilos.raiz} .${estilos.panel}`)
    const temporizadores=new Set<ReturnType<typeof setTimeout>>()
    const observador=new IntersectionObserver((entradas) => {
      entradas.forEach((entrada) => {
        if(!entrada.isIntersecting) return
        const elemento=entrada.target as HTMLElement
        const hermanos=Array.from(elemento.parentElement?.querySelectorAll(`:scope > .${estilos.revela}`)??[])
        elemento.style.transitionDelay=`${Math.max(0,hermanos.indexOf(elemento))*90}ms`
        elemento.classList.add(estilos.visible)
        const temporizador=setTimeout(() => {
          elemento.style.transitionDelay=""
          temporizadores.delete(temporizador)
        },1400)
        temporizadores.add(temporizador)
        observador.unobserve(elemento)
      })
    },{ threshold: 0.15 })
    elementos.forEach((elemento) => observador.observe(elemento))
    return () => {
      observador.disconnect()
      temporizadores.forEach(clearTimeout)
      elementos.forEach((elemento) => { elemento.style.transitionDelay="" })
    }
  },[])

  return null
}
