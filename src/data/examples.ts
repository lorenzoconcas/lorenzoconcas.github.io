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
    fr: {
      kind: 'Site vitrine',
      text: 'Le site d’une entreprise d’installation de chauffage et de solaire : services, marques, histoire et demande de devis. En italien.',
    },
    de: {
      kind: 'Unternehmenswebsite',
      text: 'Die Seite eines Installationsbetriebs für Heizung und Solar: Leistungen, Marken, Geschichte und Angebotsanfrage. Auf Italienisch.',
    },
    es: {
      kind: 'Sitio corporativo',
      text: 'La página de una empresa de instalaciones de calefacción y energía solar: servicios, marcas, historia y solicitud de presupuesto. En italiano.',
    },
    pt: {
      kind: 'Site institucional',
      text: 'A página de uma empresa de instalações de aquecimento e energia solar: serviços, marcas, história e pedido de orçamento. Em italiano.',
    },
  },
]

export const demoUrl = (slug: string) => `${import.meta.env.BASE_URL}demo/${slug}/index.html`
