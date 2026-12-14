/** La barra di ricerca compare solo quando l'elenco supera questo numero di voci. */
export const SEARCH_THRESHOLD = 5

const normalize = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

/** Tutte le parole cercate devono comparire in almeno uno dei campi (maiuscole e accenti ignorati). */
export function matches(query: string, fields: string[]) {
  const text = normalize(fields.join(' '))
  return normalize(query)
    .split(/\s+/)
    .every((word) => text.includes(word))
}
