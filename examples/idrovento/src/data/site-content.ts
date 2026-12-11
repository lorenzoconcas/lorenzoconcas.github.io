export interface NavigationItem {
  label: string
  href: string
}

export interface FeaturedService {
  title: string
  eyebrow: string
  description: string
  image: string
  imageAlt: string
}

export interface CompactService {
  title: string
  description: string
  icon: string
}

export interface Commitment {
  title: string
  description: string
  icon: string
}

export const navigationItems: NavigationItem[] = [
  { label: 'Energia', href: '#top' },
  { label: 'I nostri servizi', href: '#servizi' },
  { label: 'Azienda', href: '#azienda' },
  { label: 'Contatti', href: '#contatti' },
]

export const hero = {
  eyebrow: 'Precisione e Vitalità',
  title: 'Idrovento',
  highlightedTitle: 'Impianti',
  description:
    "Installiamo impianti fotovoltaici, termoidraulici e di condizionamento per case e aziende a Villasole e in tutta la Sardegna, con un'esperienza costruita dal 1996.",
  image:
    './hero.jpg',
  imageAlt:
    'Tetto moderno con pannelli solari durante il tramonto',
}

export const featuredServices: FeaturedService[] = [
  {
    title: 'Pannelli Solari',
    eyebrow: 'Green Energy',
    description:
      "Progettazione e posa in opera di impianti fotovoltaici ad alto rendimento per l'indipendenza energetica totale.",
    image:
      './solare.jpg',
    imageAlt: 'Installazione professionale di un pannello solare',
  },
  {
    title: 'Termoidraulica',
    eyebrow: 'Termoidraulica',
    description:
      'Sistemi di riscaldamento all’avanguardia e gestione idrica intelligente per il massimo comfort abitativo.',
    image:
      './termoidraulica.jpg',
    imageAlt: 'Impianto termoidraulico moderno in un ambiente tecnico ordinato',
  },
]

export const compactServices: CompactService[] = [
  {
    title: 'Condizionamento',
    description: 'Climatizzazione di precisione con tecnologia inverter per il risparmio energetico.',
    icon: 'ac_unit',
  },
  {
    title: "Erogatori d'Acqua",
    description: 'Acqua pura direttamente dal tuo rubinetto, filtrata e refrigerata per la casa e l’ufficio.',
    icon: 'water_full',
  },
  {
    title: 'Distributori Automatici',
    description: 'Soluzioni complete per la ristorazione automatica in ambienti comunitari e aziendali.',
    icon: 'pending_actions',
  },
]

export const partners = ['CALDORA', 'VENTIQUA', 'TEPORA', 'HELIOTERM', 'FLUXERA']

export const commitments: Commitment[] = [
  {
    title: 'Qualità Certificata',
    description: 'Utilizziamo esclusivamente componenti di prima scelta dai leader mondiali del settore.',
    icon: 'verified',
  },
  {
    title: 'Esperienza dal 1996',
    description: 'La competenza dei nostri tecnici garantisce installazioni impeccabili e durature da trent’anni.',
    icon: 'engineering',
  },
  {
    title: 'Focus Sostenibilità',
    description: 'Ogni progetto è ottimizzato per ridurre l’impatto ambientale e i costi in bolletta.',
    icon: 'eco',
  },
]

export const about = {
  image:
    './villa.jpg',
  imageAlt: 'Villa moderna in Sardegna con impianti tecnologici integrati',
}
