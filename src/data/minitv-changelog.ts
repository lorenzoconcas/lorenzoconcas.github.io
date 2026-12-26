// Storico delle versioni pubblicate di MiniTV, dalla più recente.
// Date: cronologia dell'App Store; per l'APK, la pubblicazione sul sito.
import type { Lang } from '../i18n'

export interface Release {
  version: string
  date: string // AAAA-MM-GG
  channel: 'appstore' | 'apk'
  notes: Record<Lang, string[]>
}

export const minitvChangelog: Release[] = [
  {
    version: '4.0',
    date: '2026-12-25',
    channel: 'appstore',
    notes: {
      it: [
        'Preferiti e recenti in cima, sincronizzati con iCloud.',
        'Siri, Spotlight, Handoff e Attività in tempo reale.',
        'Picture in Picture, audio a schermo bloccato e nuovi controlli del player.',
        'Guida TV: ricerca dei programmi e promemoria.',
        'Backup di sorgenti e personalizzazioni in un file.',
        'Illuminazione soffusa intorno al video (iPhone, iPad, Mac).',
      ],
      en: [
        'Favourites and recents at the top, synced with iCloud.',
        'Siri, Spotlight, Handoff and Live Activities.',
        'Picture in Picture, audio with the screen locked and new player controls.',
        'TV guide: programme search and reminders.',
        'Back up sources and customisations to a file.',
        'Ambient glow around the video (iPhone, iPad, Mac).',
      ],
      fr: [
        'Favoris et récents en haut, synchronisés avec iCloud.',
        'Siri, Spotlight, Handoff et Activités en direct.',
        'Image dans l’image, audio écran verrouillé et nouvelles commandes du lecteur.',
        'Guide TV : recherche de programmes et rappels.',
        'Sauvegarde des sources et des réglages dans un fichier.',
        'Lumière d’ambiance autour de la vidéo (iPhone, iPad, Mac).',
      ],
      de: [
        'Favoriten und zuletzt gesehene Sender oben, mit iCloud synchronisiert.',
        'Siri, Spotlight, Handoff und Live-Aktivitäten.',
        'Bild-in-Bild, Ton bei gesperrtem Bildschirm und neue Player-Steuerung.',
        'TV-Programm: Sendungssuche und Erinnerungen.',
        'Sicherung von Quellen und Anpassungen in einer Datei.',
        'Stimmungslicht rund um das Video (iPhone, iPad, Mac).',
      ],
      es: [
        'Favoritos y recientes arriba, sincronizados con iCloud.',
        'Siri, Spotlight, Handoff y Actividades en directo.',
        'Picture in Picture, audio con la pantalla bloqueada y nuevos controles del reproductor.',
        'Guía TV: búsqueda de programas y recordatorios.',
        'Copia de seguridad de fuentes y personalizaciones en un archivo.',
        'Iluminación ambiental alrededor del vídeo (iPhone, iPad, Mac).',
      ],
      pt: [
        'Favoritos e recentes no topo, sincronizados com o iCloud.',
        'Siri, Spotlight, Handoff e Atividades ao vivo.',
        'Picture in Picture, áudio com o ecrã bloqueado e novos controlos do leitor.',
        'Guia TV: pesquisa de programas e lembretes.',
        'Cópia de segurança de fontes e personalizações num ficheiro.',
        'Iluminação ambiente à volta do vídeo (iPhone, iPad, Mac).',
      ],
    },
  },
  {
    version: '3.2.2',
    date: '2026-12-11',
    channel: 'apk',
    notes: {
      it: [
        'Allineata alla 3.2 per iPhone: scheda Canali unica e Guida TV.',
        'Nuova scheda Impostazioni e canale singolo rinnovato.',
        'Gli aggiornamenti si scaricano e si installano dall’app.',
      ],
      en: [
        'In line with 3.2 for iPhone: a single Channels tab and the TV guide.',
        'New Settings tab and a redesigned single channel editor.',
        'Updates are downloaded and installed from within the app.',
      ],
      fr: [
        'Alignée sur la 3.2 pour iPhone : un seul onglet Chaînes et le Guide TV.',
        'Nouvel onglet Réglages et éditeur de chaîne repensé.',
        'Les mises à jour se téléchargent et s’installent depuis l’app.',
      ],
      de: [
        'Auf dem Stand von 3.2 für das iPhone: ein gemeinsamer Sender-Tab und TV-Programm.',
        'Neuer Einstellungen-Tab und überarbeiteter Einzelsender-Editor.',
        'Updates werden in der App heruntergeladen und installiert.',
      ],
      es: [
        'A la par de la 3.2 para iPhone: una sola pestaña Canales y la Guía TV.',
        'Nueva pestaña Ajustes y editor de canal renovado.',
        'Las actualizaciones se descargan e instalan desde la app.',
      ],
      pt: [
        'Alinhada com a 3.2 para iPhone: um único separador Canais e o Guia TV.',
        'Novo separador Definições e editor de canal renovado.',
        'As atualizações são transferidas e instaladas na app.',
      ],
    },
  },
  {
    version: '3.2',
    date: '2026-12-10',
    channel: 'appstore',
    notes: {
      it: [
        'Multiview: fino a 4 canali insieme (Premium; iPhone, iPad, Mac).',
        'Widget «In onda» (Premium; iPhone, iPad).',
      ],
      en: [
        'Multiview: up to 4 channels at once (Premium; iPhone, iPad, Mac).',
        '“On now” widget (Premium; iPhone, iPad).',
      ],
      fr: [
        'Multiview : jusqu’à 4 chaînes en même temps (Premium ; iPhone, iPad, Mac).',
        'Widget « En direct » (Premium ; iPhone, iPad).',
      ],
      de: [
        'Multiview: bis zu 4 Sender gleichzeitig (Premium; iPhone, iPad, Mac).',
        'Widget „Jetzt im TV“ (Premium; iPhone, iPad).',
      ],
      es: [
        'Multiview: hasta 4 canales a la vez (Premium; iPhone, iPad, Mac).',
        'Widget «En emisión» (Premium; iPhone, iPad).',
      ],
      pt: [
        'Multiview: até 4 canais em simultâneo (Premium; iPhone, iPad, Mac).',
        'Widget «No ar» (Premium; iPhone, iPad).',
      ],
    },
  },
  {
    version: '3.1',
    date: '2026-12-07',
    channel: 'appstore',
    notes: {
      it: ['Animazione e suono di avvio disattivabili.', 'Formato video predefinito e scheda Impostazioni rinnovata.'],
      en: ['Start-up animation and sound can be turned off.', 'Default video format and a redesigned Settings tab.'],
      fr: ['Animation et son de démarrage désactivables.', 'Format vidéo par défaut et onglet Réglages repensé.'],
      de: [
        'Startanimation und -ton lassen sich ausschalten.',
        'Standard-Videoformat und überarbeiteter Einstellungen-Tab.',
      ],
      es: [
        'Animación y sonido de inicio desactivables.',
        'Formato de vídeo predeterminado y pestaña Ajustes renovada.',
      ],
      pt: ['Animação e som de arranque desativáveis.', 'Formato de vídeo predefinido e separador Definições renovado.'],
    },
  },
  {
    version: '3.0',
    date: '2026-12-01',
    channel: 'appstore',
    notes: {
      it: [
        'Arriva la Guida TV (Premium), per le playlist e i canali con una guida XMLTV.',
        'TV e radio in un’unica scheda Canali.',
        'Le playlist online si aggiornano da sole.',
      ],
      en: [
        'The TV guide arrives (Premium), for playlists and channels with an XMLTV guide.',
        'TV and radio in a single Channels tab.',
        'Online playlists update automatically.',
      ],
      fr: [
        'Le Guide TV arrive (Premium), pour les playlists et chaînes avec un guide XMLTV.',
        'TV et radio dans un seul onglet Chaînes.',
        'Les playlists en ligne se mettent à jour toutes seules.',
      ],
      de: [
        'Das TV-Programm ist da (Premium), für Playlists und Sender mit XMLTV-Daten.',
        'TV und Radio in einem gemeinsamen Sender-Tab.',
        'Online-Playlists aktualisieren sich selbst.',
      ],
      es: [
        'Llega la Guía TV (Premium), para listas y canales con una guía XMLTV.',
        'TV y radio en una sola pestaña Canales.',
        'Las listas en línea se actualizan solas.',
      ],
      pt: [
        'Chega o Guia TV (Premium), para listas e canais com um guia XMLTV.',
        'TV e rádio num único separador Canais.',
        'As listas online atualizam-se sozinhas.',
      ],
    },
  },
  {
    version: '2.0.2',
    date: '2026-11-26',
    channel: 'appstore',
    notes: {
      it: ['Lo sblocco Premium segue correttamente gli acquisti, anche dopo un rimborso.'],
      en: ['The Premium unlock now follows purchases correctly, including after a refund.'],
      fr: ['Le déblocage Premium suit correctement les achats, y compris après un remboursement.'],
      de: ['Die Premium-Freischaltung folgt nun korrekt den Käufen, auch nach einer Erstattung.'],
      es: ['El desbloqueo Premium refleja correctamente las compras, también tras un reembolso.'],
      pt: ['O desbloqueio Premium acompanha corretamente as compras, mesmo após um reembolso.'],
    },
  },
  {
    version: '2.0.1',
    date: '2026-11-25',
    channel: 'appstore',
    notes: {
      it: [
        'Nuova app per Apple TV.',
        'Sincronizzazione con iCloud.',
        'Disponibile in italiano, inglese, francese, spagnolo e portoghese.',
      ],
      en: ['New app for Apple TV.', 'iCloud sync.', 'Available in Italian, English, French, Spanish and Portuguese.'],
      fr: [
        'Nouvelle app pour Apple TV.',
        'Synchronisation avec iCloud.',
        'Disponible en italien, anglais, français, espagnol et portugais.',
      ],
      de: [
        'Neue App für Apple TV.',
        'Synchronisierung mit iCloud.',
        'Verfügbar auf Italienisch, Englisch, Französisch, Spanisch und Portugiesisch.',
      ],
      es: [
        'Nueva app para Apple TV.',
        'Sincronización con iCloud.',
        'Disponible en italiano, inglés, francés, español y portugués.',
      ],
      pt: [
        'Nova app para Apple TV.',
        'Sincronização com o iCloud.',
        'Disponível em italiano, inglês, francês, espanhol e português.',
      ],
    },
  },
  {
    version: '2.0.1',
    date: '2026-11-25',
    channel: 'apk',
    notes: {
      it: [
        'App in italiano, inglese, francese, spagnolo e portoghese.',
        'Scelta dell’ordine dei gruppi e riepilogo dei canali nelle Sorgenti.',
      ],
      en: [
        'App in Italian, English, French, Spanish and Portuguese.',
        'Choose the group order, with a channel summary in Sources.',
      ],
      fr: [
        'App en italien, anglais, français, espagnol et portugais.',
        'Choix de l’ordre des groupes et résumé des chaînes dans Sources.',
      ],
      de: [
        'App auf Italienisch, Englisch, Französisch, Spanisch und Portugiesisch.',
        'Reihenfolge der Gruppen wählbar, Senderübersicht in den Quellen.',
      ],
      es: [
        'App en italiano, inglés, francés, español y portugués.',
        'Orden de los grupos a elegir y resumen de canales en Fuentes.',
      ],
      pt: [
        'App em italiano, inglês, francês, espanhol e português.',
        'Escolha da ordem dos grupos e resumo dos canais em Fontes.',
      ],
    },
  },
  {
    version: '2.0',
    date: '2026-11-19',
    channel: 'apk',
    notes: {
      it: ['Android riscritta sulla base della 2.0 per iOS e macOS.'],
      en: ['Android app rebuilt on the basis of 2.0 for iOS and macOS.'],
      fr: ['App Android réécrite sur la base de la 2.0 pour iOS et macOS.'],
      de: ['Android-App auf Basis von 2.0 für iOS und macOS neu entwickelt.'],
      es: ['App para Android reescrita a partir de la 2.0 para iOS y macOS.'],
      pt: ['App Android reescrita com base na 2.0 para iOS e macOS.'],
    },
  },
  {
    version: '2.0',
    date: '2026-11-14',
    channel: 'appstore',
    notes: {
      it: [
        'Griglia dei canali rinnovata, con logo, colori, ordine e gruppi.',
        'VLC come alternativa automatica al player di sistema.',
        'Header HTTP personalizzati per canale.',
      ],
      en: [
        'Redesigned channel grid with logos, colours, ordering and groups.',
        'VLC as an automatic fallback for the system player.',
        'Custom HTTP headers per channel.',
      ],
      fr: [
        'Grille des chaînes repensée, avec logos, couleurs, ordre et groupes.',
        'VLC en solution de repli automatique du lecteur système.',
        'En-têtes HTTP personnalisés par chaîne.',
      ],
      de: [
        'Neues Senderraster mit Logos, Farben, Sortierung und Gruppen.',
        'VLC als automatische Alternative zum Systemplayer.',
        'Eigene HTTP-Header pro Sender.',
      ],
      es: [
        'Cuadrícula de canales renovada, con logotipos, colores, orden y grupos.',
        'VLC como alternativa automática al reproductor del sistema.',
        'Cabeceras HTTP personalizadas por canal.',
      ],
      pt: [
        'Grelha de canais renovada, com logótipos, cores, ordem e grupos.',
        'VLC como alternativa automática ao leitor do sistema.',
        'Cabeçalhos HTTP personalizados por canal.',
      ],
    },
  },
  {
    version: '1.1',
    date: '2025-09-27',
    channel: 'appstore',
    notes: {
      it: ['Link minitv:// per aggiungere le playlist più velocemente.'],
      en: ['minitv:// links to add playlists faster.'],
      fr: ['Liens minitv:// pour ajouter des playlists plus vite.'],
      de: ['minitv://-Links, um Playlists schneller hinzuzufügen.'],
      es: ['Enlaces minitv:// para añadir listas más rápido.'],
      pt: ['Ligações minitv:// para adicionar listas mais depressa.'],
    },
  },
  {
    version: '1.0.1',
    date: '2025-09-18',
    channel: 'appstore',
    notes: {
      it: ['Supporto a iOS 26.'],
      en: ['Support for iOS 26.'],
      fr: ['Prise en charge d’iOS 26.'],
      de: ['Unterstützung für iOS 26.'],
      es: ['Compatibilidad con iOS 26.'],
      pt: ['Compatibilidade com o iOS 26.'],
    },
  },
]
