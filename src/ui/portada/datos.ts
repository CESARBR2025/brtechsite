export const PANELES=[
  {
    titulo: "Tu operación, a la vista.",
    etiqueta: "Operación en ruta e inventarios",
    descripcion: "Tu repartidor cobra en la tienda y tú ves la venta al instante, estés donde estés."
  },
  {
    titulo: "Todas tus sucursales, una sola operación.",
    etiqueta: "Restaurantes y sucursales",
    descripcion: "Cobra en la caja, manda el pedido a cocina y revisa el cierre de cada sucursal desde tu celular."
  },
  {
    titulo: "Tu negocio, abierto las 24 horas.",
    etiqueta: "Presencia digital",
    descripcion: "Te encuentran en Google, conocen lo que haces y te escriben por WhatsApp con un toque."
  },
  {
    titulo: "Tu cliente se lleva tu marca.",
    etiqueta: "Experiencia del cliente",
    descripcion: "Recibe su ticket en el celular, paga desde su banco y vuelve a escribirte cuando te necesite."
  }
] as const

export const TARJETAS=[
  {
    titulo: "Ruta del día",
    etiqueta: "Próximamente · Cesmar Soft",
    descripcion: "Cada parada en orden, y el repartidor sabe qué sigue."
  },
  {
    titulo: "Camionetas en tiempo real",
    etiqueta: "Próximamente · Cesmar Soft",
    descripcion: "Dónde va cada unidad y cuánto lleva vendido."
  },
  {
    titulo: "Parrilla Norteña",
    etiqueta: "En operación · Parrilla Soft",
    descripcion: "Caja, cocina y cierre de sus sucursales."
  },
  {
    titulo: "Llegada al comercio",
    etiqueta: "Próximamente · Cesmar Soft",
    descripcion: "Escanea el código de la tienda y la visita queda confirmada."
  },
  {
    titulo: "¿Tu negocio es el siguiente?",
    etiqueta: "Tu proyecto",
    descripcion: "Cuéntanos qué te quita tiempo hoy. La primera plática no tiene costo."
  }
] as const

export const GARANTIAS=[
  {
    titulo: "Cuéntanos cómo trabajas.",
    etiqueta: "Primera plática · Sin costo",
    descripcion: "Nos metemos en tu negocio para entender quién hace qué, dónde se atora y qué te está costando. Sin compromiso."
  },
  {
    titulo: "Antes de construir, te mostramos cómo se verá."
  },
  {
    titulo: "Capacitamos a tu equipo en tu propio negocio."
  },
  {
    titulo: "Pagas por etapas, conforme lo ves funcionando."
  },
  {
    titulo: "Seis meses de soporte incluidos, a un mensaje de distancia."
  },
  {
    titulo: "Tu sistema, trabajando en tu negocio real desde el primer día."
  }
] as const

export const PREGUNTAS=[
  {
    pregunta: "¿Cuánto cuesta un proyecto?",
    respuesta: "Depende de cómo opera tu negocio: cada sistema se cotiza a la medida. La cotización es gratuita y sin compromiso, y te la mandamos en 48 horas."
  },
  {
    pregunta: "¿Cuánto tiempo toma?",
    respuesta: "Entre 30 y 60 días en la mayoría de los proyectos. El plazo exacto depende del alcance y de qué tan rápido tu equipo valide cada avance."
  },
  {
    pregunta: "¿Necesito saber de tecnología?",
    respuesta: "No. Nosotros nos encargamos de toda la parte técnica y capacitamos a tu equipo para que use el sistema con confianza desde el primer día."
  },
  {
    pregunta: "¿Qué pasa cuando terminan?",
    respuesta: "Cada proyecto incluye 6 meses de soporte. Después puedes contratar un plan de soporte continuo o seguir con tu propio equipo."
  },
  {
    pregunta: "¿Garantizan los resultados?",
    respuesta: "Garantizamos un sistema que funciona como se acordó y que resuelve el problema que definimos juntos. Los resultados de negocio se construyen en conjunto: te acompañamos para que el sistema se aproveche a fondo."
  },
  {
    pregunta: "¿En qué horario me atienden?",
    respuesta: "Te respondemos por WhatsApp en menos de 24 horas hábiles. Las consultas se agendan en línea: entre semana por la tarde y los sábados por la mañana. Para operaciones críticas hay un plan con atención a emergencias."
  }
] as const

export type Testimonio={
  etiqueta: string
  cita: string
  nombre: string
  negocio: string
}

// Se activa al recibir una cita real autorizada.
export const TESTIMONIO: Testimonio|null=null
