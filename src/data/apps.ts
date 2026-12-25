import travelbuddyIcon from '../assets/apps/travelbuddy.png'
import minitvIcon from '../assets/apps/minitv.png'
import racemapIcon from '../assets/apps/racemap.png'
import curalinkIcon from '../assets/apps/curalink.png'
import speseIcon from '../assets/apps/spese-immobili.png'
import eldercareIcon from '../assets/apps/eldercare.png'
import autogarageIcon from '../assets/apps/autogarage.png'
import photoniumIcon from '../assets/apps/photonium.png'
import loomIcon from '../assets/apps/loom.png'
import stratosIcon from '../assets/apps/stratos.png'
import { AUTOGARAGE_APK } from './flags'

import eldercarePrivacyIt from '../content/privacy/eldercare.it.html?raw'
import eldercarePrivacyEn from '../content/privacy/eldercare.en.html?raw'
import eldercarePrivacyFr from '../content/privacy/eldercare.fr.html?raw'
import eldercarePrivacyDe from '../content/privacy/eldercare.de.html?raw'
import eldercarePrivacyEs from '../content/privacy/eldercare.es.html?raw'
import eldercarePrivacyPt from '../content/privacy/eldercare.pt.html?raw'
import autogaragePrivacyIt from '../content/privacy/autogarage.it.html?raw'
import autogaragePrivacyEn from '../content/privacy/autogarage.en.html?raw'
import autogaragePrivacyFr from '../content/privacy/autogarage.fr.html?raw'
import autogaragePrivacyDe from '../content/privacy/autogarage.de.html?raw'
import autogaragePrivacyEs from '../content/privacy/autogarage.es.html?raw'
import autogaragePrivacyPt from '../content/privacy/autogarage.pt.html?raw'
import travelbuddyPrivacyIt from '../content/privacy/travelbuddy.it.html?raw'
import travelbuddyPrivacyEn from '../content/privacy/travelbuddy.en.html?raw'
import travelbuddyPrivacyFr from '../content/privacy/travelbuddy.fr.html?raw'
import travelbuddyPrivacyDe from '../content/privacy/travelbuddy.de.html?raw'
import travelbuddyPrivacyEs from '../content/privacy/travelbuddy.es.html?raw'
import travelbuddyPrivacyPt from '../content/privacy/travelbuddy.pt.html?raw'
import minitvPrivacyIt from '../content/privacy/minitv.it.html?raw'
import minitvPrivacyEn from '../content/privacy/minitv.en.html?raw'
import minitvPrivacyFr from '../content/privacy/minitv.fr.html?raw'
import minitvPrivacyEs from '../content/privacy/minitv.es.html?raw'
import minitvPrivacyPt from '../content/privacy/minitv.pt.html?raw'
import racemapPrivacy from '../content/privacy/racemap.html?raw'
import racemapPrivacyEn from '../content/privacy/racemap.en.html?raw'
import racemapPrivacyFr from '../content/privacy/racemap.fr.html?raw'
import racemapPrivacyDe from '../content/privacy/racemap.de.html?raw'
import racemapPrivacyEs from '../content/privacy/racemap.es.html?raw'
import racemapPrivacyPt from '../content/privacy/racemap.pt.html?raw'
import curalinkPrivacy from '../content/privacy/curalink.html?raw'
import curalinkPrivacyEn from '../content/privacy/curalink.en.html?raw'
import curalinkPrivacyFr from '../content/privacy/curalink.fr.html?raw'
import curalinkPrivacyDe from '../content/privacy/curalink.de.html?raw'
import curalinkPrivacyEs from '../content/privacy/curalink.es.html?raw'
import curalinkPrivacyPt from '../content/privacy/curalink.pt.html?raw'
import photoniumPrivacyIt from '../content/privacy/photonium.it.html?raw'
import photoniumPrivacyEn from '../content/privacy/photonium.en.html?raw'
import photoniumPrivacyFr from '../content/privacy/photonium.fr.html?raw'
import photoniumPrivacyDe from '../content/privacy/photonium.de.html?raw'
import photoniumPrivacyEs from '../content/privacy/photonium.es.html?raw'
import photoniumPrivacyPt from '../content/privacy/photonium.pt.html?raw'
import spesePrivacyIt from '../content/privacy/spese-immobili.it.html?raw'
import spesePrivacyEn from '../content/privacy/spese-immobili.en.html?raw'
import spesePrivacyFr from '../content/privacy/spese-immobili.fr.html?raw'
import spesePrivacyDe from '../content/privacy/spese-immobili.de.html?raw'
import spesePrivacyEs from '../content/privacy/spese-immobili.es.html?raw'
import spesePrivacyPt from '../content/privacy/spese-immobili.pt.html?raw'
import loomPrivacyIt from '../content/privacy/loom.it.html?raw'
import loomPrivacyEn from '../content/privacy/loom.en.html?raw'
import stratosPrivacyIt from '../content/privacy/stratos.it.html?raw'
import stratosPrivacyEn from '../content/privacy/stratos.en.html?raw'
import stratosPrivacyFr from '../content/privacy/stratos.fr.html?raw'
import stratosPrivacyDe from '../content/privacy/stratos.de.html?raw'
import stratosPrivacyEs from '../content/privacy/stratos.es.html?raw'
import stratosPrivacyPt from '../content/privacy/stratos.pt.html?raw'

export const CONTACT_EMAIL = 'contact@lorenzoconcas.it'
// Assistenza delle app: la stessa degli store e delle informative.
export const SUPPORT_EMAIL = 'appstore@lorenzoconcas.it'
const base = import.meta.env.BASE_URL
// I pacchetti sono allegati alle GitHub Releases del repository «releases».
const STRATOS_DMG = 'https://github.com/lorenzoconcas/releases/releases/download/stratos-v1.0.0/Stratos-1.0.0.dmg'
const LOOM_IOS = 'https://apps.apple.com/it/app/loom-git-client/id6848161656'
const LOOM_DMG = 'https://github.com/lorenzoconcas/releases/releases/download/loom-v1.0.2/Loom-1.0.2.dmg'
const LOOM_WIN =
  'https://github.com/lorenzoconcas/releases/releases/download/loom-v1.0.2/Loom-1.0.2-windows-x64-setup.exe'
const LOOM_WIN_ARM =
  'https://github.com/lorenzoconcas/releases/releases/download/loom-v1.0.2/Loom-1.0.2-windows-arm64-setup.exe'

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
      { lang: 'fr', label: 'Français', heading: 'Politique de confidentialité', html: travelbuddyPrivacyFr },
      { lang: 'de', label: 'Deutsch', heading: 'Datenschutzerklärung', html: travelbuddyPrivacyDe },
      { lang: 'es', label: 'Español', heading: 'Política de privacidad', html: travelbuddyPrivacyEs },
      { lang: 'pt', label: 'Português', heading: 'Política de privacidade', html: travelbuddyPrivacyPt },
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
    privacy: [
      { lang: 'it', label: 'Italiano', heading: 'Informativa sulla privacy', html: racemapPrivacy },
      { lang: 'en', label: 'English', heading: 'Privacy Policy', html: racemapPrivacyEn },
      { lang: 'fr', label: 'Français', heading: 'Politique de confidentialité', html: racemapPrivacyFr },
      { lang: 'de', label: 'Deutsch', heading: 'Datenschutzerklärung', html: racemapPrivacyDe },
      { lang: 'es', label: 'Español', heading: 'Política de privacidad', html: racemapPrivacyEs },
      { lang: 'pt', label: 'Português', heading: 'Política de privacidade', html: racemapPrivacyPt },
    ],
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
      { title: 'Dati sul dispositivo', text: 'Tutti i dati vengono conservati esclusivamente sul dispositivo.' },
      {
        title: 'Invio tramite le tue app preferite',
        text: 'CuraLink prepara il messaggio e lo invia tramite email o app di messaggistica già presenti sul dispositivo.',
      },
    ],
    stores: [{ kind: 'ios', href: 'https://apps.apple.com/it/app/curalink/id6766103993' }],
    notes: [
      "Nota: CuraLink non fornisce consigli medici, diagnosi o prescrizioni. L'app aiuta esclusivamente a preparare messaggi destinati al proprio medico.",
    ],
    privacy: [
      { lang: 'it', label: 'Italiano', heading: 'Informativa sulla privacy', html: curalinkPrivacy },
      { lang: 'en', label: 'English', heading: 'Privacy Policy', html: curalinkPrivacyEn },
      { lang: 'fr', label: 'Français', heading: 'Politique de confidentialité', html: curalinkPrivacyFr },
      { lang: 'de', label: 'Deutsch', heading: 'Datenschutzerklärung', html: curalinkPrivacyDe },
      { lang: 'es', label: 'Español', heading: 'Política de privacidad', html: curalinkPrivacyEs },
      { lang: 'pt', label: 'Português', heading: 'Política de privacidade', html: curalinkPrivacyPt },
    ],
    homeLinks: [{ label: 'App Store', href: 'https://apps.apple.com/it/app/curalink/id6766103993', external: true }],
  },
  {
    slug: 'spese-immobili',
    name: 'Spese Immobili',
    title: 'Spese Immobili – Spese e quote di immobili in comproprietà',
    summary:
      'Spese, quote e vendita di immobili in comproprietà: chi ha pagato, chi deve cosa a chi e come dividere il ricavato.',
    lead: 'Spese, quote e vendita di immobili in comproprietà: chi ha pagato, quanto spetta a ciascuno e come dividere il prezzo di vendita tra i proprietari.',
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
        title: 'Esportazione ed eliminazione dei dati',
        text: "Puoi esportare i dati e, dall'app, eliminare l'account con tutti i dati nel cloud.",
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
      { lang: 'it', label: 'Italiano', heading: 'Informativa sulla privacy', html: spesePrivacyIt },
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
      'La tua auto sul telefono: autonomia, chiusure, pneumatici, posizione e comandi a distanza, con i connettori. Nessun server gestito dallo sviluppatore.',
    lead: 'Un garage personale per le tue auto, con un’interfaccia che prende il colore della carrozzeria. Si collega ai servizi online tramite i connettori che importi; gli altri veicoli si aggiungono inserendo i dati manualmente.',
    features: [
      {
        title: 'A colpo d’occhio',
        text: 'Autonomia, carburante e stato di chiusura, con pulsanti e schede che puoi personalizzare e riordinare.',
      },
      {
        title: 'Connettori',
        text: 'File che descrivono la connessione ai servizi del veicolo. Prima di importarne uno vedi con quali domini comunicherà. Esplora le funzionalità con un veicolo dimostrativo.',
      },
      {
        title: 'Comandi a distanza',
        text: 'Chiudi e apri le portiere, avvia il motore, regola il clima e fai suonare il veicolo per ritrovarlo, in base alle funzioni offerte dal connettore e dal veicolo. Apertura e avvio richiedono Face ID, impronta o codice.',
      },
      {
        title: 'Widget',
        text: 'Sulla schermata Home: stato dell’auto, comandi a distanza e dati dell’adattatore OBD, per l’auto che scegli.',
      },
      {
        title: 'Stato del veicolo',
        text: 'Pressione degli pneumatici, olio, spie e chilometri, se il veicolo li comunica.',
      },
      { title: 'Posizione del veicolo', text: 'La posizione sulla mappa e le indicazioni per raggiungerla.' },
      {
        title: 'Diagnostica',
        text: 'Con un adattatore OBD Wi-Fi o Bluetooth LE: dati dal vivo e grafici, errori della centralina motore e filtro antiparticolato.',
      },
      {
        title: 'Visualizzazione 3D',
        text: 'Per alcuni modelli puoi scaricare il veicolo in 3D: ruota, mostra le pressioni, apre le portiere e accende fari e frecce.',
      },
      {
        title: 'Gestione manuale',
        text: 'Foto, chilometri, scadenze di assicurazione, bollo, revisione e tagliando.',
      },
      {
        title: 'Carburante e rifornimenti',
        text: 'I prezzi dei distributori vicini in Italia e il registro dei rifornimenti, con spesa e consumo.',
      },
      {
        title: 'Trasferimento tra dispositivi',
        text: 'Trasferisci account e veicoli tra dispositivi tramite un codice QR e una connessione di rete locale.',
      },
    ],
    notes: [
      'Su App Store per iPhone e iPad con iOS 15 o successivo; i widget richiedono iOS 17. L’app è in italiano, inglese, francese, tedesco e spagnolo.',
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
    stores: [
      { kind: 'ios', href: 'https://apps.apple.com/it/app/autogarage/id6847150248' },
      ...(AUTOGARAGE_APK ? [{ kind: 'apk' as const, href: `${base}autogarage/AutoGarage-4.apk` }] : []),
    ],
    privacy: [
      { lang: 'it', label: 'Italiano', heading: 'Informativa sulla privacy', html: autogaragePrivacyIt },
      { lang: 'en', label: 'English', heading: 'Privacy Policy', html: autogaragePrivacyEn },
      { lang: 'fr', label: 'Français', heading: 'Politique de confidentialité', html: autogaragePrivacyFr },
      { lang: 'de', label: 'Deutsch', heading: 'Datenschutzerklärung', html: autogaragePrivacyDe },
      { lang: 'es', label: 'Español', heading: 'Política de privacidad', html: autogaragePrivacyEs },
      { lang: 'pt', label: 'Português', heading: 'Política de privacidade', html: autogaragePrivacyPt },
    ],
    homeLinks: [
      { label: 'App Store', href: 'https://apps.apple.com/it/app/autogarage/id6847150248', external: true },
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
        title: 'Dati sul dispositivo e su iCloud',
        text: 'I dati vengono conservati sul dispositivo e nel tuo iCloud. L’app non richiede un account e non include pubblicità né tracciamento.',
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
      { lang: 'fr', label: 'Français', heading: 'Politique de confidentialité', html: eldercarePrivacyFr },
      { lang: 'de', label: 'Deutsch', heading: 'Datenschutzerklärung', html: eldercarePrivacyDe },
      { lang: 'es', label: 'Español', heading: 'Política de privacidad', html: eldercarePrivacyEs },
      { lang: 'pt', label: 'Português', heading: 'Política de privacidade', html: eldercarePrivacyPt },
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
        text: 'Controllo manuale o automatico di esposizione, ISO, messa a fuoco e bilanciamento del bianco, in RAW e, sui modelli che lo offrono, ProRAW.',
      },
      {
        title: 'Stacking delle immagini',
        text: 'Allineamento automatico, scelta in base alla qualità, sigma clipping e calibrazione con dark, flat e bias.',
      },
      { title: 'Macro', text: 'Focus stacking: più piani di fuoco in un’unica immagine nitida.' },
      {
        title: 'Elaborazione delle immagini',
        text: 'Gradienti e inquinamento luminoso, colore delle stelle, rumore e nitidezza; esporta in TIFF, FITS, JPEG, PNG e HEIF.',
      },
      { title: 'Mappa del cielo', text: 'Fase della Luna, crepuscoli, pianeti e mappa del cielo, anche senza rete.' },
      {
        title: 'Modalità notturna',
        text: 'Tutta l’interfaccia in rosso, per preservare l’adattamento degli occhi al buio.',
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
      { lang: 'fr', label: 'Français', heading: 'Politique de confidentialité', html: photoniumPrivacyFr },
      { lang: 'de', label: 'Deutsch', heading: 'Datenschutzerklärung', html: photoniumPrivacyDe },
      { lang: 'es', label: 'Español', heading: 'Política de privacidad', html: photoniumPrivacyEs },
      { lang: 'pt', label: 'Português', heading: 'Política de privacidade', html: photoniumPrivacyPt },
    ],
    homeLinks: [],
  },
  {
    slug: 'loom',
    name: 'Loom',
    title: 'Loom – Client Git per macOS, Windows, iPhone e iPad',
    summary:
      'Un client Git per tenere in ordine molti repository: workspace, cartelle, modifiche, cronologia e merge con anteprima.',
    lead: 'Organizza i repository in workspace e cartelle, fai commit anche per singolo blocco, sfoglia la cronologia e prova un merge prima di eseguirlo. Su iPhone e iPad è disponibile sull’App Store; le versioni per macOS e Windows sono in beta.',
    icon: loomIcon,
    color: '#0a5a80',
    platforms: ['iOS', 'iPadOS', 'macOS', 'Windows'],
    version: '1.0.2 beta',
    disclaimer: {
      title: 'Versione beta per macOS e Windows',
      text: 'Le versioni per macOS e Windows sono ancora in fase di sviluppo: alcune funzionalità potrebbero subire modifiche o presentare comportamenti imprevisti. Alcune operazioni, come scartare modifiche o eliminare file e branch, non sono reversibili: prima di eseguirle si consiglia di conservare una copia di backup dei dati. L’app è fornita «così com’è», senza garanzie. Nei limiti consentiti dalla legge, l’autore non risponde di perdite di dati o di altri danni derivanti dall’uso dell’app.',
    },
    features: [
      {
        title: 'Organizzazione dei repository',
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
        text: 'La simulazione avviene in una copia isolata e segnala i conflitti prima di applicare le modifiche al repository. Nessun push automatico.',
      },
      {
        title: 'Identità per progetto',
        text: 'Configura identità Git specifiche per workspace, cartella o repository.',
      },
      {
        title: 'Su iPhone e iPad',
        text: 'Clona via HTTPS e SSH, modifica il codice con l’editor integrato, risolvi i conflitti e fai commit. I repository sono visibili nell’app File.',
      },
    ],
    stores: [
      { kind: 'ios', href: LOOM_IOS },
      { kind: 'dmg', href: LOOM_DMG },
      { kind: 'win', href: LOOM_WIN },
      { kind: 'winArm', href: LOOM_WIN_ARM },
    ],
    notes: [
      'iPhone e iPad: richiede iOS o iPadOS 15 o successivo. L’app è a pagamento sull’App Store e include il motore Git.',
      'macOS: richiede macOS 12 o successivo (Apple silicon o Intel) e Git installato, ad esempio tramite gli strumenti da riga di comando di Xcode. La versione per macOS è firmata con un certificato Developer ID e notarizzata da Apple.',
      'Windows: richiede Windows 10 o 11 e Git for Windows installato. Il programma di installazione non è firmato: se SmartScreen lo blocca, scegli «Ulteriori informazioni» e poi «Esegui comunque».',
      'Lingue: italiano e inglese.',
      'Aggiornamenti: l’app controlla su lorenzoconcas.it se è disponibile una nuova versione; il controllo si può disattivare nelle impostazioni.',
    ],
    privacy: [
      { lang: 'it', label: 'Italiano', heading: 'Informativa sulla privacy', html: loomPrivacyIt },
      { lang: 'en', label: 'English', heading: 'Privacy Policy', html: loomPrivacyEn },
    ],
    homeLinks: [
      { label: 'App Store', href: LOOM_IOS, external: true },
      { label: 'DMG macOS', href: LOOM_DMG, external: true },
      { label: 'Setup Windows', href: LOOM_WIN, external: true },
    ],
  },
  {
    slug: 'stratos',
    name: 'Stratos',
    title: 'Stratos — Archive Manager',
    summary:
      'Un gestore di archivi per Mac: apre RAR, ZIP, 7Z e molti altri formati, mostra che cosa occupa spazio ed estrae in modo controllato.',
    lead: 'Stratos apre gli archivi, ne mostra il contenuto e la composizione, li verifica ed estrae ciò che serve.',
    icon: stratosIcon,
    color: '#5b2289',
    platforms: ['macOS'],
    version: '1.0.0',
    features: [
      {
        title: 'Molti formati',
        text: 'RAR 4 e 5, ZIP, 7Z, TAR anche compresso, GZ, BZ2, XZ, ZST, ISO, CAB, LZH e immagini disco DMG. Il formato si riconosce dal contenuto.',
      },
      {
        title: 'La composizione a colpo d’occhio',
        text: 'Albero, colonne ordinabili e una striscia proporzionale al peso di cartelle e file. Se il formato lo indica, mostra anche quanto resta dopo la compressione.',
      },
      {
        title: 'Estrazione a scelta',
        text: 'Tutto l’archivio o solo la selezione, anche se protetto da password. Per i file già presenti si può sovrascrivere, saltare o rinominare.',
      },
      {
        title: 'Cautela con i file ricevuti',
        text: 'L’estrazione avviene in una cartella isolata, scarta i percorsi che porterebbero fuori dalla destinazione e conserva la quarantena di macOS.',
      },
      {
        title: 'Anteprima con la barra spaziatrice',
        text: 'Nel Finder si può scorrere il contenuto di RAR, ZIP, 7Z, TAR, ISO, CAB e LZH senza aprire l’app.',
      },
    ],
    stores: [{ kind: 'dmg', href: STRATOS_DMG }],
    notes: [
      'Si scarica da questo sito come immagine DMG, non dal Mac App Store: è firmata e notarizzata, e controlla gli aggiornamenti se lo consenti.',
      'Richiede macOS 14 o successivo, su Apple silicon o Intel. Non è ancora stata provata su un Mac Intel né su macOS 14. L’interfaccia è in italiano.',
      'Creazione, modifica e riparazione riguardano solo gli archivi RAR e richiedono il programma «rar» di RARLAB, non incluso: si scarica da rarlab.com, si importa dalle Impostazioni e ha una propria licenza. RARLAB oggi offre per macOS la versione Apple silicon.',
    ],
    privacy: [
      { lang: 'it', label: 'Italiano', heading: 'Informativa sulla privacy', html: stratosPrivacyIt },
      { lang: 'en', label: 'English', heading: 'Privacy Policy', html: stratosPrivacyEn },
      { lang: 'fr', label: 'Français', heading: 'Politique de confidentialité', html: stratosPrivacyFr },
      { lang: 'de', label: 'Deutsch', heading: 'Datenschutzerklärung', html: stratosPrivacyDe },
      { lang: 'es', label: 'Español', heading: 'Política de privacidad', html: stratosPrivacyEs },
      { lang: 'pt', label: 'Português', heading: 'Política de privacidade', html: stratosPrivacyPt },
    ],
    homeLinks: [{ label: 'DMG macOS', href: STRATOS_DMG, external: true }],
  },
]

export const bySlug = (slug: string) => apps.find((a) => a.slug === slug)!
/** Link alla privacy policy; se l'informativa esiste nella lingua del sito, apre quella. */
export const privacyPath = (a: AppInfo, lang = 'it') =>
  `/${a.slug}#${a.privacy.length > 1 ? `privacy-${a.privacy.some((p) => p.lang === lang) ? lang : 'it'}` : 'privacy'}`
