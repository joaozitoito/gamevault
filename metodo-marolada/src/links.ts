export const pendente = (valor: string) => valor.startsWith('[')

/** Link de checkout com os utm_* da página; sem link configurado, leva pros planos. */
export function checkoutUrl(link: string, search = window.location.search) {
  if (pendente(link)) return '#planos'
  const url = new URL(link)
  for (const [k, v] of new URLSearchParams(search)) {
    if (k.startsWith('utm_')) url.searchParams.set(k, v)
  }
  return url.toString()
}
