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
    'app.features': 'Features',
    'app.notes': 'Information and credits',
    'app.screens': '{name} screenshots',
    'app.prev': 'Previous screenshots',
    'app.next': 'Next screenshots',
    'app.soon': 'Coming soon',
    'app.back': 'All apps',
    'app.backHome': 'Home',
    'app.version': 'Version {v}',
    'changelog.title': 'Release history',
    'changelog.lead': 'What has changed in MiniTV, version by version.',
    'changelog.apk': 'APK for Android',
    'app.privacyHeading': 'Privacy Policy',
    'app.privacyUnavailable': 'This policy is not yet available in the site language.',
    'app.privacyLang': 'Language',
    'support.title': 'Support',
    'support.body': 'For support with {name}, write to {email}.',
    'support.reply': '',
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
    stratos: {
      title: 'Stratos — Archive Manager',
      summary:
        'An archive manager for Mac: it opens RAR, ZIP, 7Z and many other formats, shows what takes up space and extracts in a controlled way.',
      lead: 'Stratos opens archives, shows their contents and make-up, verifies them and extracts what you need.',
      features: [
        {
          title: 'Many formats',
          text: 'RAR 4 and 5, ZIP, 7Z, TAR (also compressed), GZ, BZ2, XZ, ZST, ISO, CAB, LZH and DMG disk images. The format is recognised from the content.',
        },
        {
          title: 'The make-up at a glance',
          text: 'A tree, sortable columns and a strip proportional to the size of folders and files. Where the format reports it, it also shows how much is left after compression.',
        },
        {
          title: 'Choose what to extract',
          text: 'The whole archive or just the selection, password-protected ones too. For files that already exist you can overwrite, skip or rename.',
        },
        {
          title: 'Care with received files',
          text: 'Extraction happens in an isolated folder, rejects paths that would lead outside the destination and keeps the macOS quarantine.',
        },
        {
          title: 'Preview with the space bar',
          text: 'In Finder you can browse the contents of RAR, ZIP, 7Z, TAR, ISO, CAB and LZH without opening the app.',
        },
      ],
      notes: [
        'Download it from this website as a DMG image, not from the Mac App Store: it is signed and notarised, and checks for updates if you allow it.',
        'Requires macOS 14 or later, on Apple silicon or Intel. It has not yet been tested on an Intel Mac or on macOS 14. The interface is in Italian.',
        'Creating, editing and repairing apply to RAR archives only and require RARLAB’s “rar” program, which is not included: download it from rarlab.com and import it in Settings. It has its own licence. For macOS, RARLAB currently offers the Apple silicon version.',
      ],
    },
    loom: {
      title: 'Loom – Git client for macOS, Windows, iPhone and iPad',
      summary:
        'A Git client to keep many repositories in order: workspaces, folders, changes, history and merges with a preview.',
      lead: 'Organise your repositories into workspaces and folders, commit even single hunks, browse history and try a merge before running it. On iPhone and iPad it is available on the App Store; the macOS and Windows versions are in beta.',
      disclaimer: {
        title: 'Beta version for macOS and Windows',
        text: 'The macOS and Windows versions are still in development: some features may change or behave unexpectedly. Some operations, such as discarding changes or deleting files and branches, cannot be undone: before running them, keep a backup copy of your data. The app is provided “as is”, without warranty. To the extent permitted by law, the author is not liable for data loss or other damage arising from the use of the app.',
      },
      features: [
        {
          title: 'Repository organisation',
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
          text: 'The simulation runs in an isolated copy and reports conflicts before applying changes to the repository. No automatic push.',
        },
        {
          title: 'Identity per project',
          text: 'Configure Git identities specific to a workspace, folder or repository.',
        },
        {
          title: 'On iPhone and iPad',
          text: 'Clone over HTTPS and SSH, edit code in the built-in editor, resolve conflicts and commit. Repositories are visible in the Files app.',
        },
      ],
      notes: [
        'iPhone and iPad: requires iOS or iPadOS 15 or later. The app is paid, on the App Store, and includes the Git engine.',
        'macOS: requires macOS 12 or later (Apple silicon or Intel) and Git installed, for example through the Xcode command line tools. The macOS version is signed with a Developer ID certificate and notarised by Apple.',
        'Windows: requires Windows 10 or 11 and Git for Windows installed. The installer is not signed: if SmartScreen blocks it, choose “More info” and then “Run anyway”.',
        'Languages: Italian and English.',
        'Updates: the app checks lorenzoconcas.it for a new version; you can turn this off in the settings.',
      ],
    },
    photonium: {
      title: 'Photonium – Astrophotography and stacking for iPhone and iPad',
      summary: 'Stars, Milky Way, Moon and macro: shoot a sequence, stack it and process it on your phone.',
      lead: 'A darkroom for the night sky and for macro photography: it takes a series of photos, aligns and stacks them and lets you process the result, all on your phone.',
      features: [
        {
          title: 'Sequence shooting',
          text: 'Manual or automatic control of exposure, ISO, focus and white balance, in RAW and, on models that offer it, ProRAW.',
        },
        {
          title: 'Image stacking',
          text: 'Automatic alignment, selection by quality, sigma clipping and calibration with dark, flat and bias frames.',
        },
        { title: 'Macro', text: 'Focus stacking: several focus planes in one sharp image.' },
        {
          title: 'Image processing',
          text: 'Gradients and light pollution, star colour, noise and sharpness; export to TIFF, FITS, JPEG, PNG and HEIF.',
        },
        { title: 'Sky map', text: 'Moon phase, twilight, planets and a sky map, even offline.' },
        { title: 'Night mode', text: 'The whole interface in red, to preserve your eyes’ adaptation to the dark.' },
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
        'Your car on your phone: range, locks, tyres, position and remote commands, through connectors. No servers managed by the developer.',
      lead: 'A personal garage for your cars, with an interface that takes on the colour of the paintwork. It connects to online services through the connectors you import; other vehicles are added by entering their details manually.',
      features: [
        {
          title: 'At a glance',
          text: 'Range, fuel and lock status, with buttons and cards you can customise and reorder.',
        },
        {
          title: 'Connectors',
          text: 'Files that describe the connection to a vehicle’s online services. Before importing one you see which domains it will communicate with. Explore the features with a demo vehicle.',
        },
        {
          title: 'Remote commands',
          text: 'Lock and unlock the doors, start the engine, set the climate and make the vehicle honk to find it, depending on what the connector and the vehicle support. Unlocking and starting require Face ID, fingerprint or passcode.',
        },
        {
          title: 'Widgets',
          text: 'On the Home Screen: car status, remote commands and OBD adapter readings, for the car you choose.',
        },
        {
          title: 'Vehicle status',
          text: 'Tyre pressure, oil, warning lights and mileage, when the vehicle reports them.',
        },
        { title: 'Vehicle position', text: 'The position on a map and directions to get there.' },
        {
          title: 'Diagnostics',
          text: 'With a Wi-Fi or Bluetooth LE OBD adapter: live data and charts, engine control unit faults and particulate filter.',
        },
        {
          title: '3D view',
          text: 'Some models can be downloaded in 3D: rotate the vehicle, see tyre pressures, open doors, and switch on lights and indicators.',
        },
        {
          title: 'Manual management',
          text: 'Photo, mileage, and insurance, tax, inspection and service deadlines.',
        },
        {
          title: 'Fuel and refuels',
          text: 'Prices at nearby stations in Italy and a log of your refuels, with cost and consumption.',
        },
        {
          title: 'Transfer between devices',
          text: 'Transfer accounts and vehicles between devices using a QR code and a local network connection.',
        },
      ],
      notes: [
        'On the App Store for iPhone and iPad with iOS 15 or later; widgets need iOS 17. The app is available in Italian, English, French, German and Spanish.',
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
          title: 'Data on the device and in iCloud',
          text: 'Data is kept on the device and in your iCloud. The app does not require an account and includes no ads or tracking.',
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
          text: 'Drivers and constructors with team colours, points charts for each driver and team, and your favourites.',
        },
        { title: 'Apple Watch', text: 'Calendar, standings and race details right from your wrist.' },
      ],
      notes: [
        'Note: the app is independent and is not affiliated with, endorsed or sponsored by Formula 1, the FIA or the teams; trademarks belong to their respective owners. It does not show live telemetry or timing: results and standings update after the sessions.',
        'Race data from Ergast via Jolpica (CC BY-NC-SA 4.0 licence, non-commercial use); tracks from the f1-circuits project (MIT licence); driver photos from Wikimedia Commons under their respective licences, credited in Info > Credits and licences.',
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
          text: 'Organise your medications and easily prepare requests to send to your doctor.',
        },
        { title: 'Data on the device', text: 'All data is stored exclusively on the device.' },
        {
          title: 'Send with your favourite apps',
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
      lead: 'Expenses, shares and sale of co-owned properties: who paid, how much each owner is due and how to divide the sale price among the owners.',
      features: [
        { title: 'Works without an account', text: 'Without signing in, your data stays exclusively on your device.' },
        {
          title: 'Optional sync and sharing',
          text: 'With Google or Apple sign-in you can use several devices and share a home with other people, with edit or read-only access.',
        },
        {
          title: 'Data export and deletion',
          text: 'You can export your data and, from the app, delete your account with all cloud data.',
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
