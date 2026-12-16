import type { Locale } from './it'
import { AUTOGARAGE_APK } from '../../data/flags'

export const de: Locale = {
  ui: {
    'nav.theme': 'Design wechseln',
    'nav.lang': 'Sprache',
    'card.explore': 'Entdecken',
    'card.privacy': 'Datenschutz',
    'card.support': 'Support',
    'card.icon': '{name}-Symbol',
    'link.appStore': 'App Store',
    'link.apk': 'Android-APK',
    'link.dmg': 'Für macOS laden',
    'link.win': 'Für Windows laden',
    'link.testflight': 'TestFlight',
    'link.webApp': 'Web-App öffnen',
    'platform.androidSoon': 'Android in Kürze',
    'project.code': 'Code',
    'project.site': 'Website',
    'app.features': 'Funktionen',
    'app.notes': 'Hinweise und Quellen',
    'app.screens': 'Screenshots von {name}',
    'app.prev': 'Vorherige Screenshots',
    'app.next': 'Nächste Screenshots',
    'app.soon': 'Demnächst',
    'app.back': 'Alle Apps',
    'app.backHome': 'Startseite',
    'app.version': 'Version {v}',
    'app.privacyHeading': 'Datenschutzerklärung',
    'app.privacyOnlyIt': 'Diese Erklärung ist nur auf Italienisch verfügbar.',
    'app.privacyLang': 'Sprache',
    'support.title': 'Support',
    'support.body': 'Bei Fragen oder Hilfe zu {name} können Sie uns per E-Mail erreichen: {email}.',
    'support.reply': 'Wir beantworten Ihre Anfrage so schnell wie möglich.',
    'store.ios': 'Laden im App Store',
    'store.mac': 'Laden im Mac App Store',
    'store.apk': 'Android-APK herunterladen',
    'store.dmg': 'Für macOS laden',
    'store.win': 'Für Windows laden',
    'store.testflight': 'Auf TestFlight testen',
    'store.web': 'Web-App öffnen',
    'extras.m3u': 'Beispiel einer M3U-Playlist ansehen',
    'extras.json': 'Beispiel einer JSON-Playlist',
    'extras.tv': 'Beispiel-Playlists mit Fernsehsendern',
    'extras.button': 'Beispiel-Playlists',
    'playlists.title': 'MiniTV – Beispiel-Playlists',
    'playlists.lead': 'Hier sind Beispiel-Playlists mit italienischen Sendern verfügbar',
    'playlists.create': 'Eigene Playlist erstellen',
    'playlists.view': 'Ansehen',
    'playlists.save': 'Speichern',
    'playlists.copy': 'Link kopieren',
    'playlists.openIn': 'In MiniTV öffnen',
    'playlists.ariaOpen': '{file} öffnen',
    'playlists.ariaSave': '{file} herunterladen',
    'playlists.ariaCopy': 'Link zu {file} kopieren',
    'playlists.ariaOpenIn': '{file} in MiniTV öffnen',
    'playlists.errDownload':
      'Die Datei kann derzeit nicht heruntergeladen werden. Bitte versuchen Sie es später erneut.',
    'playlists.copied': 'Link in die Zwischenablage kopiert.',
    'playlists.other': 'Sonstige',
    'playlists.regional': 'Regional',
    'notfound.title': 'Seite nicht gefunden – Lorenzo Concas',
    'notfound.text': 'Diese Seite existiert nicht.',
    'notfound.home': 'Zur Startseite',
    'footer.rights': '© {year} · Alle Marken gehören ihren jeweiligen Inhabern.',
    'footer.privacyOf': 'Datenschutz {name}',
    'footer.contacts': 'Kontakt',
  },
  apps: {
    loom: {
      title: 'Loom – Git-Client für macOS und Windows',
      summary:
        'Ein Git-Client, der viele Repositorys ordnet: Arbeitsbereiche, Ordner, Änderungen, Verlauf und Merges mit Vorschau.',
      lead: 'Ordne deine Repositorys in Arbeitsbereiche und Ordner, committe auch einzelne Blöcke, durchsuche den Verlauf und probiere einen Merge, bevor du ihn ausführst. Noch in der Beta: Fehler sind möglich.',
      disclaimer: {
        title: "Beta-Version: Nutzung auf eigene Gefahr",
        text: "Loom befindet sich noch in der Entwicklung, kann Fehler enthalten und wird ohne Gewähr, „wie besehen“, bereitgestellt. Die App arbeitet mit deinen Repositorys, und manche Vorgänge, etwa das Verwerfen von Änderungen oder das Löschen von Dateien und Branches, lassen sich nicht rückgängig machen: Bewahre eine Kopie von allem Wichtigen auf. Soweit gesetzlich zulässig, haftet der Autor nicht für Datenverlust oder andere Schäden durch die Nutzung der App.",
      },
      features: [
        {
          title: 'Repositorys in Ordnung',
          text: 'Arbeitsbereiche, verschachtelte Ordner, Favoriten, Tags und intelligente Ordner. Die Ordnung besteht nur in der App: Dateien auf der Festplatte werden weder verschoben noch gelöscht.',
        },
        {
          title: 'Änderungen und Commits',
          text: 'Dateien oder einzelne Blöcke vormerken, committen und ändern, Diffs fortlaufend oder nebeneinander.',
        },
        {
          title: 'Verlauf und Branches',
          text: 'Commit-Graph, Branches, Tags, Stashes, Worktrees und Remotes, mit Kontextmenüs.',
        },
        {
          title: 'Merge mit Vorschau',
          text: 'Die Simulation läuft in einer isolierten Kopie und meldet Konflikte, bevor dein Repository verändert wird. Kein automatischer Push.',
        },
        {
          title: 'Identität je Projekt',
          text: 'Eigener Name und eigene E-Mail je Arbeitsbereich, Ordner oder Repository.',
        },
      ],
      notes: [
        'Erfordert macOS 12 oder neuer (Apple Silicon oder Intel) und ein installiertes Git, zum Beispiel mit den Xcode Command Line Tools. Die App ist auf Italienisch und Englisch.',
        'Windows: erfordert Windows 10 oder 11 mit installiertem Git for Windows. Das Installationsprogramm ist nicht signiert: Falls SmartScreen es blockiert, wähle „Weitere Informationen“ und dann „Trotzdem ausführen“.',
        'Die macOS-Version ist von Apple signiert und notarisiert.',
        'Die App prüft auf lorenzoconcas.it, ob es eine neue Version gibt; das lässt sich in den Einstellungen abschalten.',
      ],
    },
    photonium: {
      title: 'Photonium – Astrofotografie und Stacking für iPhone und iPad',
      summary: 'Sterne, Milchstraße, Mond und Makro: in Serie aufnehmen, stacken und auf dem Telefon entwickeln.',
      lead: 'Eine Dunkelkammer für den Nachthimmel und für Makro: Sie nimmt eine Fotoserie auf, richtet sie aus, stackt sie und lässt dich das Ergebnis entwickeln, alles auf dem Telefon.',
      features: [
        {
          title: 'Serienaufnahme',
          text: 'Belichtung, ISO, Fokus und Weißabgleich manuell oder automatisch, in RAW und, auf unterstützten Modellen, ProRAW.',
        },
        {
          title: 'Stacking',
          text: 'Automatische Ausrichtung, Auswahl nach Qualität, Sigma-Clipping und Kalibrierung mit Darks, Flats und Bias.',
        },
        { title: 'Makro', text: 'Focus Stacking: mehrere Schärfeebenen in einem scharfen Bild.' },
        {
          title: 'Entwicklung',
          text: 'Verläufe und Lichtverschmutzung, Sternfarben, Rauschen und Schärfe; Export als TIFF, FITS, JPEG, PNG und HEIF.',
        },
        { title: 'Himmel', text: 'Mondphase, Dämmerung, Planeten und Himmelskarte, auch offline.' },
        {
          title: 'Nachtsicht',
          text: 'Die ganze Oberfläche in Rot, um an die Dunkelheit gewöhnte Augen nicht zu blenden.',
        },
      ],
      notes: [
        'Bald im App Store für iPhone und iPad ab iOS 18. Die App ist auf Italienisch.',
        'Die längste Einzelbelichtung ist die, die iOS Apps erlaubt: Lange Integration entsteht durch Stacken vieler Aufnahmen, mit dem Telefon auf einer stabilen Unterlage.',
      ],
    },
    autogarage: {
      title: AUTOGARAGE_APK
        ? 'AutoGarage – Dein Auto auf iPhone, iPad und Android'
        : 'AutoGarage – Dein Auto auf iPhone und iPad',
      summary:
        'Dein Auto auf dem Telefon: Reichweite, Verriegelung, Reifen, Standort und Fernbefehle, über Konnektoren. Ohne Zwischenserver.',
      lead: 'Eine persönliche Garage für deine Autos, mit einer Oberfläche in der Farbe des Lacks. Sie verbindet sich über die Konnektoren, die du importierst, mit Online-Diensten; andere Autos legst du durch Eintippen der Daten an.',
      features: [
        {
          title: 'Auf einen Blick',
          text: 'Reichweite, Kraftstoff und Verriegelung, mit Tasten und Karten, die du wählst und anordnest.',
        },
        {
          title: 'Konnektoren',
          text: 'Dateien, die beschreiben, wie man mit dem Dienst eines Autos spricht. Vor dem Import siehst du, mit welchen Domains er kommuniziert; ein Demo-Auto zeigt, wie es funktioniert.',
        },
        {
          title: 'Fernbefehle',
          text: 'Ver- und entriegeln, Motor starten, Klima einstellen, hupen lassen, um das Auto zu finden: je nach Konnektor und Auto. Öffnen und Starten verlangen Face ID, Fingerabdruck oder Code.',
        },
        {
          title: 'Widgets',
          text: 'Auf dem Home-Bildschirm: Fahrzeugstatus, Fernbefehle und Werte des OBD-Adapters, für das gewählte Auto.',
        },
        {
          title: 'Fahrzeugstatus',
          text: 'Reifendruck, Öl, Warnleuchten und Kilometerstand, wenn das Auto sie meldet.',
        },
        { title: 'Wo es parkt', text: 'Der Standort auf der Karte und die Route dorthin.' },
        {
          title: 'Diagnose',
          text: 'Mit einem OBD-Adapter über WLAN oder Bluetooth LE: Live-Daten und Diagramme, Fehler des Motorsteuergeräts und Partikelfilter.',
        },
        {
          title: 'In 3D',
          text: 'Einige Modelle lassen sich in 3D laden: drehen, Reifendrücke sehen, Türen öffnen, Licht und Blinker einschalten.',
        },
        {
          title: 'Auch ohne Verbindung',
          text: 'Foto, Kilometerstand, Fristen für Versicherung, Steuer, Hauptuntersuchung und Wartung.',
        },
        {
          title: 'Kraftstoff und Tankfüllungen',
          text: 'Preise nahegelegener Tankstellen in Italien und ein Tankbuch mit Kosten und Verbrauch.',
        },
        {
          title: 'Auf einem anderen Telefon',
          text: 'Konten und Autos wandern per QR-Code über das Heimnetz von einem Telefon zum anderen.',
        },
      ],
      notes: [
        'Bald im App Store für iPhone und iPad mit iOS 15 oder neuer; Widgets benötigen iOS 17. Die App ist auf Italienisch.',
        'Zum Auslesen und Steuern eines Autos braucht es einen Konnektor, den die Nutzerin oder der Nutzer selbst auswählt und importiert. Konnektoren von anderen werden vom Entwickler nicht geprüft.',
        'Unabhängige App, weder verbunden mit noch genehmigt von einem Autohersteller; die Marken gehören ihren Inhabern.',
        ...(AUTOGARAGE_APK
          ? [
              'Für Android gibt es Version 4.0 als APK-Datei (nicht im Play Store), für 64-Bit-Telefone: Erlaube die Installation aus dieser Quelle, wenn Android danach fragt. Wie auf dem iPhone verbindet sie sich über Konnektoren mit den Online-Diensten.',
            ]
          : []),
        'Karten © OpenStreetMap. 3D-Modelle: Ddiaz Design (sketchfab.com/ddiaz-design), CC BY-NC-SA 4.0; Nieve5677 (sketchfab.com), CC BY 4.0; Zifir3D (BlendKit). Die Modelle wurden verändert.',
      ],
    },
    eldercare: {
      title: 'ElderCare: Dokumente und Ausgaben',
      summary:
        'Dokumente, Ausgaben, Fristen, Medikamente und Pflege eines älteren Menschen, geordnet für die Angehörigen, die sich kümmern.',
      lead: 'Dokumente, Ausgaben, Fristen, Medikamente und Pflege älterer Angehöriger im Griff, auf iPhone, iPad und Mac.',
      features: [
        {
          title: 'Dokumente geordnet',
          text: 'Scannen, fotografieren oder importieren: Der Text wird auf dem Gerät gelesen und schlägt Betrag, Datum und Anbieter vor. Ausweise bleiben griffbereit.',
        },
        {
          title: 'Medikamente und Pflege',
          text: 'Uhrzeiten, eingenommene Dosen, Vorrat mit Schätzung, wann er ausgeht, tägliche Pflege und Messwerte mit Diagramm.',
        },
        {
          title: 'Ausgaben und Fristen',
          text: 'Monats- und Jahressummen, Kontoauszüge als CSV, Abrechnung als PDF, Gesundheitsausgaben für die italienische Steuererklärung, Kalender und Erinnerungen.',
        },
        { title: 'Nachricht an den Arzt', text: 'Die Rezeptanfrage ist schon geschrieben: durchlesen und senden.' },
        {
          title: 'Daten aus dem Ausweis',
          text: 'Name, Geburtsdatum und italienische Steuernummer werden auf dem Gerät aus der Karte gelesen.',
        },
        {
          title: 'Ohne Server von Dritten',
          text: 'Die Daten bleiben auf deinem Gerät und in deiner iCloud. Kein Konto, keine Werbung, kein Tracking.',
        },
      ],
      notes: [
        'Erfordert iOS 26, iPadOS 26 oder macOS 26. Die App ist auf Italienisch.',
        'Kostenlos. ElderCare Pro ist ein einmaliger Kauf, per Familienfreigabe teilbar: Apple Intelligence zum Lesen und Erklären von Dokumenten, Fragen zu den eigenen Daten, Berichte und Teilen mit Angehörigen. Einführungspreis 5,99 € bis 28. Februar 2027, danach 9,99 €.',
        'Funktionen mit Apple Intelligence brauchen ein kompatibles Gerät. ElderCare gibt keine medizinische, steuerliche oder rechtliche Beratung.',
      ],
    },
    travelbuddy: {
      title: 'TravelBuddy: Karte und Dokumente',
      summary:
        'Reisen, Tickets, Dokumente und Erinnerungen in einer App, auch offline, mit der Karte der besuchten Länder.',
      lead: 'Plane deine Reisen, halte Tickets und Dokumente griffbereit und rubble auf der Karte die besuchten Länder frei. Ohne Konto, ohne Werbung.',
      features: [
        {
          title: 'Reisen mit Tagen und Stationen',
          text: 'Ablauf, Orte, Ausgaben, Checklisten, Kalender und Erinnerungen für jede Reise.',
        },
        {
          title: 'Tickets und Dokumente',
          text: 'PDFs, Fotos, Scans und Wallet-Karten: Der Text wird auf dem Gerät gelesen und ist durchsuchbar.',
        },
        {
          title: 'Unterwegs',
          text: 'Was gerade passiert und was als Nächstes kommt, Wetter, Widgets und Countdown zur Abfahrt.',
        },
        {
          title: 'Karte der besuchten Länder',
          text: 'Eine Weltkarte zum Freirubbeln, mit Erinnerungen, Rückblick und Statistiken.',
        },
      ],
      notes: [
        'Im App Store für iPhone und iPad ab iOS 18 erhältlich. Oberfläche auf Italienisch und Englisch.',
        'Kostenlos bis zu 3 Reisen. TravelBuddy Pro ist ein Einmalkauf ohne Abo: bis zum 31. Januar 2027 zum Aktionspreis von 9,99 €.',
      ],
    },
    minitv: {
      title: 'MiniTV – Player für Radio und Video-Streaming für iOS, macOS, tvOS und Android',
      summary:
        'Ein schlanker Player für Streaming-Radio und -Video. Füge deine Playlists hinzu und ordne die Sender in einem übersichtlichen, schnellen Raster an.',
      lead: 'Füge deine M3U/M3U8- oder JSON-Playlists hinzu, ordne die Sender nach Wunsch an und schau flüssig mit einer klaren, schnellen Oberfläche.',
      features: [
        {
          title: 'Einfacher Import',
          text: 'Unterstützt Remote-URLs und lokale Dateien. Erkennt M3U/M3U8 und das JSON-Format.',
        },
        {
          title: 'Stabile Wiedergabe',
          text: 'System-Player mit VLC als automatischer Alternative auf iPhone, iPad und Mac; unter Android ExoPlayer mit HLS und DASH, Bild-in-Bild und Google Cast.',
        },
        {
          title: 'Deine Sender, nach deinen Wünschen',
          text: 'Karten mit Logo und Farben, alphabetische, manuelle oder gruppierte Sortierung; jeder Sender lässt sich anpassen oder ausblenden.',
        },
      ],
      notes: [
        'Hinweis: Die App enthält keine vorinstallierten Sender. Verwende nur Quellen, für die du die Wiedergabe- bzw. Weitergaberechte besitzt.',
        'Android: Die App wird über die APK-Datei installiert (sie ist nicht im Play Store). Erlaube nach dem Download die Installation aus dieser Quelle, wenn Android danach fragt, und öffne dann die Datei. Für die Übertragung auf einen Fernseher nutze Google Cast.',
      ],
    },
    racemap: {
      title: 'RaceMap – Kalender, Strecken und Ranglisten für iPhone, iPad und Apple Watch',
      summary:
        'Kalender, Strecken, Ranglisten und Live Activities, um jedes Rennwochenende zu verfolgen. Auch auf der Apple Watch.',
      lead: 'Dein Rennwochenende immer griffbereit: Countdown, Live Activities, Widgets, Erinnerungen für jede Session, Streckenprofile und nach jedem Rennen aktualisierte Ranglisten.',
      features: [
        {
          title: 'Das nächste Rennen auf einen Blick',
          text: 'Countdown zur nächsten Session und das vollständige Wochenendprogramm in deiner Zeitzone.',
        },
        {
          title: 'Live Activities und Dynamic Island',
          text: 'Verfolge eine Session vom Sperrbildschirm oder von der Dynamic Island aus, mit Countdown und Fortschritt (iPhone).',
        },
        {
          title: 'Widgets',
          text: 'Nächste Session, Fahrerwertung, Konstrukteurswertung und Rennkarte, auch auf dem Sperrbildschirm.',
        },
        {
          title: 'Erinnerungen und Kalender',
          text: 'Eine Benachrichtigung 15 Minuten vor jeder Session und das Hinzufügen des Wochenendes zum Kalender mit einem Tipp.',
        },
        {
          title: 'Streckenprofile',
          text: 'Animierter Streckenverlauf, Kurven, Runden, Rundenrekorde und 3D-Satellitenansicht. Die Strecken funktionieren auch offline.',
        },
        {
          title: 'Ranglisten und Statistiken',
          text: 'Fahrer und Konstrukteure in den Teamfarben, Punkteverläufe für jeden Fahrer und jedes Team sowie deine Favoriten.',
        },
        { title: 'Apple Watch', text: 'Kalender, Ranglisten und Renndetails direkt vom Handgelenk.' },
      ],
      notes: [
        'Hinweis: Die App ist unabhängig und weder mit der Formel 1, der FIA noch den Teams verbunden, von ihnen genehmigt oder gesponsert; die Marken gehören ihren jeweiligen Inhabern. Sie zeigt keine Telemetrie oder Live-Zeiten: Ergebnisse und Ranglisten werden nach den Sessions aktualisiert.',
        'Renndaten von Ergast über Jolpica (Lizenz CC BY-NC-SA 4.0, nicht-kommerzielle Nutzung); Strecken aus dem Projekt f1-circuits (MIT-Lizenz); Fahrerfotos von Wikimedia Commons unter den jeweiligen Lizenzen, genannt unter Info > Danksagungen und Lizenzen.',
      ],
    },
    curalink: {
      title: 'CuraLink – Kommuniziere mit deinem Arzt',
      summary:
        'Bereite in Sekunden Anfragen zu Medikamenten und Therapien für deinen Arzt vor. Deine Daten bleiben auf dem Gerät.',
      lead: 'CuraLink hilft dir, Nachrichten an deinen Arzt zu Medikamenten und Therapien vorzubereiten, wobei alle Daten ausschließlich auf dem Gerät bleiben.',
      features: [
        {
          title: 'Nachrichten in Sekunden fertig',
          text: 'Organisiere deine Medikamente und bereite einfach Anfragen für deinen Arzt vor.',
        },
        { title: 'Vollständige Privatsphäre', text: 'Alle Daten werden ausschließlich auf dem Gerät gespeichert.' },
        {
          title: 'Versand über deine Lieblings-Apps',
          text: 'CuraLink bereitet die Nachricht vor und sendet sie über die auf dem Gerät vorhandenen E-Mail- oder Messaging-Apps.',
        },
      ],
      notes: [
        'Hinweis: CuraLink bietet keine medizinische Beratung, Diagnosen oder Verschreibungen. Die App hilft ausschließlich bei der Vorbereitung von Nachrichten an den eigenen Arzt.',
      ],
    },
    'spese-immobili': {
      title: 'Spese Immobili – Ausgaben und Anteile bei gemeinsamem Immobilieneigentum',
      summary:
        'Ausgaben, Anteile und Verkauf gemeinsam gehaltener Immobilien: wer gezahlt hat, wer wem was schuldet und wie der Erlös aufgeteilt wird.',
      lead: 'Ausgaben, Anteile und Verkauf gemeinsam gehaltener Immobilien: wer gezahlt hat, wer wem Geld schuldet und wie der Verkaufspreis unter den Eigentümern aufgeteilt wird.',
      features: [
        {
          title: 'Funktioniert auch ohne Konto',
          text: 'Ohne Anmeldung bleiben deine Daten ausschließlich auf deinem Gerät.',
        },
        {
          title: 'Optionale Synchronisierung und Freigabe',
          text: 'Mit der Anmeldung über Google oder Apple kannst du mehrere Geräte nutzen und ein Haus mit anderen teilen, mit Bearbeitungs- oder Nur-Lese-Zugriff.',
        },
        {
          title: 'Deine Daten unter deiner Kontrolle',
          text: 'Du kannst sie exportieren und in der App dein Konto samt allen Cloud-Daten löschen.',
        },
      ],
      notes: [
        'Bald auch für Android verfügbar.',
        'Hinweis: Die Berechnungen sind unverbindlich und stellen keine Rechts-, Steuer- oder sonstige Fachberatung dar.',
      ],
    },
  },
  projects: {
    HSB: 'Http Server Boxed: eine kleine C#-Bibliothek mit einem vollständigen Webserver.',
    GeniaLogic: 'Komplexe Stammbäume erstellen, erkunden und bewahren – mit lokal im Browser gespeicherten Daten.',
    'samsung-m2020-printer-app':
      'Treiber für die reinen USB-Laserdrucker Samsung M2020: Er macht sie zu AirPrint-Druckern, die Mac, iPhone, iPad, Linux und Windows ohne Treiberinstallation nutzen können. Basiert auf PAPPL und SpliX.',
    berryOS: 'Eine Weboberfläche im Stil eines Betriebssystems für den Zugriff auf die Dienste deines Servers.',
    'typed-linq': 'LINQ-ähnliche Erweiterungen für Array.prototype, vollständig typisiert in TypeScript.',
    MqttRemote: 'Einen Linux-Server über MQTT bereitstellen und steuern, gedacht für Home Assistant.',
    'HA-PrezziCarburante': 'Home-Assistant-Integration mit den Kraftstoffpreisen italienischer Tankstellen.',
    XCEM: 'Xiaomi Camera Effects Manager: erstelle Magisk-Module, die den Kamerasound ändern.',
    Invaders: 'Projekt für Betriebssysteme 1 (UniCa): ein Space Invaders in C mit ncurses.',
  },
}
