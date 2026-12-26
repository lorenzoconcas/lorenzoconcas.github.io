import type { Locale } from './it'
import { AUTOGARAGE_APK } from '../../data/flags'

export const fr: Locale = {
  ui: {
    'nav.theme': 'Changer de thème',
    'nav.lang': 'Langue',
    'card.explore': 'Découvrir',
    'card.privacy': 'Confidentialité',
    'card.support': 'Assistance',
    'card.icon': 'Icône {name}',
    'link.appStore': 'App Store',
    'link.apk': 'APK Android',
    'link.dmg': 'Télécharger pour macOS',
    'link.win': 'Télécharger pour Windows',
    'link.testflight': 'TestFlight',
    'link.webApp': "Ouvrir l'app web",
    'platform.androidSoon': 'Android bientôt',
    'project.code': 'Code',
    'project.site': 'Site',
    'app.features': 'Fonctionnalités',
    'app.notes': 'Informations et crédits',
    'app.screens': 'Captures d’écran de {name}',
    'app.prev': 'Captures précédentes',
    'app.next': 'Captures suivantes',
    'app.soon': 'Bientôt',
    'app.back': 'Toutes les apps',
    'app.backHome': 'Accueil',
    'app.version': 'Version {v}',
    'changelog.title': 'Historique des versions',
    'changelog.lead': 'Ce qui a changé dans MiniTV, version par version.',
    'changelog.apk': 'APK pour Android',
    'app.privacyHeading': 'Politique de confidentialité',
    'app.privacyUnavailable': 'Cette politique n’est pas encore disponible dans la langue du site.',
    'app.privacyLang': 'Langue',
    'support.title': 'Assistance',
    'support.body': 'Pour toute assistance concernant {name}, écrivez à {email}.',
    'support.reply': '',
    'store.ios': 'Télécharger sur l’App Store',
    'store.mac': 'Télécharger sur le Mac App Store',
    'store.apk': 'Télécharger l’APK Android',
    'store.dmg': 'Télécharger pour macOS',
    'store.win': 'Télécharger pour Windows',
    'store.testflight': 'Essayer sur TestFlight',
    'store.web': "Ouvrir l'app web",
    'extras.m3u': 'Voir un exemple de playlist M3U',
    'extras.json': 'Exemple de playlist JSON',
    'extras.tv': 'Exemples de playlists avec des chaînes de télévision',
    'extras.button': 'Playlists d’exemple',
    'playlists.title': 'MiniTV – Playlists d’exemple',
    'playlists.lead': 'Des playlists d’exemple avec des chaînes italiennes sont disponibles ici',
    'playlists.create': 'Créer votre playlist',
    'playlists.view': 'Voir',
    'playlists.save': 'Enregistrer',
    'playlists.copy': 'Copier le lien',
    'playlists.openIn': 'Ouvrir dans MiniTV',
    'playlists.ariaOpen': 'Ouvrir {file}',
    'playlists.ariaSave': 'Télécharger {file}',
    'playlists.ariaCopy': 'Copier le lien de {file}',
    'playlists.ariaOpenIn': 'Ouvrir {file} dans MiniTV',
    'playlists.errDownload': 'Impossible de télécharger le fichier pour le moment. Réessayez plus tard.',
    'playlists.copied': 'Lien copié dans le presse-papiers.',
    'playlists.other': 'Autres',
    'playlists.regional': 'Régionales',
    'notfound.title': 'Page introuvable – Lorenzo Concas',
    'notfound.text': 'Cette page n’existe pas.',
    'notfound.home': 'Retour à l’accueil',
    'footer.rights': '© {year} · Toutes les marques appartiennent à leurs propriétaires respectifs.',
    'footer.privacyOf': 'Confidentialité {name}',
    'footer.contacts': 'Contact',
  },
  apps: {
    stratos: {
      title: 'Stratos — Archive Manager',
      summary:
        'Un gestionnaire d’archives pour Mac : il ouvre les formats RAR, ZIP, 7Z et bien d’autres, montre ce qui prend de la place et extrait de façon maîtrisée.',
      lead: 'Stratos ouvre les archives, montre leur contenu et leur composition, les vérifie et extrait ce dont vous avez besoin.',
      features: [
        {
          title: 'De nombreux formats',
          text: 'RAR 4 et 5, ZIP, 7Z, TAR (également compressé), GZ, BZ2, XZ, ZST, ISO, CAB, LZH et images disque DMG. Le format est reconnu d’après le contenu.',
        },
        {
          title: 'La composition en un coup d’œil',
          text: 'Une arborescence, des colonnes triables et une bande proportionnelle au poids des dossiers et des fichiers. Lorsque le format l’indique, elle montre aussi ce qui reste après compression.',
        },
        {
          title: 'Extraction au choix',
          text: 'Toute l’archive ou seulement la sélection, même protégée par mot de passe. Pour les fichiers déjà présents, vous pouvez écraser, ignorer ou renommer.',
        },
        {
          title: 'Prudence avec les fichiers reçus',
          text: 'L’extraction se fait dans un dossier isolé, écarte les chemins qui mèneraient hors de la destination et conserve la quarantaine de macOS.',
        },
        {
          title: 'Aperçu avec la barre d’espace',
          text: 'Dans le Finder, vous pouvez parcourir le contenu des fichiers RAR, ZIP, 7Z, TAR, ISO, CAB et LZH sans ouvrir l’app.',
        },
      ],
      notes: [
        'L’app se télécharge depuis ce site sous forme d’image DMG, et non depuis le Mac App Store : elle est signée et notariée, et recherche les mises à jour si vous l’autorisez.',
        'Nécessite macOS 14 ou ultérieur, sur puce Apple ou Intel. L’app n’a pas encore été testée sur un Mac Intel ni sur macOS 14. L’interface est en italien.',
        'La création, la modification et la réparation concernent uniquement les archives RAR et nécessitent le programme « rar » de RARLAB, non inclus : téléchargez-le sur rarlab.com et importez-le dans les réglages. Il a sa propre licence. Pour macOS, RARLAB propose actuellement la version pour puce Apple.',
      ],
    },
    loom: {
      title: 'Loom – Client Git pour macOS, Windows, iPhone et iPad',
      summary:
        'Un client Git pour garder de nombreux dépôts en ordre : espaces de travail, dossiers, modifications, historique et fusions avec aperçu.',
      lead: 'Organisez vos dépôts en espaces de travail et dossiers, validez même bloc par bloc, parcourez l’historique et essayez une fusion avant de l’exécuter. Sur iPhone et iPad, elle est disponible sur l’App Store ; les versions macOS et Windows sont en bêta.',
      disclaimer: {
        title: 'Version bêta pour macOS et Windows',
        text: 'Les versions macOS et Windows sont encore en développement : certaines fonctions peuvent évoluer ou présenter des comportements inattendus. Certaines opérations, comme abandonner des modifications ou supprimer des fichiers et des branches, sont irréversibles : avant de les exécuter, conservez une copie de sauvegarde de vos données. L’application est fournie « en l’état », sans garantie. Dans les limites autorisées par la loi, l’auteur n’est pas responsable des pertes de données ou autres dommages liés à l’utilisation de l’application.',
      },
      features: [
        {
          title: 'Organisation des dépôts',
          text: 'Espaces de travail, dossiers imbriqués, favoris, étiquettes et dossiers intelligents. L’organisation reste dans l’app : les fichiers sur le disque ne sont ni déplacés ni supprimés.',
        },
        {
          title: 'Modifications et commits',
          text: 'Indexez des fichiers ou des blocs, validez et amendez, différences en ligne ou côte à côte.',
        },
        {
          title: 'Historique et branches',
          text: 'Graphe des commits, branches, tags, stashs, worktrees et dépôts distants, avec menus contextuels.',
        },
        {
          title: 'Fusion avec aperçu',
          text: 'La simulation se fait dans une copie isolée et signale les conflits avant d’appliquer les modifications au dépôt. Aucun push automatique.',
        },
        {
          title: 'Une identité par projet',
          text: 'Configurez des identités Git propres à chaque espace de travail, dossier ou dépôt.',
        },
        {
          title: 'Sur iPhone et iPad',
          text: 'Clonez en HTTPS et SSH, modifiez le code avec l’éditeur intégré, résolvez les conflits et validez. Les dépôts sont visibles dans l’app Fichiers.',
        },
      ],
      notes: [
        'iPhone et iPad : nécessite iOS ou iPadOS 15 ou ultérieur. L’app est payante sur l’App Store et intègre le moteur Git.',
        'macOS : nécessite macOS 12 ou ultérieur (Apple silicon ou Intel) et Git installé, par exemple via les outils en ligne de commande de Xcode. La version macOS est signée avec un certificat Developer ID et notariée par Apple.',
        'Windows : nécessite Windows 10 ou 11 et Git for Windows installé. Le programme d’installation n’est pas signé : si SmartScreen le bloque, choisissez « Informations complémentaires » puis « Exécuter quand même ».',
        'Langues : italien et anglais.',
        'Mises à jour : l’app vérifie sur lorenzoconcas.it si une nouvelle version est disponible ; vous pouvez le désactiver dans les réglages.',
      ],
    },
    photonium: {
      title: 'Photonium – Astrophotographie et empilement pour iPhone et iPad',
      summary: 'Étoiles, Voie lactée, Lune et macro : photographiez en rafale, empilez et développez sur le téléphone.',
      lead: 'Une chambre noire pour le ciel nocturne et la macro : elle prend une série de photos, les aligne, les empile et vous laisse développer le résultat, le tout sur le téléphone.',
      features: [
        {
          title: 'Prise de vue en séquence',
          text: 'Contrôle manuel ou automatique de l’exposition, des ISO, de la mise au point et de la balance des blancs, en RAW et, sur les modèles compatibles, ProRAW.',
        },
        {
          title: 'Empilement d’images',
          text: 'Alignement automatique, tri selon la qualité, sigma clipping et calibration avec darks, flats et bias.',
        },
        { title: 'Macro', text: 'Focus stacking : plusieurs plans de netteté en une seule image.' },
        {
          title: 'Traitement des images',
          text: 'Dégradés et pollution lumineuse, couleur des étoiles, bruit et netteté ; export en TIFF, FITS, JPEG, PNG et HEIF.',
        },
        { title: 'Carte du ciel', text: 'Phase de la Lune, crépuscules, planètes et carte du ciel, même hors ligne.' },
        {
          title: 'Mode nocturne',
          text: 'Toute l’interface en rouge, pour préserver l’adaptation des yeux à l’obscurité.',
        },
      ],
      notes: [
        'Bientôt sur l’App Store pour iPhone et iPad avec iOS 18 ou ultérieur. L’application est en italien.',
        'La pose maximale d’une photo est celle qu’iOS accorde aux applications : le temps long s’obtient en empilant plusieurs photos, le téléphone posé sur un support stable.',
      ],
    },
    autogarage: {
      title: AUTOGARAGE_APK
        ? 'AutoGarage – Votre voiture sur iPhone, iPad et Android'
        : 'AutoGarage – Votre voiture sur iPhone et iPad',
      summary:
        'Votre voiture sur le téléphone : autonomie, verrouillage, pneus, position et commandes à distance, grâce aux connecteurs. Aucun serveur géré par le développeur.',
      lead: 'Un garage personnel pour vos voitures, avec une interface qui prend la couleur de la carrosserie. Elle se relie aux services en ligne grâce aux connecteurs que vous importez ; les autres véhicules s’ajoutent en saisissant leurs données manuellement.',
      features: [
        {
          title: 'D’un coup d’œil',
          text: 'Autonomie, carburant et verrouillage, avec des boutons et des cartes personnalisables et réorganisables.',
        },
        {
          title: 'Connecteurs',
          text: 'Des fichiers qui décrivent la connexion aux services en ligne d’un véhicule. Avant d’en importer un, vous voyez avec quels domaines il communiquera. Explorez les fonctionnalités avec un véhicule de démonstration.',
        },
        {
          title: 'Commandes à distance',
          text: 'Verrouillez et déverrouillez les portes, démarrez le moteur, réglez la climatisation et faites klaxonner le véhicule pour le retrouver, selon ce que proposent le connecteur et le véhicule. Le déverrouillage et le démarrage demandent Face ID, l’empreinte ou le code.',
        },
        {
          title: 'Widgets',
          text: 'Sur l’écran d’accueil : état de la voiture, commandes à distance et données de l’adaptateur OBD, pour la voiture choisie.',
        },
        {
          title: 'État du véhicule',
          text: 'Pression des pneus, huile, voyants et kilométrage, si le véhicule les communique.',
        },
        { title: 'Position du véhicule', text: 'La position sur la carte et l’itinéraire pour la rejoindre.' },
        {
          title: 'Diagnostic',
          text: 'Avec un adaptateur OBD Wi-Fi ou Bluetooth LE : données en direct et graphiques, défauts du calculateur moteur et filtre à particules.',
        },
        {
          title: 'Vue 3D',
          text: 'Certains modèles se téléchargent en 3D : faites tourner le véhicule, consultez les pressions, ouvrez les portes, allumez les phares et les clignotants.',
        },
        {
          title: 'Gestion manuelle',
          text: 'Photo, kilométrage, échéances d’assurance, de taxe, de contrôle technique et d’entretien.',
        },
        {
          title: 'Carburant et pleins',
          text: 'Les prix des stations proches en Italie et le journal de vos pleins, avec dépense et consommation.',
        },
        {
          title: 'Transfert entre appareils',
          text: 'Transférez comptes et véhicules entre appareils avec un code QR et une connexion au réseau local.',
        },
      ],
      notes: [
        'Sur l’App Store pour iPhone et iPad avec iOS 15 ou ultérieur ; les widgets demandent iOS 17. L’application est en italien, anglais, français, allemand et espagnol.',
        'Pour lire et commander une voiture, il faut un connecteur, choisi et importé par la personne qui utilise l’application. Les connecteurs écrits par d’autres ne sont pas contrôlés par le développeur.',
        'Application indépendante, sans affiliation ni approbation d’aucun constructeur automobile ; les marques appartiennent à leurs propriétaires.',
        ...(AUTOGARAGE_APK
          ? [
              'Pour Android, la version 4.0 est disponible en fichier APK (hors Play Store), pour les téléphones 64 bits : autorisez l’installation depuis cette source quand Android le demande. Comme sur iPhone, elle se relie aux services en ligne par des connecteurs.',
            ]
          : []),
        'Cartes © OpenStreetMap. Modèles 3D : Ddiaz Design (sketchfab.com/ddiaz-design), CC BY-NC-SA 4.0 ; Nieve5677 (sketchfab.com), CC BY 4.0 ; Zifir3D (BlendKit). Les modèles ont été modifiés.',
      ],
    },
    eldercare: {
      title: 'ElderCare : documents et dépenses',
      summary:
        'Documents, dépenses, échéances, médicaments et soins d’une personne âgée, bien rangés pour les proches qui s’en occupent.',
      lead: 'Gardez en ordre les documents, dépenses, échéances, médicaments et soins d’un proche âgé, sur iPhone, iPad et Mac.',
      features: [
        {
          title: 'Documents bien rangés',
          text: 'Numérisez, photographiez ou importez : le texte est lu sur l’appareil et propose montant, date et fournisseur. Les pièces d’identité restent à portée de main.',
        },
        {
          title: 'Médicaments et soins',
          text: 'Horaires, prises, stock avec estimation de sa fin, soins quotidiens et mesures avec graphique.',
        },
        {
          title: 'Dépenses et échéances',
          text: 'Totaux du mois et de l’année, import de relevés en CSV, bilan en PDF, dépenses de santé pour la déclaration italienne, calendrier et rappels.',
        },
        { title: 'Message au médecin', text: 'La demande d’ordonnance est déjà rédigée : relisez-la et envoyez-la.' },
        {
          title: 'Identité depuis le document',
          text: 'Nom, date de naissance et code fiscal italien lus sur la carte, sur l’appareil.',
        },
        {
          title: 'Données sur l’appareil et dans iCloud',
          text: 'Les données sont conservées sur l’appareil et dans votre iCloud. L’app ne nécessite aucun compte et ne comporte ni publicité ni suivi.',
        },
      ],
      notes: [
        'Nécessite iOS 26, iPadOS 26 ou macOS 26. L’app est en italien.',
        'Gratuite. ElderCare Pro est un achat unique, partageable en famille : Apple Intelligence pour lire et expliquer les documents, questions sur vos données, rapports et partage avec les proches. Prix de lancement 5,99 € jusqu’au 28 février 2027, puis 9,99 €.',
        'Les fonctions Apple Intelligence exigent un appareil compatible. ElderCare ne fournit pas de conseils médicaux, fiscaux ou juridiques.',
      ],
    },
    travelbuddy: {
      title: 'TravelBuddy : carte et documents',
      summary:
        'Voyages, billets, documents et souvenirs dans une seule app, même hors ligne, avec la carte des pays visités.',
      lead: 'Préparez vos voyages, gardez billets et documents à portée de main et grattez sur la carte les pays visités. Sans compte ni publicité.',
      features: [
        {
          title: 'Voyages, jours et étapes',
          text: 'Programme, lieux, dépenses, listes, calendrier et rappels pour chaque voyage.',
        },
        {
          title: 'Billets et documents',
          text: 'PDF, photos, numérisations et cartes Wallet : le texte est lu sur l’appareil et l’on peut chercher dans les documents.',
        },
        {
          title: 'Pendant le voyage',
          text: 'Ce qui se passe maintenant et ensuite, météo, widgets et compte à rebours du départ.',
        },
        {
          title: 'Carte des pays visités',
          text: 'Une carte du monde à gratter, avec souvenirs, récapitulatif et statistiques.',
        },
      ],
      notes: [
        'Disponible sur l’App Store pour iPhone et iPad avec iOS 18 ou ultérieur. Interface en italien et en anglais.',
        'Gratuite jusqu’à 3 voyages. TravelBuddy Pro est un achat unique, sans abonnement : en promotion à 9,99 € jusqu’au 31 janvier 2027.',
      ],
    },
    minitv: {
      title: 'MiniTV – Lecteur de radio et de vidéo en streaming pour iOS, macOS, tvOS et Android',
      summary:
        'Un lecteur léger pour la radio et la vidéo en streaming. Ajoutez vos playlists et organisez les chaînes dans une grille claire et rapide.',
      lead: 'Ajoutez vos playlists M3U/M3U8 ou JSON, organisez les chaînes à votre façon et regardez en toute fluidité avec une interface claire et rapide.',
      features: [
        {
          title: 'Import facile',
          text: 'Prise en charge des URL distantes et des fichiers locaux. Reconnaît le M3U/M3U8 et le format JSON.',
        },
        {
          title: 'Lecture stable',
          text: 'Lecteur système avec VLC en solution de repli automatique sur iPhone, iPad et Mac ; sur Android, ExoPlayer avec HLS et DASH, Picture-in-Picture et Google Cast.',
        },
        {
          title: 'Vos chaînes, à votre façon',
          text: 'Cartes avec logos et couleurs, tri alphabétique, manuel ou par groupe ; vous pouvez personnaliser ou masquer chaque chaîne.',
        },
      ],
      notes: [
        'Remarque : l’app n’inclut aucune chaîne préinstallée. N’utilisez que des sources dont vous détenez les droits de visionnage/redistribution.',
        'Android : l’app s’installe à partir du fichier APK (elle n’est pas sur le Play Store). Après le téléchargement, autorisez l’installation depuis cette source lorsque Android vous le demande, puis ouvrez le fichier. Pour diffuser sur un téléviseur, utilisez Google Cast.',
      ],
    },
    racemap: {
      title: 'RaceMap – Calendrier, circuits et classements pour iPhone, iPad et Apple Watch',
      summary:
        'Calendrier, circuits, classements et Live Activities pour suivre chaque week-end de course. Aussi sur Apple Watch.',
      lead: 'Votre week-end de course toujours à portée de main : compte à rebours, Live Activities, widgets, rappels pour chaque session, fiches des circuits et classements mis à jour après chaque course.',
      features: [
        {
          title: 'La prochaine course en un coup d’œil',
          text: 'Compte à rebours jusqu’à la prochaine session et programme complet du week-end dans votre fuseau horaire.',
        },
        {
          title: 'Live Activities et Dynamic Island',
          text: 'Suivez une session depuis l’écran verrouillé ou la Dynamic Island, avec compte à rebours et progression (iPhone).',
        },
        {
          title: 'Widgets',
          text: 'Prochaine session, classement des pilotes, classement des constructeurs et carte de la course, aussi sur l’écran verrouillé.',
        },
        {
          title: 'Rappels et Calendrier',
          text: 'Une alerte 15 minutes avant chaque session et l’ajout du week-end au Calendrier d’une simple pression.',
        },
        {
          title: 'Fiches des circuits',
          text: 'Tracé animé, virages, tours, records du tour et vue satellite 3D. Les tracés fonctionnent aussi hors ligne.',
        },
        {
          title: 'Classements et statistiques',
          text: 'Pilotes et constructeurs aux couleurs des écuries, graphiques des points pour chaque pilote et équipe, et vos favoris.',
        },
        {
          title: 'Apple Watch',
          text: 'Calendrier, classements et détail de la course directement depuis votre poignet.',
        },
      ],
      notes: [
        'Remarque : l’app est indépendante et n’est ni affiliée, ni approuvée, ni parrainée par la Formule 1, la FIA ou les écuries ; les marques appartiennent à leurs propriétaires respectifs. Elle n’affiche ni télémétrie ni temps en direct : les résultats et classements sont mis à jour après les sessions.',
        'Données de course d’Ergast via Jolpica (licence CC BY-NC-SA 4.0, usage non commercial) ; tracés du projet f1-circuits (licence MIT) ; photos des pilotes de Wikimedia Commons sous leurs licences respectives, mentionnées dans Info > Crédits et licences.',
      ],
    },
    curalink: {
      title: 'CuraLink – Communiquez avec votre médecin',
      summary:
        'Préparez en quelques secondes vos demandes de médicaments et de traitements à envoyer à votre médecin. Vos données restent sur l’appareil.',
      lead: 'CuraLink vous aide à préparer des messages à envoyer à votre médecin au sujet de médicaments et de traitements, en gardant toutes les données exclusivement sur l’appareil.',
      features: [
        {
          title: 'Des messages prêts en quelques secondes',
          text: 'Organisez vos médicaments et préparez facilement des demandes à envoyer à votre médecin.',
        },
        { title: 'Données sur l’appareil', text: 'Toutes les données sont enregistrées exclusivement sur l’appareil.' },
        {
          title: 'Envoi avec vos apps préférées',
          text: 'CuraLink prépare le message et l’envoie via les apps de messagerie ou d’e-mail déjà présentes sur l’appareil.',
        },
      ],
      notes: [
        'Remarque : CuraLink ne fournit ni conseils médicaux, ni diagnostics, ni prescriptions. L’app aide uniquement à préparer des messages destinés à votre propre médecin.',
      ],
    },
    'spese-immobili': {
      title: 'Spese Immobili – Dépenses et quotes-parts de biens en copropriété',
      summary:
        'Dépenses, quotes-parts et vente de biens en copropriété : qui a payé, qui doit quoi à qui et comment partager le produit.',
      lead: 'Dépenses, quotes-parts et vente de biens en copropriété : qui a payé, combien revient à chaque propriétaire et comment répartir le prix de vente entre les propriétaires.',
      features: [
        {
          title: 'Fonctionne sans compte',
          text: 'Sans connexion, vos données restent exclusivement sur votre appareil.',
        },
        {
          title: 'Synchronisation et partage facultatifs',
          text: 'Avec la connexion Google ou Apple, vous pouvez utiliser plusieurs appareils et partager un logement avec d’autres personnes, en modification ou en lecture seule.',
        },
        {
          title: 'Export et suppression des données',
          text: 'Vous pouvez exporter vos données et, depuis l’app, supprimer votre compte avec toutes les données dans le cloud.',
        },
      ],
      notes: [
        'Bientôt disponible aussi pour Android.',
        'Remarque : les calculs sont indicatifs et ne constituent pas un conseil juridique, fiscal ou professionnel.',
      ],
    },
  },
  projects: {
    HSB: 'Http Server Boxed : une petite bibliothèque C# qui inclut un serveur web complet.',
    GeniaLogic:
      'Créez, explorez et conservez des arbres généalogiques complexes, avec les données enregistrées localement dans le navigateur.',
    'samsung-m2020-printer-app':
      'Pilote pour les imprimantes laser Samsung M2020 uniquement USB : il les transforme en imprimantes AirPrint, utilisables depuis Mac, iPhone, iPad, Linux et Windows sans installer de pilote. Basé sur PAPPL et SpliX.',
    berryOS: 'Une interface web façon système d’exploitation pour accéder aux services de votre serveur.',
    'typed-linq': 'Extensions de style LINQ pour Array.prototype, entièrement typées en TypeScript.',
    MqttRemote: 'Exposez et pilotez un serveur Linux via MQTT, conçu pour Home Assistant.',
    'HA-PrezziCarburante': 'Intégration Home Assistant avec les prix des carburants des stations italiennes.',
    XCEM: 'Xiaomi Camera Effects Manager : créez des modules Magisk qui changent le son de l’appareil photo.',
    Invaders: 'Projet de Systèmes d’exploitation 1 (UniCa) : un Space Invaders en C avec ncurses.',
  },
}
