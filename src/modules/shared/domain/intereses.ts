/** Lo que le interesa al visitante; el formulario lo ofrece como opciones. */
export const INTERESES = {
  restaurantes: "Software para restaurantes",
  inventarios: "Control de inventarios",
  web: "Presencia digital",
  otro: "Otro / aún no sé",
} as const

export type InteresContacto = keyof typeof INTERESES

export function esInteres(valor: string): valor is InteresContacto {
  return Object.hasOwn(INTERESES, valor)
}

