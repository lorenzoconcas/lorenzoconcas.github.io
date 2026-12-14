import travelbuddyIcon from '../assets/apps/travelbuddy.png'
import minitvIcon from '../assets/apps/minitv.png'
import racemapIcon from '../assets/apps/racemap.png'
import curalinkIcon from '../assets/apps/curalink.png'
import speseIcon from '../assets/apps/spese-immobili.png'
import eldercareIcon from '../assets/apps/eldercare.png'
import autogarageIcon from '../assets/apps/autogarage.png'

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

export type StoreKind = 'ios' | 'mac' | 'apk' | 'web' | 'testflight'

export interface Store { kind: StoreKind; href: string }
export interface PrivacyDoc { lang: string; label: string; heading: string; html: string }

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
      { title: 'Viaggi con giorni e tappe', text: 'Programma, luoghi, spese, checklist, calendario e promemoria per ogni viaggio.' },
      { title: 'Biglietti e documenti', text: 'PDF, foto, scansioni e pass di Wallet: il testo è letto sul dispositivo e si cerca dentro i documenti.' },
      { title: 'Durante il viaggio', text: 'Cosa succede adesso e cosa viene dopo, meteo, widget e conto alla rovescia della partenza.' },
      { title: 'Mappa dei paesi visitati', text: 'Una mappa del mondo da grattare, con ricordi, riepilogo e statistiche.' },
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
    homeLinks: [{ label: 'App Store', href: 'https://apps.apple.com/it/app/travelbuddy-mappa-e-documenti/id6836971113', external: true }],
  },
  {
    slug: 'minitv',
    name: 'MiniTV',
    title: 'MiniTV – Player per radio e video in streaming per iOS, macOS, tvOS e Android',
    summary: "Player leggero per radio e video in streaming. Aggiungi le tue playlist e organizza i canali in una griglia pulita e veloce.",
    lead: "Aggiungi le tue playlist M3U/M3U8 o JSON, organizza i canali a modo tuo e guarda in modo fluido con un'interfaccia pulita e veloce.",
    icon: minitvIcon,
    color: '#ef4d44',
    platforms: ['iOS', 'iPadOS', 'macOS', 'tvOS', 'Android'],
    version: '3.2',
    features: [
      { title: 'Import facile', text: 'Supporto a URL remoti e file locali. Riconosce M3U/M3U8 e il formato JSON.' },
      { title: 'Riproduzione stabile', text: 'Player di sistema con VLC come alternativa automatica su iPhone, iPad e Mac; su Android ExoPlayer con HLS e DASH, Picture-in-Picture e Google Cast.' },
      { title: 'I canali a modo tuo', text: 'Schede con logo e colori, ordine alfabetico, manuale o per gruppo; puoi personalizzare o nascondere ogni canale.' },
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
    summary: 'Calendario, circuiti, classifiche e Live Activity per seguire ogni weekend di gara. Anche su Apple Watch.',
    lead: 'Il tuo weekend di gara sempre a portata di mano: conto alla rovescia, Live Activity, widget, promemoria per ogni sessione, schede dei circuiti e classifiche aggiornate dopo ogni gara.',
    icon: racemapIcon,
    color: '#e5484d',
    platforms: ['iOS', 'iPadOS', 'Apple Watch'],
    version: '1.0.0',
    features: [
      { title: 'La prossima gara a colpo d’occhio', text: 'Conto alla rovescia alla prossima sessione e programma completo del weekend nel tuo fuso orario.' },
      { title: 'Live Activity e Dynamic Island', text: 'Segui una sessione dalla Lock Screen o dalla Dynamic Island, con conto alla rovescia e avanzamento (iPhone).' },
      { title: 'Widget', text: 'Prossima sessione, classifica piloti, classifica costruttori e mappa della gara, anche sulla Lock Screen.' },
      { title: 'Promemoria e Calendario', text: 'Un avviso 15 minuti prima di ogni sessione e l’aggiunta del weekend al Calendario con un tocco.' },
      { title: 'Schede dei circuiti', text: 'Tracciato animato, curve, giri, record sul giro e vista satellitare 3D. I tracciati funzionano anche offline.' },
      { title: 'Classifiche e statistiche', text: 'Piloti e costruttori con i colori delle squadre, grafici dei punti per ogni pilota e team, e i tuoi preferiti.' },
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
    summary: 'Prepara in pochi secondi le richieste di farmaci e terapie da inviare al tuo medico. I dati restano sul dispositivo.',
    lead: 'CuraLink aiuta a preparare messaggi da inviare al proprio medico riguardo farmaci e terapie, mantenendo tutti i dati esclusivamente sul dispositivo.',
    icon: curalinkIcon,
    color: '#3b9cf0',
    platforms: ['iOS', 'iPadOS'],
    version: '1.0.0',
    features: [
      { title: 'Messaggi pronti in pochi secondi', text: 'Organizza i farmaci e prepara facilmente richieste da inviare al medico.' },
      { title: 'Privacy totale', text: 'Tutti i dati rimangono salvati esclusivamente sul dispositivo.' },
      { title: 'Invio tramite le tue app preferite', text: 'CuraLink prepara il messaggio e lo invia tramite email o app di messaggistica già presenti sul dispositivo.' },
    ],
    stores: [{ kind: 'ios', href: 'https://apps.apple.com/it/app/curalink/id6766103993' }],
    notes: ["Nota: CuraLink non fornisce consigli medici, diagnosi o prescrizioni. L'app aiuta esclusivamente a preparare messaggi destinati al proprio medico."],
    privacy: [{ lang: 'it', label: 'Italiano', heading: 'Privacy Policy', html: curalinkPrivacy }],
    homeLinks: [{ label: 'App Store', href: 'https://apps.apple.com/it/app/curalink/id6766103993', external: true }],
  },
  {
    slug: 'spese-immobili',
    name: 'Spese Immobili',
    title: 'Spese Immobili – Spese e quote di immobili in comproprietà',
    summary: 'Spese, quote e vendita di immobili in comproprietà: chi ha pagato, chi deve cosa a chi e come dividere il ricavato.',
    lead: 'Spese, quote e vendita di immobili in comproprietà: chi ha pagato, chi deve soldi a chi e come dividere il prezzo di vendita tra i proprietari.',
    icon: speseIcon,
    color: '#3aa384',
    platforms: ['iOS', 'iPadOS', 'Web', 'Android in arrivo'],
    features: [
      { title: 'Funziona anche senza account', text: 'Senza accedere, i dati restano esclusivamente sul tuo dispositivo.' },
      { title: 'Sincronizzazione e condivisione facoltative', text: 'Con l’accesso Google o Apple puoi usare più dispositivi e condividere una casa con altre persone, in modifica o sola lettura.' },
      { title: 'I tuoi dati, sotto il tuo controllo', text: "Puoi esportarli e, dall'app, eliminare l'account con tutti i dati nel cloud." },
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
    title: 'AutoGarage – Stato e comandi della tua auto, per Android',
    summary: 'La tua auto sul telefono: autonomia, chiusure, gomme, posizione e comandi a distanza. Senza server intermedi.',
    lead: 'Un’app personale e non ufficiale per seguire e comandare la propria auto (Ford, Fiat, Jeep, Alfa Romeo e le altre Stellantis) con il proprio account, con un’interfaccia che prende il colore della carrozzeria. Le auto non collegate si aggiungono scrivendo i dati a mano.',
    icon: autogarageIcon,
    color: '#6b7a93',
    platforms: ['Android'],
    version: '3.4.0',
    features: [
      { title: 'A colpo d’occhio', text: 'Autonomia, carburante e stato di chiusura, con tasti e schede che scegli e riordini tu.' },
      { title: 'Widget', text: 'Sulla schermata Home: stato dell’auto, comandi a distanza e dati dell’adattatore OBD, per l’auto che scegli.' },
      { title: 'Comandi a distanza', text: 'Chiudi e apri le portiere, avvia il motore, regola il clima, fai suonare l’auto per ritrovarla.' },
      { title: 'Connettori', text: 'Dalla prossima versione si possono importare connettori: file che descrivono come parlare con il servizio di un’auto. Ci sono un’auto di prova e un esempio con un’API ufficiale.' },
      { title: 'Stato del veicolo', text: 'Pressione delle gomme, olio, temperature, spie e chilometri, se l’auto li comunica.' },
      { title: 'Dov’è parcheggiata', text: 'La posizione sulla mappa e le indicazioni per raggiungerla.' },
      { title: 'Il suo colore', text: 'Il tema segue la carrozzeria, chiaro o scuro. Puoi aggiungere più auto e più account.' },
      { title: 'In 3D', text: 'Per alcuni modelli si può scaricare l’auto in 3D: ruota, mostra pressioni, apre le portiere, accende fari e frecce.' },
      { title: 'Diagnostica', text: 'Con un adattatore OBD Wi-Fi o Bluetooth LE: dati dal vivo in Home e nei grafici, errori della centralina motore e filtro antiparticolato.' },
      { title: 'Anche senza collegamento', text: 'Foto, chilometri, scadenze di assicurazione, bollo, revisione e tagliando, e rifornimenti.' },
      { title: 'Su un altro telefono', text: 'Account e auto passano da un telefono all’altro con un QR, sulla rete di casa.' },
      { title: 'Carburante e rifornimenti', text: 'I prezzi dei distributori vicini in Italia e il registro dei tuoi pieni, con spesa e consumo.' },
    ],
    stores: [{ kind: 'apk', href: `${base}autogarage/AutoGarage.apk` }],
    notes: [
      'App indipendente, non affiliata né approvata da Ford, Stellantis o altri costruttori; i marchi appartengono ai rispettivi proprietari.',
      'Usa servizi dei costruttori non documentati: può smettere di funzionare in qualsiasi momento e l’uso è a tuo rischio, anche per il tuo account. Per stato e comandi serve un’auto collegata a un account FordPass o Uconnect; le funzioni dipendono dal modello.',
      'Si installa dal file APK (non è sul Play Store), su telefoni Android a 64 bit: consenti l’installazione da questa fonte quando Android lo chiede. L’app segnala le nuove versioni.',
      'La comunicazione con Ford deriva dal progetto ha-fordpass di marq24 (licenza Apache 2.0), quella con Uconnect da py-uconnect (licenza MIT). Mappe © OpenStreetMap.',
      'Modelli 3D: Ford di Ddiaz Design (sketchfab.com/ddiaz-design), CC BY-NC-SA 4.0; Peugeot 208 di Nieve5677 (sketchfab.com), CC BY 4.0; Jeep Avenger di Zifir3D (BlendKit). I modelli sono stati modificati.',
    ],
    privacy: [
      { lang: 'it', label: 'Italiano', heading: 'Informativa sulla privacy', html: autogaragePrivacyIt },
      { lang: 'en', label: 'English', heading: 'Privacy Policy', html: autogaragePrivacyEn },
    ],
    homeLinks: [
      { label: 'APK Android', href: `${base}autogarage/AutoGarage.apk`, external: true },
      { label: 'Connettori', href: `${base}autogarage/connettori/index.html`, external: true },
    ],
  },
  {
    slug: 'eldercare',
    name: 'ElderCare',
    title: "ElderCare: Documenti e Spese",
    summary: "Documenti, spese, scadenze, farmaci e cure di una persona anziana, in ordine per i familiari che se ne occupano.",
    lead: "Tieni in ordine documenti, spese, scadenze, farmaci e cure di un familiare anziano, su iPhone, iPad e Mac.",
    icon: eldercareIcon,
    color: '#d6324f',
    platforms: ['iOS', 'iPadOS', 'macOS'],
    soon: true,
    features: [
      { title: "Documenti in ordine", text: "Scansiona, fotografa o importa: il testo è letto sul dispositivo e propone importo, data e fornitore. Carta d’identità e tessera sanitaria restano a portata di mano." },
      { title: "Farmaci e cure", text: "Orari, dosi prese, scorte con la stima di quando finiscono, cure di ogni giorno e misurazioni con il grafico." },
      { title: "Spese e scadenze", text: "Totali di mese e anno, importazione dell’estratto conto in CSV, rendiconto in PDF, spese sanitarie per il 730, calendario e promemoria." },
      { title: "Messaggio al medico", text: "La richiesta di ricetta è già scritta: la rileggi e la invii." },
      { title: "Anagrafica dal documento", text: "Nome, data di nascita e codice fiscale letti da carta d’identità o tessera sanitaria, sul dispositivo." },
      { title: "Senza server di terzi", text: "I dati stanno sul dispositivo e nel tuo iCloud. Niente account, pubblicità o tracciamento." },
    ],
    stores: [],
    notes: [
      "In arrivo su App Store per iPhone, iPad e Mac, con iOS 26, iPadOS 26 o macOS 26.",
      "Gratis. ElderCare Pro è un acquisto unico, condivisibile «In famiglia»: Apple Intelligence per leggere e spiegare i documenti, domande sui propri dati, report e condivisione con i familiari. Prezzo di lancio 5,99 € fino al 28 febbraio 2027, poi 9,99 €.",
      "Le funzioni con Apple Intelligence richiedono un dispositivo compatibile. ElderCare non fornisce consigli medici, fiscali o legali.",
    ],
    privacy: [
      { lang: 'it', label: 'Italiano', heading: 'Informativa sulla privacy', html: eldercarePrivacyIt },
      { lang: 'en', label: 'English', heading: 'Privacy Policy', html: eldercarePrivacyEn },
    ],
    homeLinks: [],
  },
]

export const bySlug = (slug: string) => apps.find((a) => a.slug === slug)!
/** Link alla privacy policy; se l'informativa esiste nella lingua del sito, apre quella. */
export const privacyPath = (a: AppInfo, lang = 'it') =>
  `/${a.slug}#${a.privacy.length > 1 ? `privacy-${a.privacy.some((p) => p.lang === lang) ? lang : 'it'}` : 'privacy'}`
