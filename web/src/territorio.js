// Alias de presentación del piloto. No altera IDs, coordenadas ni datos enviados.
export function nombrePiloto(texto) {
  if (typeof texto !== 'string') return texto
  return texto.replace(/\bLircay\b/gi, n => n === 'LIRCAY' ? 'PAMPAS' : 'Pampas')
}

export function provinciaVisible(zona) {
  if (/^Lircay$/i.test(zona?.distrito) && /^Angaraes$/i.test(zona?.provincia)) {
    return zona.provincia === 'ANGARAES' ? 'TAYACAJA' : 'Tayacaja'
  }
  return zona?.provincia
}
