import travelbuddyIcon from '../assets/apps/travelbuddy.png'
import minitvIcon from '../assets/apps/minitv.png'
import racemapIcon from '../assets/apps/racemap.png'
import curalinkIcon from '../assets/apps/curalink.png'
import speseIcon from '../assets/apps/spese-immobili.png'
import eldercareIcon from '../assets/apps/eldercare.png'
import autogarageIcon from '../assets/apps/autogarage.png'
import photoniumIcon from '../assets/apps/photonium.png'
import loomIcon from '../assets/apps/loom.png'
import { AUTOGARAGE_APK } from './flags'

import eldercarePrivacyIt from '../content/privacy/eldercare.it.html?raw'
import eldercarePrivacyEn from '../content/privacy/eldercare.en.html?raw'
import autogaragePrivacyIt from '../content/privacy/autogarage.it.html?raw'
import autogaragePrivacyEn from '../content/privacy/autogarage.en.html?raw'
import travelbuddyPrivacyIt from '../content/privacy/travelbuddy.it.html?raw'
import travelbuddyPrivacyEn from '../content/privacy/travelbuddy.en.html?raw'
import minitvPrivacyIt from '../content/privacy/minitv.it.html?raw'
import minitvPrivacyEn from '../content/privacy/minitv.en.html?raw'
import minitvPrivacyFr from '../content/privacy/minitv.fr.html?raw'
import minitvPrivacyEs from '../content/privacy/minitv.es.html?raw'
import minitvPrivacyPt from '../content/privacy/minitv.pt.html?raw'
import racemapPrivacy from '../content/privacy/racemap.html?raw'
import curalinkPrivacy from '../content/privacy/curalink.html?raw'
import photoniumPrivacyIt from '../content/privacy/photonium.it.html?raw'
import photoniumPrivacyEn from '../content/privacy/photonium.en.html?raw'
import spesePrivacyIt from '../content/privacy/spese-immobili.it.html?raw'
import spesePrivacyEn from '../content/privacy/spese-immobili.en.html?raw'
import spesePrivacyFr from '../content/privacy/spese-immobili.fr.html?raw'
import spesePrivacyDe from '../content/privacy/spese-immobili.de.html?raw'
import spesePrivacyEs from '../content/privacy/spese-immobili.es.html?raw'
import spesePrivacyPt from '../content/privacy/spese-immobili.pt.html?raw'

export const CONTACT_EMAIL = 'contact@lorenzoconcas.it'
// Assistenza delle app: la stessa degli store e delle informative.
export const SUPPORT_EMAIL = 'appstore@lorenzoconcas.it'
const base = import.meta.env.BASE_URL
// I pacchetti sono allegati alle GitHub Releases del repository «releases».
const LOOM_DMG = 'https://github.com/lorenzoconcas/releases/releases/download/loom-v1.0.1/Loom-1.0.1.dmg'
const LOOM_WIN =
  'https://github.com/lorenzoconcas/releases/releases/download/loom-v1.0.1/Loom-1.0.1-windows-x64-setup.exe'
const LOOM_WIN_ARM =
  'https://github.com/lorenzoconcas/releases/releases/download/loom-v1.0.1/Loom-1.0.1-windows-arm64-setup.exe'

export type StoreKind = 'ios' | 'mac' | 'apk' | 'web' | 'testflight' | 'dmg' | 'win' | 'winArm'

export interface Store {
  kind: StoreKind
  href: string
}
export interface PrivacyDoc {
  lang: string
  label: string
  heading: string
  html: string
}

export interface AppInfo {
  slug: string
  name: string
  title: string
  summary: string // card in home
  lead: string // pagina app
  icon: string
  color: string
  platforms: string[]
  version?: string
  soon?: boolean // non ancora pubblicata: niente store, informativa quando ci sarà
  features: { title: string; text: string }[]
  stores: Store[]
  notes: string[]
  disclaimer?: { title: string; text: string } // avviso ben visibile sopra i download
  privacy: PrivacyDoc[]
  homeLinks: { label: string; href: string; external?: boolean }[]
}

export const apps: AppInfo[] = [
  {
    slug: 'travelbuddy',
    name: 'TravelBuddy',
    title: 'TravelBuddy: Mappa e Documenti',
    summary: 'Viaggi, biglietti, documenti e ricordi in un’unica app, anche offline, con la mappa dei paesi visitati.',
    lead: 'Pianifica i tuoi viaggi, tieni biglietti e documenti sempre a portata di mano e gratta sulla mappa i paesi che hai visitato. Senza account e senza pubblicità.',
    icon: travelbuddyIcon,
    color: '#1f5fbf',
    platforms: ['iOS', 'iPadOS'],
    version: '1.0',
    features: [
      {
        title: 'Viaggi con giorni e tappe',
        text: 'Programma, luoghi, spese, checklist, calendario e promemoria per ogni viaggio.',
      },
      {
        title: 'Biglietti e documenti',
        text: 'PDF, foto, scansioni e pass di Wallet: il testo è letto sul dispositivo e si cerca dentro i documenti.',
      },
      {
        title: 'Durante il viaggio',
        text: 'Cosa succede adesso e cosa viene dopo, meteo, widget e conto alla rovescia della partenza.',
      },
      {
        title: 'Mappa dei paesi visitati',
        text: 'Una mappa del mondo da grattare, con ricordi, riepilogo e statistiche.',
      },
    ],
    stores: [{ kind: 'ios', href: 'https://apps.apple.com/it/app/travelbuddy-mappa-e-documenti/id6836971113' }],
    notes: [
      'Disponibile su App Store per iPhone e iPad con iOS 18 o successivo.',
      'Gratis fino a 3 viaggi. TravelBuddy Pro è un acquisto unico, senza abbonamento: in promozione a 9,99 € fino al 31 gennaio 2027.',
    ],
    privacy: [
      { lang: 'it', label: 'Italiano', heading: 'Informativa sulla privacy', html: travelbuddyPrivacyIt },
      { lang: 'en', label: 'English', heading: 'Privacy Policy', html: travelbuddyPrivacyEn },
    ],
    homeLinks: [
      {
        label: 'App Store',
        href: 'https://apps.apple.com/it/app/travelbuddy-mappa-e-documenti/id6836971113',
        external: true,
      },
    ],
  },
  {
    slug: 'minitv',
    name: 'MiniTV',
    title: 'MiniTV – Player per radio e video in streaming per iOS, macOS, tvOS e Android',
    summary:
      'Player leggero per radio e video in streaming. Aggiungi le tue playlist e organizza i canali in una griglia pulita e veloce.',
    lead: "Aggiungi le tue playlist M3U/M3U8 o JSON, organizza i canali a modo tuo e guarda in modo fluido con un'interfaccia pulita e veloce.",
    icon: minitvIcon,
    color: '#ef4d44',
    platforms: ['iOS', 'iPadOS', 'macOS', 'tvOS', 'Android'],
    version: '3.2',
    features: [
      { title: 'Import facile', text: 'Supporto a URL remoti e file locali. Riconosce M3U/M3U8 e il formato JSON.' },
      {
        title: 'Riproduzione stabile',
        text: 'Player di sistema con VLC come alternativa automatica su iPhone, iPad e Mac; su Android ExoPlayer con HLS e DASH, Picture-in-Picture e Google Cast.',
      },
      {
        title: 'I canali a modo tuo',
        text: 'Schede con logo e colori, ordine alfabetico, manuale o per gruppo; puoi personalizzare o nascondere ogni canale.',
      },
    ],
    stores: [
      { kind: 'ios', href: 'https://apps.apple.com/it/app/minitv/id6751760709' },
      { kind: 'mac', href: 'https://apps.apple.com/it/app/minitv/id6751760709' },
      { kind: 'apk', href: `${base}minitv/MiniTV.apk` },
    ],
    notes: [
      "Nota: l'app non include canali preinstallati. Usa solo sorgenti di cui possiedi i diritti di visione/redistribuzione.",
      "Android: l'app si installa dal file APK (non è sul Play Store). Dopo il download, consenti l'installazione da questa fonte quando Android lo chiede; poi apri il file. Per le trasmissioni su TV usa Google Cast.",
    ],
    privacy: [
      { lang: 'it', label: 'Italiano', heading: 'Privacy Policy', html: minitvPrivacyIt },
      { lang: 'en', label: 'English', heading: 'Privacy Policy', html: minitvPrivacyEn },
      { lang: 'fr', label: 'Français', heading: 'Politique de confidentialité', html: minitvPrivacyFr },
      { lang: 'es', label: 'Español', heading: 'Política de privacidad', html: minitvPrivacyEs },
      { lang: 'pt', label: 'Português', heading: 'Política de privacidade', html: minitvPrivacyPt },
    ],
    homeLinks: [
      { label: 'App Store', href: 'https://apps.apple.com/it/app/minitv/id6751760709', external: true },
      { label: 'APK Android', href: `${base}minitv/MiniTV.apk`, external: true },
    ],
  },
  {
    slug: 'racemap',
    name: 'RaceMap',
    title: 'RaceMap – Calendario, circuiti e classifiche per iPhone, iPad e Apple Watch',
    summary:
      'Calendario, circuiti, classifiche e Live Activity per seguire ogni weekend di gara. Anche su Apple Watch.',
    lead: 'Il tuo weekend di gara sempre a portata di mano: conto alla rovescia, Live Activity, widget, promemoria per ogni sessione, schede dei circuiti e classifiche aggiornate dopo ogni gara.',
    icon: racemapIcon,
    color: '#e5484d',
    platforms: ['iOS', 'iPadOS', 'Apple Watch'],
    version: '1.0.0',
    features: [
      {
        title: 'La prossima gara a colpo d’occhio',
        text: 'Conto alla rovescia alla prossima sessione e programma completo del weekend nel tuo fuso orario.',
      },
      {
        title: 'Live Activity e Dynamic Island',
        text: 'Segui una sessione dalla Lock Screen o dalla Dynamic Island, con conto alla rovescia e avanzamento (iPhone).',
      },
      {
        title: 'Widget',
        text: 'Prossima sessione, classifica piloti, classifica costruttori e mappa della gara, anche sulla Lock Screen.',
      },
      {
        title: 'Promemoria e Calendario',
        text: 'Un avviso 15 minuti prima di ogni sessione e l’aggiunta del weekend al Calendario con un tocco.',
      },
      {
        title: 'Schede dei circuiti',
        text: 'Tracciato animato, curve, giri, record sul giro e vista satellitare 3D. I tracciati funzionano anche offline.',
      },
      {
        title: 'Classifiche e statistiche',
        text: 'Piloti e costruttori con i colori delle squadre, grafici dei punti per ogni pilota e team, e i tuoi preferiti.',
      },
      { title: 'Apple Watch', text: 'Calendario, classifiche e dettaglio gara direttamente dal polso.' },
    ],
    stores: [{ kind: 'ios', href: 'https://apps.apple.com/it/app/racemap/id6753078610' }],
    notes: [
      'Nota: l’app è indipendente e non è affiliata, approvata né sponsorizzata da Formula 1, dalla FIA o dai team; i marchi appartengono ai rispettivi proprietari. Non mostra telemetria né tempi in diretta: i risultati e le classifiche si aggiornano dopo le sessioni.',
      'Dati di gara da Ergast tramite Jolpica (licenza CC BY-NC-SA 4.0, uso non commerciale); tracciati dal progetto f1-circuits (licenza MIT); foto dei piloti da Wikimedia Commons con le rispettive licenze, citate in Info > Crediti e licenze.',
    ],
    privacy: [{ lang: 'it', label: 'Italiano', heading: 'Privacy Policy', html: racemapPrivacy }],
    homeLinks: [{ label: 'App Store', href: 'https://apps.apple.com/it/app/racemap/id6753078610', external: true }],
  },
  {
    slug: 'curalink',
    name: 'CuraLink',
    title: 'CuraLink – Comunica col tuo medico',
    summary:
      'Prepara in pochi secondi le richieste di farmaci e terapie da inviare al tuo medico. I dati restano sul dispositivo.',
    lead: 'CuraLink aiuta a preparare messaggi da inviare al proprio medico riguardo farmaci e terapie, mantenendo tutti i dati esclusivamente sul dispositivo.',
    icon: curalinkIcon,
    color: '#3b9cf0',
    platforms: ['iOS', 'iPadOS'],
    version: '1.0.0',
    features: [
      {
        title: 'Messaggi pronti in pochi secondi',
        text: 'Organizza i farmaci e prepara facilmente richieste da inviare al medico.',
      },
      { title: 'Privacy totale', text: 'Tutti i dati rimangono salvati esclusivamente sul dispositivo.' },
      {
        title: 'Invio tramite le tue app preferite',
        text: 'CuraLink prepara il messaggio e lo invia tramite email o app di messaggistica già presenti sul dispositivo.',
      },
    ],
    stores: [{ kind: 'ios', href: 'https://apps.apple.com/it/app/curalink/id6766103993' }],
    notes: [
      "Nota: CuraLink non fornisce consigli medici, diagnosi o prescrizioni. L'app aiuta esclusivamente a preparare messaggi destinati al proprio medico.",
    ],
    privacy: [{ lang: 'it', label: 'Italiano', heading: 'Privacy Policy', html: curalinkPrivacy }],
    homeLinks: [{ label: 'App Store', href: 'https://apps.apple.com/it/app/curalink/id6766103993', external: true }],
  },
  {
    slug: 'spese-immobili',
    name: 'Spese Immobili',
    title: 'Spese Immobili – Spese e quote di immobili in comproprietà',
    summary:
      'Spese, quote e vendita di immobili in comproprietà: chi ha pagato, chi deve cosa a chi e come dividere il ricavato.',
    lead: 'Spese, quote e vendita di immobili in comproprietà: chi ha pagato, chi deve soldi a chi e come dividere il prezzo di vendita tra i proprietari.',
    icon: speseIcon,
    color: '#3aa384',
    platforms: ['iOS', 'iPadOS', 'Web', 'Android in arrivo'],
    features: [
      {
        title: 'Funziona anche senza account',
        text: 'Senza accedere, i dati restano esclusivamente sul tuo dispositivo.',
      },
      {
        title: 'Sincronizzazione e condivisione facoltative',
        text: 'Con l’accesso Google o Apple puoi usare più dispositivi e condividere una casa con altre persone, in modifica o sola lettura.',
      },
      {
        title: 'I tuoi dati, sotto il tuo controllo',
        text: "Puoi esportarli e, dall'app, eliminare l'account con tutti i dati nel cloud.",
      },
    ],
    stores: [
      { kind: 'ios', href: 'https://apps.apple.com/it/app/spese-immobili/id6833086268' },
      { kind: 'web', href: 'https://estate-expense-manager.web.app' },
    ],
    notes: [
      'Presto in arrivo anche per Android.',
      'Nota: i calcoli sono indicativi e non sono consulenza legale, fiscale o professionale.',
    ],
    privacy: [
      { lang: 'it', label: 'Italiano', heading: 'Privacy Policy', html: spesePrivacyIt },
      { lang: 'en', label: 'English', heading: 'Privacy Policy', html: spesePrivacyEn },
      { lang: 'fr', label: 'Français', heading: 'Politique de confidentialité', html: spesePrivacyFr },
      { lang: 'de', label: 'Deutsch', heading: 'Datenschutzerklärung', html: spesePrivacyDe },
      { lang: 'es', label: 'Español', heading: 'Política de privacidad', html: spesePrivacyEs },
      { lang: 'pt', label: 'Português', heading: 'Política de privacidade', html: spesePrivacyPt },
    ],
    homeLinks: [
      { label: 'App Store', href: 'https://apps.apple.com/it/app/spese-immobili/id6833086268', external: true },
      { label: "Apri l'app web", href: 'https://estate-expense-manager.web.app', external: true },
    ],
  },
  {
    slug: 'autogarage',
    name: 'AutoGarage',
    title: AUTOGARAGE_APK
      ? 'AutoGarage – La tua auto su iPhone, iPad e Android'
      : 'AutoGarage – La tua auto su iPhone e iPad',
    summary:
      'La tua auto sul telefono: autonomia, chiusure, gomme, posizione e comandi a distanza, con i connettori. Senza server intermedi.',
    lead: 'Un garage personale per le tue auto, con un’interfaccia che prende il colore della carrozzeria. Si collega ai servizi online attraverso i connettori che importi tu; le altre auto si aggiungono scrivendo i dati a mano.',
    features: [
      {
        title: 'A colpo d’occhio',
        text: 'Autonomia, carburante e stato di chiusura, con tasti e schede che scegli e riordini tu.',
      },
      {
        title: 'Connettori',
        text: 'File che descrivono come parlare con il servizio di un’auto. Prima di importarne uno vedi con quali domini comunicherà; c’è un’auto di prova per vedere come funziona.',
      },
      {
        title: 'Comandi a distanza',
        text: 'Chiudi e apri le portiere, avvia il motore, regola il clima, fai suonare l’auto per ritrovarla: ciò che offrono il connettore e l’auto. Aprire e avviare chiedono Face ID, impronta o codice.',
      },
      {
        title: 'Widget',
        text: 'Sulla schermata Home: stato dell’auto, comandi a distanza e dati dell’adattatore OBD, per l’auto che scegli.',
      },
      { title: 'Stato del veicolo', text: 'Pressione delle gomme, olio, spie e chilometri, se l’auto li comunica.' },
      { title: 'Dov’è parcheggiata', text: 'La posizione sulla mappa e le indicazioni per raggiungerla.' },
      {
        title: 'Diagnostica',
        text: 'Con un adattatore OBD Wi-Fi o Bluetooth LE: dati dal vivo e grafici, errori della centralina motore e filtro antiparticolato.',
      },
      {
        title: 'In 3D',
        text: 'Per alcuni modelli si può scaricare l’auto in 3D: ruota, mostra le pressioni, apre le portiere, accende fari e frecce.',
      },
      {
        title: 'Anche senza collegamento',
        text: 'Foto, chilometri, scadenze di assicurazione, bollo, revisione e tagliando.',
      },
      {
        title: 'Carburante e rifornimenti',
        text: 'I prezzi dei distributori vicini in Italia e il registro dei tuoi pieni, con spesa e consumo.',
      },
      {
        title: 'Su un altro telefono',
        text: 'Account e auto passano da un telefono all’altro con un QR, sulla rete di casa.',
      },
    ],
    notes: [
      'In arrivo su App Store per iPhone e iPad con iOS 15 o successivo; i widget richiedono iOS 17. L’app è in italiano.',
      'Per leggere e comandare un’auto serve un connettore, scelto e importato da chi usa l’app. I connettori scritti da altri non sono controllati dallo sviluppatore.',
      'App indipendente, non affiliata né approvata da costruttori di automobili; i marchi appartengono ai rispettivi proprietari.',
      ...(AUTOGARAGE_APK
        ? [
            'Per Android è disponibile la versione 4.0 come file APK (non è sul Play Store), per telefoni a 64 bit: consenti l’installazione da questa fonte quando Android lo chiede. Come su iPhone, si collega ai servizi online con i connettori.',
          ]
        : []),
      'Mappe © OpenStreetMap. Modelli 3D: Ddiaz Design (sketchfab.com/ddiaz-design), CC BY-NC-SA 4.0; Nieve5677 (sketchfab.com), CC BY 4.0; Zifir3D (BlendKit). I modelli sono stati modificati.',
    ],
    icon: autogarageIcon,
    color: '#6b7a93',
    platforms: AUTOGARAGE_APK ? ['iOS', 'iPadOS', 'Android'] : ['iOS', 'iPadOS'],
    soon: !AUTOGARAGE_APK,
    // Il link allo store va aggiunto qui ({ kind: 'ios', href }) quando l'app è approvata.
    stores: AUTOGARAGE_APK ? [{ kind: 'apk', href: `${base}autogarage/AutoGarage-4.apk` }] : [],
    privacy: [
      { lang: 'it', label: 'Italiano', heading: 'Informativa sulla privacy', html: autogaragePrivacyIt },
      { lang: 'en', label: 'English', heading: 'Privacy Policy', html: autogaragePrivacyEn },
    ],
    homeLinks: [
      ...(AUTOGARAGE_APK ? [{ label: 'APK Android', href: `${base}autogarage/AutoGarage-4.apk`, external: true }] : []),
      { label: 'Connettori', href: `${base}autogarage/connettori/index.html`, external: true },
      { label: 'Creare un connettore', href: `${base}autogarage/connettori/guida.html`, external: true },
    ],
  },
  {
    slug: 'eldercare',
    name: 'ElderCare',
    title: 'ElderCare: Documenti e Spese',
    summary:
      'Documenti, spese, scadenze, farmaci e cure di una persona anziana, in ordine per i familiari che se ne occupano.',
    lead: 'Tieni in ordine documenti, spese, scadenze, farmaci e cure di un familiare anziano, su iPhone, iPad e Mac.',
    icon: eldercareIcon,
    color: '#d6324f',
    platforms: ['iOS', 'iPadOS', 'macOS'],
    version: '1.0',
    features: [
      {
        title: 'Documenti in ordine',
        text: 'Scansiona, fotografa o importa: il testo è letto sul dispositivo e propone importo, data e fornitore. Carta d’identità e tessera sanitaria restano a portata di mano.',
      },
      {
        title: 'Farmaci e cure',
        text: 'Orari, dosi prese, scorte con la stima di quando finiscono, cure di ogni giorno e misurazioni con il grafico.',
      },
      {
        title: 'Spese e scadenze',
        text: 'Totali di mese e anno, importazione dell’estratto conto in CSV, rendiconto in PDF, spese sanitarie per il 730, calendario e promemoria.',
      },
      { title: 'Messaggio al medico', text: 'La richiesta di ricetta è già scritta: la rileggi e la invii.' },
      {
        title: 'Anagrafica dal documento',
        text: 'Nome, data di nascita e codice fiscale letti da carta d’identità o tessera sanitaria, sul dispositivo.',
      },
      {
        title: 'Senza server di terzi',
        text: 'I dati stanno sul dispositivo e nel tuo iCloud. Niente account, pubblicità o tracciamento.',
      },
    ],
    stores: [
      { kind: 'ios', href: 'https://apps.apple.com/it/app/eldercare-documenti-e-spese/id6844605328' },
      { kind: 'mac', href: 'https://apps.apple.com/it/app/eldercare-documenti-e-spese/id6844605328' },
    ],
    notes: [
      'Richiede iOS 26, iPadOS 26 o macOS 26.',
      'Gratis. ElderCare Pro è un acquisto unico, condivisibile «In famiglia»: Apple Intelligence per leggere e spiegare i documenti, domande sui propri dati, report e condivisione con i familiari. Prezzo di lancio 5,99 € fino al 28 febbraio 2027, poi 9,99 €.',
      'Le funzioni con Apple Intelligence richiedono un dispositivo compatibile. ElderCare non fornisce consigli medici, fiscali o legali.',
    ],
    privacy: [
      { lang: 'it', label: 'Italiano', heading: 'Informativa sulla privacy', html: eldercarePrivacyIt },
      { lang: 'en', label: 'English', heading: 'Privacy Policy', html: eldercarePrivacyEn },
    ],
    homeLinks: [
      {
        label: 'App Store',
        href: 'https://apps.apple.com/it/app/eldercare-documenti-e-spese/id6844605328',
        external: true,
      },
    ],
  },
  {
    slug: 'photonium',
    name: 'Photonium',
    title: 'Photonium – Astrofotografia e stacking per iPhone e iPad',
    summary: 'Stelle, Via Lattea, Luna e macro: scatta in sequenza, somma e sviluppa sul telefono.',
    lead: 'Una camera oscura per il cielo notturno e per la macro: scatta una serie di foto, le allinea, le somma e ti lascia sviluppare il risultato, tutto sul telefono.',
    icon: photoniumIcon,
    color: '#8a857a',
    platforms: ['iOS', 'iPadOS'],
    soon: true,
    // Il link allo store va aggiunto qui ({ kind: 'ios', href }) quando l'app è approvata.
    features: [
      {
        title: 'Scatto in sequenza',
        text: 'Posa, ISO, fuoco e bianco manuali o automatici, in RAW e, sui modelli che lo offrono, ProRAW.',
      },
      {
        title: 'Somma degli scatti',
        text: 'Allineamento automatico, scelta in base alla qualità, sigma clipping e calibrazione con dark, flat e bias.',
      },
      { title: 'Macro', text: 'Focus stacking: più piani di fuoco in un’unica immagine nitida.' },
      {
        title: 'Sviluppo',
        text: 'Gradienti e inquinamento luminoso, colore delle stelle, rumore e nitidezza; esporta in TIFF, FITS, JPEG, PNG e HEIF.',
      },
      { title: 'Cielo', text: 'Fase della Luna, crepuscoli, pianeti e mappa del cielo, anche senza rete.' },
      {
        title: 'Visione notturna',
        text: 'Tutta l’interfaccia in rosso, per non abbagliare gli occhi abituati al buio.',
      },
    ],
    stores: [],
    notes: [
      'In arrivo su App Store per iPhone e iPad con iOS 18 o successivo. L’app è in italiano.',
      'La posa massima di un singolo scatto è quella che iOS concede alle app: il tempo lungo si ottiene sommando più scatti, con il telefono su un appoggio stabile.',
    ],
    privacy: [
      { lang: 'it', label: 'Italiano', heading: 'Informativa sulla privacy', html: photoniumPrivacyIt },
      { lang: 'en', label: 'English', heading: 'Privacy Policy', html: photoniumPrivacyEn },
    ],
    homeLinks: [],
  },
  {
    slug: 'loom',
    name: 'Loom',
    title: 'Loom – Client Git per macOS e Windows',
    summary:
      'Un client Git per tenere in ordine molti repository: workspace, cartelle, modifiche, cronologia e merge con anteprima.',
    lead: 'Organizza i repository in workspace e cartelle, fai commit anche per singolo blocco, sfoglia la cronologia e prova un merge prima di eseguirlo. È ancora in beta: può avere errori.',
    icon: loomIcon,
    color: '#0a5a80',
    platforms: ['macOS', 'Windows'],
    version: '1.0.1 beta',
    disclaimer: {
      title: "Versione beta: la usi a tuo rischio",
      text: "Loom è ancora in sviluppo, può contenere errori ed è fornita «così com’è», senza garanzie. Lavora sui tuoi repository e alcune operazioni, come scartare modifiche o eliminare file e branch, non si possono annullare: tieni una copia di ciò che ti serve. Nei limiti consentiti dalla legge, l’autore non risponde di perdite di dati o di altri danni derivanti dall’uso dell’app.",
    },
    features: [
      {
        title: 'Repository in ordine',
        text: 'Workspace, cartelle annidate, preferiti, tag e cartelle intelligenti. L’organizzazione è solo nell’app: i file sul disco non vengono spostati né cancellati.',
      },
      {
        title: 'Modifiche e commit',
        text: 'Stage di file o di singoli blocchi, commit e amend, differenze in linea o affiancate.',
      },
      {
        title: 'Cronologia e branch',
        text: 'Grafo dei commit, branch, tag, stash, worktree e remoti, con menu contestuali.',
      },
      {
        title: 'Merge con anteprima',
        text: 'La simulazione avviene in una copia isolata e segnala i conflitti prima di toccare il repository. Nessun push automatico.',
      },
      { title: 'Identità per progetto', text: 'Nome ed email diversi per workspace, cartella o repository.' },
    ],
    stores: [
      { kind: 'dmg', href: LOOM_DMG },
      { kind: 'win', href: LOOM_WIN },
      { kind: 'winArm', href: LOOM_WIN_ARM },
    ],
    notes: [
      'Richiede macOS 12 o successivo (Apple silicon o Intel) e Git installato, per esempio con gli strumenti da riga di comando di Xcode. L’app è in italiano e inglese.',
      'Windows: serve Windows 10 o 11 con Git for Windows installato. L’installer non è firmato: se SmartScreen lo blocca, scegli «Ulteriori informazioni» e poi «Esegui comunque».',
      'La versione macOS è firmata e notarizzata da Apple.',
      'L’app controlla su lorenzoconcas.it se c’è una nuova versione; si può disattivare nelle impostazioni.',
    ],
    privacy: [],
    homeLinks: [
      { label: 'DMG macOS', href: LOOM_DMG, external: true },
      { label: 'Setup Windows', href: LOOM_WIN, external: true },
    ],
  },
]

export const bySlug = (slug: string) => apps.find((a) => a.slug === slug)!
/** Link alla privacy policy; se l'informativa esiste nella lingua del sito, apre quella. */
export const privacyPath = (a: AppInfo, lang = 'it') =>
  `/${a.slug}#${a.privacy.length > 1 ? `privacy-${a.privacy.some((p) => p.lang === lang) ? lang : 'it'}` : 'privacy'}`
