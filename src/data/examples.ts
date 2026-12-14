import idrovento from '../assets/examples/idrovento.jpg'

/** Siti dimostrativi: aziende e dati inventati. I file compilati stanno in public/demo/<slug>/. */
export const examples = [
  {
    slug: 'idrovento',
    name: 'Idrovento Impianti',
    shot: idrovento,
    stack: 'Vue, Tailwind CSS',
    it: {
      kind: 'Sito vetrina',
      text: 'La pagina di un’azienda di impianti: servizi, marchi trattati, storia e richiesta di preventivo.',
    },
    en: {
      kind: 'Business website',
      text: 'A one-page site for a heating and solar installer: services, brands, history and quote request. In Italian.',
    },
  },
]

export const demoUrl = (slug: string) => `${import.meta.env.BASE_URL}demo/${slug}/index.html`
