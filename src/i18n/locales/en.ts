import type { Locale } from './it'
import { AUTOGARAGE_APK } from '../../data/flags'

export const en: Locale = {
  ui: {
    'nav.theme': 'Toggle theme',
    'nav.lang': 'Language',
    'card.explore': 'Explore',
    'card.privacy': 'Privacy',
    'card.support': 'Support',
    'card.icon': '{name} icon',
    'link.appStore': 'App Store',
    'link.apk': 'Android APK',
    'link.dmg': 'Download for macOS',
    'link.win': 'Download for Windows',
    'link.testflight': 'TestFlight',
    'link.webApp': 'Open the web app',
    'platform.androidSoon': 'Android coming soon',
    'project.code': 'Code',
    'project.site': 'Website',
    'app.features': 'What it does',
    'app.notes': 'Notes and credits',
    'app.screens': '{name} screenshots',
    'app.prev': 'Previous screenshots',
    'app.next': 'Next screenshots',
    'app.soon': 'Coming soon',
    'app.back': 'All apps',
    'app.backHome': 'Home',
    'app.version': 'Version {v}',
    'app.privacyHeading': 'Privacy Policy',
    'app.privacyOnlyIt': 'This policy is only available in Italian.',
    'app.privacyLang': 'Language',
    'support.title': 'Support',
    'support.body': 'For help or questions regarding {name}, please contact us by email at: {email}.',
    'support.reply': 'We will reply to your request as soon as possible.',
    'store.ios': 'Download on the App Store',
    'store.mac': 'Download on the Mac App Store',
    'store.apk': 'Download the Android APK',
    'store.dmg': 'Download for macOS',
    'store.win': 'Download for Windows',
    'store.testflight': 'Try it on TestFlight',
    'store.web': 'Open the web app',
    'extras.m3u': 'See an example M3U playlist',
    'extras.json': 'Example JSON playlist',
    'extras.tv': 'Example playlists with TV channels',
    'extras.button': 'Example playlists',
    'playlists.title': 'MiniTV – Example playlists',
    'playlists.lead': 'Example playlists with Italian channels are available here',
    'playlists.create': 'Create your playlist',
    'playlists.view': 'View',
    'playlists.save': 'Save',
    'playlists.copy': 'Copy link',
    'playlists.openIn': 'Open in MiniTV',
    'playlists.ariaOpen': 'Open {file}',
    'playlists.ariaSave': 'Download {file}',
    'playlists.ariaCopy': 'Copy link to {file}',
    'playlists.ariaOpenIn': 'Open {file} in MiniTV',
    'playlists.errDownload': 'The file cannot be downloaded right now. Please try again later.',
    'playlists.copied': 'Link copied to the clipboard.',
    'playlists.other': 'Other',
    'playlists.regional': 'Regional',
    'notfound.title': 'Page not found – Lorenzo Concas',
    'notfound.text': 'This page does not exist.',
    'notfound.home': 'Back to home',
    'footer.rights': '© {year} · All trademarks belong to their respective owners.',
    'footer.privacyOf': '{name} Privacy',
    'footer.contacts': 'Contact',
  },
  apps: {
    loom: {
      title: 'Loom – Git client for macOS and Windows',
      summary:
        'A Git client to keep many repositories in order: workspaces, folders, changes, history and merges with a preview.',
      lead: 'Organise your repositories into workspaces and folders, commit even single hunks, browse history and try a merge before running it. It is still in beta and may have bugs.',
      disclaimer: {
        title: "Beta version: use at your own risk",
        text: "Loom is still in development, may contain bugs and is provided “as is”, without warranty. It works on your repositories, and some operations, such as discarding changes or deleting files and branches, cannot be undone: keep a copy of anything you need. To the extent permitted by law, the author is not liable for data loss or other damage arising from the use of the app.",
      },
      features: [
        {
          title: 'Repositories in order',
          text: 'Workspaces, nested folders, favourites, tags and smart folders. The organisation lives only in the app: files on disk are never moved or deleted.',
        },
        {
          title: 'Changes and commits',
          text: 'Stage files or single hunks, commit and amend, inline or side-by-side diffs.',
        },
        {
          title: 'History and branches',
          text: 'Commit graph, branches, tags, stashes, worktrees and remotes, with context menus.',
        },
        {
          title: 'Merge with preview',
          text: 'The simulation runs in an isolated copy and reports conflicts before touching your repository. No automatic push.',
        },
        { title: 'Identity per project', text: 'A different name and email per workspace, folder or repository.' },
      ],
      notes: [
        'Requires macOS 12 or later (Apple silicon or Intel) and Git installed, for example with the Xcode command line tools. The app is in Italian and English.',
        'Windows: requires Windows 10 or 11 with Git for Windows installed. The installer is not signed: if SmartScreen blocks it, choose “More info” and then “Run anyway”.',
        'The macOS version is signed and notarised by Apple.',
        'The app checks lorenzoconcas.it for new versions; you can turn this off in the settings.',
      ],
    },
    photonium: {
      title: 'Photonium – Astrophotography and stacking for iPhone and iPad',
      summary: 'Stars, Milky Way, Moon and macro: shoot a sequence, stack it and process it on your phone.',
      lead: 'A darkroom for the night sky and for macro: it takes a series of photos, aligns and stacks them and lets you process the result, all on your phone.',
      features: [
        {
          title: 'Sequence shooting',
          text: 'Manual or automatic exposure, ISO, focus and white balance, in RAW and, on models that offer it, ProRAW.',
        },
        {
          title: 'Stacking',
          text: 'Automatic alignment, selection by quality, sigma clipping and calibration with dark, flat and bias frames.',
        },
        { title: 'Macro', text: 'Focus stacking: several focus planes in one sharp image.' },
        {
          title: 'Processing',
          text: 'Gradients and light pollution, star colour, noise and sharpness; export to TIFF, FITS, JPEG, PNG and HEIF.',
        },
        { title: 'Sky', text: 'Moon phase, twilight, planets and a sky map, even offline.' },
        { title: 'Night vision', text: 'The whole interface in red, so your dark-adapted eyes are not dazzled.' },
      ],
      notes: [
        'Coming to the App Store for iPhone and iPad with iOS 18 or later. The app is in Italian.',
        'The longest single exposure is what iOS allows apps: long integration comes from stacking many shots, with the phone on a stable support.',
      ],
    },
    autogarage: {
      title: AUTOGARAGE_APK
        ? 'AutoGarage – Your car on iPhone, iPad and Android'
        : 'AutoGarage – Your car on iPhone and iPad',
      summary:
        'Your car on your phone: range, locks, tyres, position and remote commands, through connectors. No middle servers.',
      lead: 'A personal garage for your cars, with an interface that takes on the colour of the paintwork. It connects to online services through the connectors you import; other cars can be added by typing in their details.',
      features: [
        { title: 'At a glance', text: 'Range, fuel and lock status, with buttons and cards you choose and reorder.' },
        {
          title: 'Connectors',
          text: 'Files that describe how to talk to a car’s service. Before importing one you see which domains it will talk to; a demo car shows how it works.',
        },
        {
          title: 'Remote commands',
          text: 'Lock and unlock, start the engine, set the climate, make the car honk to find it: whatever the connector and the car offer. Unlocking and starting ask for Face ID, fingerprint or passcode.',
        },
        {
          title: 'Widgets',
          text: 'On the Home Screen: car status, remote commands and OBD adapter readings, for the car you choose.',
        },
        { title: 'Vehicle status', text: 'Tyre pressure, oil, warning lights and mileage, when the car reports them.' },
        { title: 'Where you parked', text: 'The position on a map and directions to get there.' },
        {
          title: 'Diagnostics',
          text: 'With a Wi-Fi or Bluetooth LE OBD adapter: live data and charts, engine control unit faults and particulate filter.',
        },
        {
          title: 'In 3D',
          text: 'Some models can be downloaded in 3D: rotate the car, see tyre pressures, open doors, switch on lights and indicators.',
        },
        {
          title: 'Without a connection too',
          text: 'Photo, mileage, and insurance, tax, inspection and service deadlines.',
        },
        {
          title: 'Fuel and refuels',
          text: 'Prices at nearby stations in Italy and a log of your fill-ups, with cost and consumption.',
        },
        {
          title: 'On another phone',
          text: 'Accounts and cars move between phones with a QR code, over your home network.',
        },
      ],
      notes: [
        'Coming to the App Store for iPhone and iPad with iOS 15 or later; widgets need iOS 17. The app is in Italian.',
        'Reading and controlling a car requires a connector, chosen and imported by the user. Connectors written by others are not reviewed by the developer.',
        'Independent app, not affiliated with or endorsed by any car manufacturer; trademarks belong to their owners.',
        ...(AUTOGARAGE_APK
          ? [
              'For Android, version 4.0 is available as an APK file (not on the Play Store), for 64-bit phones: allow installation from this source when Android asks. As on iPhone, it connects to online services through connectors.',
            ]
          : []),
        'Maps © OpenStreetMap. 3D models: Ddiaz Design (sketchfab.com/ddiaz-design), CC BY-NC-SA 4.0; Nieve5677 (sketchfab.com), CC BY 4.0; Zifir3D (BlendKit). The models have been modified.',
      ],
    },
    eldercare: {
      title: 'ElderCare: Documents and Expenses',
      summary:
        'An elderly person’s documents, expenses, deadlines, medicines and care, organised for the family members who look after them.',
      lead: 'Keep an elderly relative’s documents, expenses, deadlines, medicines and care in order, on iPhone, iPad and Mac.',
      features: [
        {
          title: 'Documents in order',
          text: 'Scan, photograph or import: text is read on the device and suggests amount, date and supplier. ID card and health card stay at hand.',
        },
        {
          title: 'Medicines and care',
          text: 'Times, doses taken, stock with an estimate of when it runs out, daily care and measurements with a chart.',
        },
        {
          title: 'Expenses and deadlines',
          text: 'Monthly and yearly totals, CSV bank statement import, PDF statements, medical expenses for the Italian tax return, calendar and reminders.',
        },
        {
          title: 'Message to the doctor',
          text: 'The prescription request is already written: read it over and send it.',
        },
        {
          title: 'Details from the document',
          text: 'Name, date of birth and Italian tax code read from the ID or health card, on the device.',
        },
        {
          title: 'No third-party servers',
          text: 'Data stays on your device and in your iCloud. No account, ads or tracking.',
        },
      ],
      notes: [
        'Requires iOS 26, iPadOS 26 or macOS 26. The app is in Italian.',
        'Free. ElderCare Pro is a one-time purchase, shareable with Family Sharing: Apple Intelligence to read and explain documents, questions about your data, reports and sharing with relatives. Launch price €5.99 until 28 February 2027, then €9.99.',
        'Apple Intelligence features need a compatible device. ElderCare does not give medical, tax or legal advice.',
      ],
    },
    travelbuddy: {
      title: 'TravelBuddy: Map and Documents',
      summary:
        'Trips, tickets, documents and memories in one app, even offline, with a map of the countries you’ve visited.',
      lead: 'Plan your trips, keep tickets and documents at hand and scratch off the countries you’ve visited on the map. No account, no ads.',
      features: [
        {
          title: 'Trips with days and stops',
          text: 'Plan, places, expenses, checklists, calendar export and reminders for every trip.',
        },
        {
          title: 'Tickets and documents',
          text: 'PDFs, photos, scans and Wallet passes: text is read on your device and you can search inside documents.',
        },
        {
          title: 'On the road',
          text: 'What’s happening now and what’s next, weather, widgets and a departure countdown.',
        },
        { title: 'Map of visited countries', text: 'A scratch-off world map, with memories, recap and statistics.' },
      ],
      notes: [
        'Available on the App Store for iPhone and iPad with iOS 18 or later.',
        'Free for up to 3 trips. TravelBuddy Pro is a one-time purchase, no subscription: on offer at €9.99 until 31 January 2027.',
      ],
    },
    minitv: {
      title: 'MiniTV – Radio and video streaming player for iOS, macOS, tvOS and Android',
      summary:
        'A lightweight player for streaming radio and video. Add your playlists and organize channels in a clean, fast grid.',
      lead: 'Add your M3U/M3U8 or JSON playlists, organize channels your way and watch smoothly with a clean, fast interface.',
      features: [
        {
          title: 'Easy import',
          text: 'Supports remote URLs and local files. Recognizes M3U/M3U8 and the JSON format.',
        },
        {
          title: 'Reliable playback',
          text: 'System player with VLC as an automatic fallback on iPhone, iPad and Mac; on Android, ExoPlayer with HLS and DASH, Picture-in-Picture and Google Cast.',
        },
        {
          title: 'Channels your way',
          text: 'Cards with logos and colors, alphabetical, manual or grouped ordering; you can customize or hide any channel.',
        },
      ],
      notes: [
        'Note: the app ships with no preinstalled channels. Only use sources you have the right to watch/redistribute.',
        'Android: the app is installed from the APK file (it is not on the Play Store). After downloading, allow installation from this source when Android asks, then open the file. To cast to a TV use Google Cast.',
      ],
    },
    racemap: {
      title: 'RaceMap – Calendar, circuits and standings for iPhone, iPad and Apple Watch',
      summary: 'Calendar, circuits, standings and Live Activities to follow every race weekend. Also on Apple Watch.',
      lead: 'Your race weekend always at hand: countdown, Live Activities, widgets, reminders for every session, circuit profiles and standings updated after each race.',
      features: [
        {
          title: 'The next race at a glance',
          text: 'Countdown to the next session and the full weekend schedule in your time zone.',
        },
        {
          title: 'Live Activities and Dynamic Island',
          text: 'Follow a session from the Lock Screen or the Dynamic Island, with countdown and progress (iPhone).',
        },
        {
          title: 'Widgets',
          text: 'Next session, drivers’ standings, constructors’ standings and the race map, also on the Lock Screen.',
        },
        {
          title: 'Reminders and Calendar',
          text: 'An alert 15 minutes before every session and one-tap adding of the weekend to your Calendar.',
        },
        {
          title: 'Circuit profiles',
          text: 'Animated track, corners, laps, lap records and a 3D satellite view. Tracks also work offline.',
        },
        {
          title: 'Standings and statistics',
          text: 'Drivers and constructors with team colors, points charts for each driver and team, and your favorites.',
        },
        { title: 'Apple Watch', text: 'Calendar, standings and race details right from your wrist.' },
      ],
      notes: [
        'Note: the app is independent and is not affiliated with, endorsed or sponsored by Formula 1, the FIA or the teams; trademarks belong to their respective owners. It does not show live telemetry or timing: results and standings update after the sessions.',
        'Race data from Ergast via Jolpica (CC BY-NC-SA 4.0 license, non-commercial use); tracks from the f1-circuits project (MIT license); driver photos from Wikimedia Commons under their respective licenses, credited in Info > Credits and licenses.',
      ],
    },
    curalink: {
      title: 'CuraLink – Communicate with your doctor',
      summary:
        'Prepare requests for medications and therapies to send to your doctor in seconds. Your data stays on the device.',
      lead: 'CuraLink helps you prepare messages to send to your doctor about medications and therapies, keeping all data exclusively on the device.',
      features: [
        {
          title: 'Messages ready in seconds',
          text: 'Organize your medications and easily prepare requests to send to your doctor.',
        },
        { title: 'Total privacy', text: 'All data is stored exclusively on the device.' },
        {
          title: 'Send with your favorite apps',
          text: 'CuraLink prepares the message and sends it through the email or messaging apps already on your device.',
        },
      ],
      notes: [
        'Note: CuraLink does not provide medical advice, diagnoses or prescriptions. The app only helps prepare messages for your own doctor.',
      ],
    },
    'spese-immobili': {
      title: 'Spese Immobili – Expenses and shares of co-owned properties',
      summary:
        'Expenses, shares and sale of co-owned properties: who paid, who owes what to whom and how to split the proceeds.',
      lead: 'Expenses, shares and sale of co-owned properties: who paid, who owes money to whom and how to divide the sale price among the owners.',
      features: [
        { title: 'Works without an account', text: 'Without signing in, your data stays exclusively on your device.' },
        {
          title: 'Optional sync and sharing',
          text: 'With Google or Apple sign-in you can use several devices and share a home with other people, with edit or read-only access.',
        },
        {
          title: 'Your data, under your control',
          text: 'You can export it and, from the app, delete your account with all cloud data.',
        },
      ],
      notes: [
        'Android version coming soon.',
        'Note: calculations are indicative and are not legal, tax or professional advice.',
      ],
    },
  },
  projects: {
    HSB: 'Http Server Boxed: a small C# library that includes a complete web server.',
    GeniaLogic: 'Create, explore and preserve complex family trees, with data saved locally in the browser.',
    'samsung-m2020-printer-app':
      'A driver for USB-only Samsung M2020 laser printers: it turns them into AirPrint printers that Mac, iPhone, iPad, Linux and Windows can use without installing drivers. Built on PAPPL and SpliX.',
    berryOS: 'A web interface in the style of an operating system to access your server’s services.',
    'typed-linq': 'LINQ-style extensions for Array.prototype, fully typed in TypeScript.',
    MqttRemote: 'Expose and control a Linux server over MQTT, designed for Home Assistant.',
    'HA-PrezziCarburante': 'Home Assistant integration with fuel prices from Italian stations.',
    XCEM: 'Xiaomi Camera Effects Manager: create Magisk modules that change the camera sound.',
    Invaders: 'Operating Systems 1 project (UniCa): a Space Invaders game in C with ncurses.',
  },
}
