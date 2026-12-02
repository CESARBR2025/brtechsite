// Catálogo compartido por la portada y el registro de prospectos.
export const DOLORES=[
  {
    id: "corte-caja",
    titulo: "El corte de caja no cuadra.",
    solucion: "Cada venta queda registrada y el corte sale solo al cerrar el día.",
    mensaje: "el corte de caja no cuadra"
  },
  {
    id: "faltantes",
    titulo: "Me entero de que se acabó algo cuando el cliente lo pide.",
    solucion: "El sistema te avisa antes de que se acabe.",
    mensaje: "me entero tarde de que se acabó un producto"
  },
  {
    id: "dispersion",
    titulo: "Mi operación vive en WhatsApp, Excel y libretas.",
    solucion: "Todo en un solo lugar, y lo consultas desde tu celular.",
    mensaje: "mi operación vive en WhatsApp, Excel y libretas"
  },
  {
    id: "dependencia",
    titulo: "Si yo no estoy, el negocio no avanza.",
    solucion: "Tu equipo sabe qué sigue y tú lo ves desde donde estés.",
    mensaje: "si yo no estoy, el negocio no avanza"
  },
  {
    id: "mermas",
    titulo: "Se pierde producto y nadie responde por él.",
    solucion: "Cada movimiento queda con nombre, fecha y hora.",
    mensaje: "se pierde producto y nadie responde por él"
  },
  {
    id: "ganancia",
    titulo: "Vendo, pero no sé cuánto gano realmente.",
    solucion: "Ventas, gastos y ganancia, a la vista cada día.",
    mensaje: "no sé cuánto gano realmente"
  }
] as const

export type IdDolor=(typeof DOLORES)[number]["id"]

export const esIdDolor=(valor: string): valor is IdDolor =>
  DOLORES.some((dolor) => dolor.id===valor)
