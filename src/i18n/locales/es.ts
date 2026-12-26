import type { Locale } from './it'
import { AUTOGARAGE_APK } from '../../data/flags'

export const es: Locale = {
  ui: {
    'nav.theme': 'Cambiar tema',
    'nav.lang': 'Idioma',
    'card.explore': 'Explorar',
    'card.privacy': 'Privacidad',
    'card.support': 'Soporte',
    'card.icon': 'Icono de {name}',
    'link.appStore': 'App Store',
    'link.apk': 'APK de Android',
    'link.dmg': 'Descargar para macOS',
    'link.win': 'Descargar para Windows',
    'link.testflight': 'TestFlight',
    'link.webApp': 'Abrir la app web',
    'platform.androidSoon': 'Android próximamente',
    'project.code': 'Código',
    'project.site': 'Sitio',
    'app.features': 'Funciones',
    'app.notes': 'Información y créditos',
    'app.screens': 'Capturas de {name}',
    'app.prev': 'Capturas anteriores',
    'app.next': 'Capturas siguientes',
    'app.soon': 'Próximamente',
    'app.back': 'Todas las apps',
    'app.backHome': 'Inicio',
    'app.version': 'Versión {v}',
    'changelog.title': 'Historial de versiones',
    'changelog.lead': 'Qué ha cambiado en MiniTV, versión a versión.',
    'changelog.apk': 'APK para Android',
    'app.privacyHeading': 'Política de privacidad',
    'app.privacyUnavailable': 'Esta política aún no está disponible en el idioma del sitio.',
    'app.privacyLang': 'Idioma',
    'support.title': 'Soporte',
    'support.body': 'Para recibir ayuda con {name}, escribe a {email}.',
    'support.reply': '',
    'store.ios': 'Descargar en App Store',
    'store.mac': 'Descargar en Mac App Store',
    'store.apk': 'Descargar el APK de Android',
    'store.dmg': 'Descargar para macOS',
    'store.win': 'Descargar para Windows',
    'store.testflight': 'Pruébala en TestFlight',
    'store.web': 'Abrir la app web',
    'extras.m3u': 'Ver un ejemplo de lista M3U',
    'extras.json': 'Ejemplo de lista JSON',
    'extras.tv': 'Ejemplos de listas con canales de televisión',
    'extras.button': 'Listas de ejemplo',
    'playlists.title': 'MiniTV – Listas de ejemplo',
    'playlists.lead': 'Aquí hay disponibles listas de ejemplo con canales italianos',
    'playlists.create': 'Crea tu lista',
    'playlists.view': 'Ver',
    'playlists.save': 'Guardar',
    'playlists.copy': 'Copiar enlace',
    'playlists.openIn': 'Abrir en MiniTV',
    'playlists.ariaOpen': 'Abrir {file}',
    'playlists.ariaSave': 'Descargar {file}',
    'playlists.ariaCopy': 'Copiar enlace de {file}',
    'playlists.ariaOpenIn': 'Abrir {file} en MiniTV',
    'playlists.errDownload': 'No se puede descargar el archivo en este momento. Inténtalo de nuevo más tarde.',
    'playlists.copied': 'Enlace copiado al portapapeles.',
    'playlists.other': 'Otros',
    'playlists.regional': 'Regionales',
    'notfound.title': 'Página no encontrada – Lorenzo Concas',
    'notfound.text': 'Esta página no existe.',
    'notfound.home': 'Volver al inicio',
    'footer.rights': '© {year} · Todas las marcas pertenecen a sus respectivos propietarios.',
    'footer.privacyOf': 'Privacidad de {name}',
    'footer.contacts': 'Contacto',
  },
  apps: {
    stratos: {
      title: 'Stratos — Archive Manager',
      summary:
        'Un gestor de archivos comprimidos para Mac: abre RAR, ZIP, 7Z y muchos otros formatos, muestra qué ocupa espacio y extrae de forma controlada.',
      lead: 'Stratos abre archivos comprimidos, muestra su contenido y su composición, los verifica y extrae lo que necesitas.',
      features: [
        {
          title: 'Muchos formatos',
          text: 'RAR 4 y 5, ZIP, 7Z, TAR (también comprimido), GZ, BZ2, XZ, ZST, ISO, CAB, LZH e imágenes de disco DMG. El formato se reconoce por el contenido.',
        },
        {
          title: 'La composición de un vistazo',
          text: 'Árbol, columnas ordenables y una franja proporcional al peso de carpetas y archivos. Si el formato lo indica, muestra también cuánto queda tras la compresión.',
        },
        {
          title: 'Extrae lo que quieras',
          text: 'Todo el archivo o solo la selección, también si está protegido con contraseña. Con los archivos que ya existen puedes sobrescribir, omitir o cambiar el nombre.',
        },
        {
          title: 'Cautela con los archivos recibidos',
          text: 'La extracción se hace en una carpeta aislada, descarta las rutas que llevarían fuera del destino y conserva la cuarentena de macOS.',
        },
        {
          title: 'Vista previa con la barra espaciadora',
          text: 'En el Finder puedes recorrer el contenido de RAR, ZIP, 7Z, TAR, ISO, CAB y LZH sin abrir la app.',
        },
      ],
      notes: [
        'Se descarga desde esta web como imagen DMG, no desde el Mac App Store: está firmada y notarizada, y busca actualizaciones si lo permites.',
        'Requiere macOS 14 o posterior, con chip de Apple o Intel. Todavía no se ha probado en un Mac Intel ni en macOS 14. La interfaz está en italiano.',
        'La creación, modificación y reparación son solo para archivos RAR y requieren el programa «rar» de RARLAB, no incluido: se descarga de rarlab.com, se importa desde Ajustes y tiene su propia licencia. Para macOS, RARLAB ofrece actualmente la versión para chip de Apple.',
      ],
    },
    loom: {
      title: 'Loom – Cliente Git para macOS, Windows, iPhone y iPad',
      summary:
        'Un cliente Git para mantener en orden muchos repositorios: espacios de trabajo, carpetas, cambios, historial y merges con vista previa.',
      lead: 'Organiza tus repositorios en espacios de trabajo y carpetas, haz commit incluso por bloques, recorre el historial y prueba un merge antes de ejecutarlo. En iPhone y iPad está disponible en el App Store; las versiones para macOS y Windows están en beta.',
      disclaimer: {
        title: 'Versión beta para macOS y Windows',
        text: 'Las versiones para macOS y Windows siguen en desarrollo: algunas funciones pueden cambiar o comportarse de forma inesperada. Algunas operaciones, como descartar cambios o eliminar archivos y ramas, no se pueden deshacer: antes de ejecutarlas, guarda una copia de seguridad de tus datos. La app se ofrece «tal cual», sin garantías. En la medida en que la ley lo permita, el autor no responde de pérdidas de datos ni de otros daños derivados del uso de la app.',
      },
      features: [
        {
          title: 'Organización de los repositorios',
          text: 'Espacios de trabajo, carpetas anidadas, favoritos, etiquetas y carpetas inteligentes. La organización vive solo en la app: los archivos del disco no se mueven ni se borran.',
        },
        {
          title: 'Cambios y commits',
          text: 'Prepara archivos o bloques sueltos, haz commit y amend, diferencias en línea o en paralelo.',
        },
        {
          title: 'Historial y ramas',
          text: 'Grafo de commits, ramas, etiquetas, stashes, worktrees y remotos, con menús contextuales.',
        },
        {
          title: 'Merge con vista previa',
          text: 'La simulación se hace en una copia aislada y avisa de los conflictos antes de aplicar los cambios al repositorio. Sin push automático.',
        },
        {
          title: 'Identidad por proyecto',
          text: 'Configura identidades de Git específicas para cada espacio de trabajo, carpeta o repositorio.',
        },
        {
          title: 'En iPhone y iPad',
          text: 'Clona por HTTPS y SSH, edita el código con el editor integrado, resuelve conflictos y haz commit. Los repositorios se ven en la app Archivos.',
        },
      ],
      notes: [
        'iPhone y iPad: requiere iOS o iPadOS 15 o posterior. La app es de pago en el App Store e incluye el motor Git.',
        'macOS: requiere macOS 12 o posterior (Apple silicon o Intel) y Git instalado, por ejemplo mediante las herramientas de línea de comandos de Xcode. La versión para macOS está firmada con un certificado Developer ID y notarizada por Apple.',
        'Windows: requiere Windows 10 u 11 y Git for Windows instalado. El instalador no está firmado: si SmartScreen lo bloquea, elige «Más información» y después «Ejecutar de todas formas».',
        'Idiomas: italiano e inglés.',
        'Actualizaciones: la app comprueba en lorenzoconcas.it si hay una versión nueva; se puede desactivar en los ajustes.',
      ],
    },
    photonium: {
      title: 'Photonium – Astrofotografía y apilado para iPhone y iPad',
      summary: 'Estrellas, Vía Láctea, Luna y macro: dispara en secuencia, apila y revela en el teléfono.',
      lead: 'Un cuarto oscuro para el cielo nocturno y la macro: toma una serie de fotos, las alinea, las apila y te deja revelar el resultado, todo en el teléfono.',
      features: [
        {
          title: 'Disparo en secuencia',
          text: 'Control manual o automático de exposición, ISO, enfoque y balance de blancos, en RAW y, en los modelos que lo ofrecen, ProRAW.',
        },
        {
          title: 'Apilado de imágenes',
          text: 'Alineación automática, selección por calidad, sigma clipping y calibración con darks, flats y bias.',
        },
        { title: 'Macro', text: 'Apilado de enfoque: varios planos de enfoque en una sola imagen nítida.' },
        {
          title: 'Procesado de imágenes',
          text: 'Degradados y contaminación lumínica, color de las estrellas, ruido y nitidez; exporta en TIFF, FITS, JPEG, PNG y HEIF.',
        },
        { title: 'Mapa del cielo', text: 'Fase lunar, crepúsculos, planetas y mapa del cielo, incluso sin conexión.' },
        {
          title: 'Modo nocturno',
          text: 'Toda la interfaz en rojo, para preservar la adaptación de los ojos a la oscuridad.',
        },
      ],
      notes: [
        'Próximamente en el App Store para iPhone y iPad con iOS 18 o posterior. La app está en italiano.',
        'La exposición máxima de una foto es la que iOS permite a las apps: el tiempo largo se consigue apilando muchas fotos, con el teléfono sobre un apoyo estable.',
      ],
    },
    autogarage: {
      title: AUTOGARAGE_APK
        ? 'AutoGarage – Tu coche en iPhone, iPad y Android'
        : 'AutoGarage – Tu coche en iPhone y iPad',
      summary:
        'Tu coche en el teléfono: autonomía, cierre, neumáticos, posición y órdenes a distancia, mediante conectores. Sin servidores gestionados por el desarrollador.',
      lead: 'Un garaje personal para tus coches, con una interfaz que toma el color de la carrocería. Se conecta a los servicios en línea mediante los conectores que importas; los demás vehículos se añaden introduciendo sus datos manualmente.',
      features: [
        {
          title: 'De un vistazo',
          text: 'Autonomía, combustible y cierre, con botones y tarjetas que puedes personalizar y reordenar.',
        },
        {
          title: 'Conectores',
          text: 'Archivos que describen la conexión con los servicios en línea de un vehículo. Antes de importar uno ves con qué dominios se comunicará. Descubre las funciones con un vehículo de demostración.',
        },
        {
          title: 'Órdenes a distancia',
          text: 'Cierra y abre las puertas, arranca el motor, ajusta el climatizador y haz sonar el vehículo para encontrarlo, según lo que admitan el conector y el vehículo. Abrir y arrancar piden Face ID, huella o código.',
        },
        {
          title: 'Widgets',
          text: 'En la pantalla de inicio: estado del coche, órdenes a distancia y datos del adaptador OBD, del coche que elijas.',
        },
        {
          title: 'Estado del vehículo',
          text: 'Presión de los neumáticos, aceite, testigos y kilometraje, si el vehículo los comunica.',
        },
        { title: 'Posición del vehículo', text: 'La posición en el mapa y las indicaciones para llegar.' },
        {
          title: 'Diagnóstico',
          text: 'Con un adaptador OBD Wi-Fi o Bluetooth LE: datos en directo y gráficas, errores de la centralita del motor y filtro de partículas.',
        },
        {
          title: 'Vista 3D',
          text: 'Algunos modelos se descargan en 3D: gira el vehículo, consulta las presiones, abre las puertas y enciende faros e intermitentes.',
        },
        {
          title: 'Gestión manual',
          text: 'Foto, kilómetros y vencimientos de seguro, impuesto, inspección y revisión.',
        },
        {
          title: 'Combustible y repostajes',
          text: 'Los precios de las gasolineras cercanas en Italia y el registro de tus repostajes, con gasto y consumo.',
        },
        {
          title: 'Traspaso entre dispositivos',
          text: 'Traspasa cuentas y vehículos entre dispositivos con un código QR y una conexión de red local.',
        },
      ],
      notes: [
        'En App Store para iPhone y iPad con iOS 15 o posterior; los widgets requieren iOS 17. La app está en italiano, inglés, francés, alemán y español.',
        'Para leer y controlar un coche hace falta un conector, elegido e importado por quien usa la app. El desarrollador no revisa los conectores escritos por otras personas.',
        'App independiente, sin afiliación ni aprobación de ningún fabricante de automóviles; las marcas pertenecen a sus propietarios.',
        ...(AUTOGARAGE_APK
          ? [
              'Para Android está disponible la versión 4.0 como archivo APK (no está en Play Store), para teléfonos de 64 bits: permite la instalación desde esta fuente cuando Android lo pida. Como en el iPhone, se conecta a los servicios en línea mediante conectores.',
            ]
          : []),
        'Mapas © OpenStreetMap. Modelos 3D: Ddiaz Design (sketchfab.com/ddiaz-design), CC BY-NC-SA 4.0; Nieve5677 (sketchfab.com), CC BY 4.0; Zifir3D (BlendKit). Los modelos se han modificado.',
      ],
    },
    eldercare: {
      title: 'ElderCare: documentos y gastos',
      summary:
        'Documentos, gastos, plazos, medicamentos y cuidados de una persona mayor, en orden para los familiares que se ocupan de ella.',
      lead: 'Ten en orden documentos, gastos, plazos, medicamentos y cuidados de un familiar mayor, en iPhone, iPad y Mac.',
      features: [
        {
          title: 'Documentos en orden',
          text: 'Escanea, fotografía o importa: el texto se lee en el dispositivo y propone importe, fecha y proveedor. Los documentos de identidad quedan a mano.',
        },
        {
          title: 'Medicamentos y cuidados',
          text: 'Horarios, dosis tomadas, existencias con una estimación de cuándo se acaban, cuidados diarios y mediciones con gráfico.',
        },
        {
          title: 'Gastos y plazos',
          text: 'Totales del mes y del año, importación del extracto en CSV, informe en PDF, gastos sanitarios para la declaración italiana, calendario y recordatorios.',
        },
        { title: 'Mensaje al médico', text: 'La petición de receta ya está escrita: la revisas y la envías.' },
        {
          title: 'Datos desde el documento',
          text: 'Nombre, fecha de nacimiento y código fiscal italiano leídos del documento, en el dispositivo.',
        },
        {
          title: 'Datos en el dispositivo y en iCloud',
          text: 'Los datos se conservan en el dispositivo y en tu iCloud. La app no requiere cuenta y no incluye publicidad ni rastreo.',
        },
      ],
      notes: [
        'Requiere iOS 26, iPadOS 26 o macOS 26. La app está en italiano.',
        'Gratis. ElderCare Pro es una compra única, compartible «En familia»: Apple Intelligence para leer y explicar documentos, preguntas sobre tus datos, informes y uso compartido con familiares. Precio de lanzamiento 5,99 € hasta el 28 de febrero de 2027, después 9,99 €.',
        'Las funciones con Apple Intelligence requieren un dispositivo compatible. ElderCare no ofrece consejos médicos, fiscales ni legales.',
      ],
    },
    travelbuddy: {
      title: 'TravelBuddy: mapa y documentos',
      summary:
        'Viajes, billetes, documentos y recuerdos en una sola app, también sin conexión, con el mapa de los países visitados.',
      lead: 'Planifica tus viajes, ten a mano billetes y documentos y rasca en el mapa los países que has visitado. Sin cuenta ni publicidad.',
      features: [
        {
          title: 'Viajes con días y paradas',
          text: 'Plan, lugares, gastos, listas, calendario y recordatorios para cada viaje.',
        },
        {
          title: 'Billetes y documentos',
          text: 'PDF, fotos, escaneos y pases de Wallet: el texto se lee en el dispositivo y se puede buscar en los documentos.',
        },
        {
          title: 'Durante el viaje',
          text: 'Qué pasa ahora y qué viene después, el tiempo, widgets y cuenta atrás de la salida.',
        },
        { title: 'Mapa de países visitados', text: 'Un mapamundi para rascar, con recuerdos, resumen y estadísticas.' },
      ],
      notes: [
        'Disponible en el App Store para iPhone y iPad con iOS 18 o posterior. Interfaz en italiano e inglés.',
        'Gratis hasta 3 viajes. TravelBuddy Pro es una compra única, sin suscripción: en oferta por 9,99 € hasta el 31 de enero de 2027.',
      ],
    },
    minitv: {
      title: 'MiniTV – Reproductor de radio y vídeo en streaming para iOS, macOS, tvOS y Android',
      summary:
        'Un reproductor ligero para radio y vídeo en streaming. Añade tus listas y organiza los canales en una cuadrícula limpia y rápida.',
      lead: 'Añade tus listas M3U/M3U8 o JSON, organiza los canales a tu manera y disfruta de una reproducción fluida con una interfaz limpia y rápida.',
      features: [
        {
          title: 'Importación sencilla',
          text: 'Compatible con URL remotas y archivos locales. Reconoce M3U/M3U8 y el formato JSON.',
        },
        {
          title: 'Reproducción estable',
          text: 'Reproductor del sistema con VLC como alternativa automática en iPhone, iPad y Mac; en Android, ExoPlayer con HLS y DASH, imagen en imagen y Google Cast.',
        },
        {
          title: 'Los canales a tu manera',
          text: 'Tarjetas con logotipo y colores, orden alfabético, manual o por grupo; puedes personalizar u ocultar cada canal.',
        },
      ],
      notes: [
        'Nota: la app no incluye canales preinstalados. Usa solo fuentes de las que tengas los derechos de visualización/redistribución.',
        'Android: la app se instala desde el archivo APK (no está en Play Store). Tras la descarga, permite la instalación desde esta fuente cuando Android lo pida y abre el archivo. Para emitir en un televisor usa Google Cast.',
      ],
    },
    racemap: {
      title: 'RaceMap – Calendario, circuitos y clasificaciones para iPhone, iPad y Apple Watch',
      summary:
        'Calendario, circuitos, clasificaciones y Live Activities para seguir cada fin de semana de carreras. También en Apple Watch.',
      lead: 'Tu fin de semana de carreras siempre a mano: cuenta atrás, Live Activities, widgets, recordatorios para cada sesión, fichas de los circuitos y clasificaciones actualizadas tras cada carrera.',
      features: [
        {
          title: 'La próxima carrera de un vistazo',
          text: 'Cuenta atrás hasta la próxima sesión y programa completo del fin de semana en tu zona horaria.',
        },
        {
          title: 'Live Activities y Dynamic Island',
          text: 'Sigue una sesión desde la pantalla de bloqueo o la Dynamic Island, con cuenta atrás y progreso (iPhone).',
        },
        {
          title: 'Widgets',
          text: 'Próxima sesión, clasificación de pilotos, clasificación de constructores y mapa de la carrera, también en la pantalla de bloqueo.',
        },
        {
          title: 'Recordatorios y Calendario',
          text: 'Un aviso 15 minutos antes de cada sesión y la posibilidad de añadir el fin de semana al Calendario con un toque.',
        },
        {
          title: 'Fichas de los circuitos',
          text: 'Trazado animado, curvas, vueltas, récords de vuelta y vista satélite 3D. Los trazados funcionan también sin conexión.',
        },
        {
          title: 'Clasificaciones y estadísticas',
          text: 'Pilotos y constructores con los colores de los equipos, gráficos de puntos de cada piloto y equipo, y tus favoritos.',
        },
        {
          title: 'Apple Watch',
          text: 'Calendario, clasificaciones y detalle de la carrera directamente desde la muñeca.',
        },
      ],
      notes: [
        'Nota: la app es independiente y no está afiliada, aprobada ni patrocinada por la Fórmula 1, la FIA ni los equipos; las marcas pertenecen a sus respectivos propietarios. No muestra telemetría ni tiempos en directo: los resultados y las clasificaciones se actualizan después de las sesiones.',
        'Datos de carrera de Ergast a través de Jolpica (licencia CC BY-NC-SA 4.0, uso no comercial); trazados del proyecto f1-circuits (licencia MIT); fotos de los pilotos de Wikimedia Commons con sus respectivas licencias, citadas en Info > Créditos y licencias.',
      ],
    },
    curalink: {
      title: 'CuraLink – Comunícate con tu médico',
      summary:
        'Prepara en pocos segundos las solicitudes de medicamentos y terapias para enviar a tu médico. Tus datos permanecen en el dispositivo.',
      lead: 'CuraLink te ayuda a preparar mensajes para enviar a tu médico sobre medicamentos y terapias, manteniendo todos los datos exclusivamente en el dispositivo.',
      features: [
        {
          title: 'Mensajes listos en pocos segundos',
          text: 'Organiza tus medicamentos y prepara fácilmente solicitudes para enviar a tu médico.',
        },
        { title: 'Datos en el dispositivo', text: 'Todos los datos se guardan exclusivamente en el dispositivo.' },
        {
          title: 'Envío con tus apps favoritas',
          text: 'CuraLink prepara el mensaje y lo envía mediante las apps de correo o mensajería ya instaladas en el dispositivo.',
        },
      ],
      notes: [
        'Nota: CuraLink no ofrece consejos médicos, diagnósticos ni prescripciones. La app solo ayuda a preparar mensajes dirigidos a tu propio médico.',
      ],
    },
    'spese-immobili': {
      title: 'Spese Immobili – Gastos y cuotas de inmuebles en copropiedad',
      summary:
        'Gastos, cuotas y venta de inmuebles en copropiedad: quién ha pagado, quién debe qué a quién y cómo repartir lo obtenido.',
      lead: 'Gastos, cuotas y venta de inmuebles en copropiedad: quién ha pagado, cuánto corresponde a cada propietario y cómo dividir el precio de venta entre los propietarios.',
      features: [
        {
          title: 'Funciona también sin cuenta',
          text: 'Sin iniciar sesión, tus datos permanecen exclusivamente en tu dispositivo.',
        },
        {
          title: 'Sincronización y uso compartido opcionales',
          text: 'Con el acceso de Google o Apple puedes usar varios dispositivos y compartir una casa con otras personas, con permiso de edición o solo lectura.',
        },
        {
          title: 'Exportación y eliminación de datos',
          text: 'Puedes exportar tus datos y, desde la app, eliminar tu cuenta con todos los datos en la nube.',
        },
      ],
      notes: [
        'Próximamente también para Android.',
        'Nota: los cálculos son orientativos y no constituyen asesoramiento jurídico, fiscal ni profesional.',
      ],
    },
  },
  projects: {
    HSB: 'Http Server Boxed: una pequeña biblioteca de C# que incluye un servidor web completo.',
    GeniaLogic:
      'Crea, explora y conserva árboles genealógicos complejos, con los datos guardados localmente en el navegador.',
    'samsung-m2020-printer-app':
      'Controlador para las impresoras láser Samsung M2020 solo USB: las convierte en impresoras AirPrint, utilizables desde Mac, iPhone, iPad, Linux y Windows sin instalar controladores. Basado en PAPPL y SpliX.',
    berryOS: 'Una interfaz web al estilo de un sistema operativo para acceder a los servicios de tu servidor.',
    'typed-linq': 'Extensiones al estilo LINQ para Array.prototype, totalmente tipadas en TypeScript.',
    MqttRemote: 'Expón y controla un servidor Linux mediante MQTT, pensado para Home Assistant.',
    'HA-PrezziCarburante':
      'Integración de Home Assistant con los precios de los carburantes de las gasolineras italianas.',
    XCEM: 'Xiaomi Camera Effects Manager: crea módulos de Magisk que cambian el sonido de la cámara.',
    Invaders: 'Proyecto de Sistemas Operativos 1 (UniCa): un Space Invaders en C con ncurses.',
  },
}
