/** Valida exactamente 16 dígitos y su verificador mediante el algoritmo de Luhn. */
export function esTarjetaValida(texto: string): boolean {
  if (texto.length !== 16 || !/^\d{16}$/.test(texto)) return false

  let suma = 0
  for (let i = 0; i < texto.length; i++) {
    let digito = Number(texto[i])
    if (i % 2 === 0) {
      digito *= 2
      if (digito > 9) digito -= 9
    }
    suma += digito
  }
  return suma % 10 === 0
}
