import type { Locale } from './it'
import { AUTOGARAGE_APK } from '../../data/flags'

export const pt: Locale = {
  ui: {
    'nav.theme': 'Alterar tema',
    'nav.lang': 'Idioma',
    'card.explore': 'Explorar',
    'card.privacy': 'Privacidade',
    'card.support': 'Suporte',
    'card.icon': 'Ícone de {name}',
    'link.appStore': 'App Store',
    'link.apk': 'APK Android',
    'link.dmg': 'Transferir para macOS',
    'link.win': 'Transferir para Windows',
    'link.testflight': 'TestFlight',
    'link.webApp': 'Abrir a app web',
    'platform.androidSoon': 'Android em breve',
    'project.code': 'Código',
    'project.site': 'Site',
    'app.features': 'O que faz',
    'app.notes': 'Notas e créditos',
    'app.screens': 'Capturas de ecrã de {name}',
    'app.prev': 'Capturas anteriores',
    'app.next': 'Capturas seguintes',
    'app.soon': 'Em breve',
    'app.back': 'Todas as apps',
    'app.backHome': 'Início',
    'app.version': 'Versão {v}',
    'app.privacyHeading': 'Política de privacidade',
    'app.privacyOnlyIt': 'Esta política está disponível apenas em italiano.',
    'app.privacyLang': 'Idioma',
    'support.title': 'Suporte',
    'support.body':
      'Para obteres ajuda ou esclareceres dúvidas sobre {name}, podes contactar-nos por e-mail através do endereço: {email}.',
    'support.reply': 'Responderemos aos teus pedidos o mais depressa possível.',
    'store.ios': 'Transferir na App Store',
    'store.mac': 'Transferir na Mac App Store',
    'store.apk': 'Transferir o APK Android',
    'store.dmg': 'Transferir para macOS',
    'store.win': 'Transferir para Windows',
    'store.testflight': 'Experimente no TestFlight',
    'store.web': 'Abrir a app web',
    'extras.m3u': 'Ver um exemplo de lista M3U',
    'extras.json': 'Exemplo de lista JSON',
    'extras.tv': 'Exemplos de listas com canais de televisão',
    'extras.button': 'Listas de exemplo',
    'playlists.title': 'MiniTV – Listas de exemplo',
    'playlists.lead': 'Aqui estão disponíveis listas de exemplo com canais italianos',
    'playlists.create': 'Cria a tua lista',
    'playlists.view': 'Ver',
    'playlists.save': 'Guardar',
    'playlists.copy': 'Copiar ligação',
    'playlists.openIn': 'Abrir no MiniTV',
    'playlists.ariaOpen': 'Abrir {file}',
    'playlists.ariaSave': 'Transferir {file}',
    'playlists.ariaCopy': 'Copiar ligação de {file}',
    'playlists.ariaOpenIn': 'Abrir {file} no MiniTV',
    'playlists.errDownload': 'Não é possível transferir o ficheiro neste momento. Tenta novamente mais tarde.',
    'playlists.copied': 'Ligação copiada para a área de transferência.',
    'playlists.other': 'Outros',
    'playlists.regional': 'Regionais',
    'notfound.title': 'Página não encontrada – Lorenzo Concas',
    'notfound.text': 'Esta página não existe.',
    'notfound.home': 'Voltar ao início',
    'footer.rights': '© {year} · Todas as marcas pertencem aos respetivos proprietários.',
    'footer.privacyOf': 'Privacidade {name}',
    'footer.contacts': 'Contacto',
  },
  apps: {
    loom: {
      title: 'Loom – Cliente Git para macOS e Windows',
      summary:
        'Um cliente Git para manter em ordem muitos repositórios: espaços de trabalho, pastas, alterações, histórico e merges com pré-visualização.',
      lead: 'Organize os repositórios em espaços de trabalho e pastas, faça commit até de blocos individuais, percorra o histórico e experimente um merge antes de o executar. Ainda em beta: pode ter erros.',
      disclaimer: {
        title: "Versão beta: use por sua conta e risco",
        text: "O Loom ainda está em desenvolvimento, pode ter erros e é fornecido «tal como está», sem garantias. Atua nos seus repositórios e algumas operações, como descartar alterações ou eliminar ficheiros e ramos, não podem ser anuladas: guarde uma cópia do que precisar. Na medida permitida por lei, o autor não responde por perdas de dados ou outros danos decorrentes da utilização da aplicação.",
      },
      features: [
        {
          title: 'Repositórios em ordem',
          text: 'Espaços de trabalho, pastas aninhadas, favoritos, etiquetas e pastas inteligentes. A organização existe apenas na app: os ficheiros no disco não são movidos nem apagados.',
        },
        {
          title: 'Alterações e commits',
          text: 'Prepare ficheiros ou blocos, faça commit e amend, diferenças em linha ou lado a lado.',
        },
        {
          title: 'Histórico e branches',
          text: 'Grafo de commits, branches, tags, stashes, worktrees e remotos, com menus de contexto.',
        },
        {
          title: 'Merge com pré-visualização',
          text: 'A simulação decorre numa cópia isolada e assinala os conflitos antes de tocar no repositório. Sem push automático.',
        },
        {
          title: 'Identidade por projeto',
          text: 'Nome e e-mail diferentes por espaço de trabalho, pasta ou repositório.',
        },
      ],
      notes: [
        'Requer macOS 12 ou posterior (Apple silicon ou Intel) e o Git instalado, por exemplo com as ferramentas de linha de comandos do Xcode. A app está em italiano e inglês.',
        'Windows: requer o Windows 10 ou 11 com o Git for Windows instalado. O instalador não está assinado: se o SmartScreen o bloquear, escolha «Mais informações» e depois «Executar mesmo assim».',
        'A versão para macOS é assinada e notarizada pela Apple.',
        'A app verifica em lorenzoconcas.it se há uma versão nova; pode desativar isto nas definições.',
      ],
    },
    photonium: {
      title: 'Photonium – Astrofotografia e empilhamento para iPhone e iPad',
      summary: 'Estrelas, Via Láctea, Lua e macro: fotografe em sequência, empilhe e revele no telemóvel.',
      lead: 'Uma câmara escura para o céu noturno e para a macro: tira uma série de fotos, alinha-as, empilha-as e deixa-o revelar o resultado, tudo no telemóvel.',
      features: [
        {
          title: 'Disparo em sequência',
          text: 'Exposição, ISO, foco e balanço de brancos manuais ou automáticos, em RAW e, nos modelos que o permitem, ProRAW.',
        },
        {
          title: 'Empilhamento',
          text: 'Alinhamento automático, seleção pela qualidade, sigma clipping e calibração com darks, flats e bias.',
        },
        { title: 'Macro', text: 'Focus stacking: vários planos de foco numa única imagem nítida.' },
        {
          title: 'Revelação',
          text: 'Gradientes e poluição luminosa, cor das estrelas, ruído e nitidez; exporta em TIFF, FITS, JPEG, PNG e HEIF.',
        },
        { title: 'Céu', text: 'Fase da Lua, crepúsculos, planetas e mapa do céu, mesmo sem rede.' },
        {
          title: 'Visão noturna',
          text: 'Toda a interface a vermelho, para não encandear os olhos habituados ao escuro.',
        },
      ],
      notes: [
        'Em breve na App Store para iPhone e iPad com iOS 18 ou posterior. A app está em italiano.',
        'A exposição máxima de uma foto é a que o iOS permite às apps: o tempo longo obtém-se empilhando várias fotos, com o telemóvel num apoio estável.',
      ],
    },
    autogarage: {
      title: AUTOGARAGE_APK
        ? 'AutoGarage – O teu carro no iPhone, iPad e Android'
        : 'AutoGarage – O teu carro no iPhone e iPad',
      summary:
        'O teu carro no telemóvel: autonomia, trancas, pneus, posição e comandos à distância, através de conectores. Sem servidores intermédios.',
      lead: 'Uma garagem pessoal para os teus carros, com uma interface que assume a cor da carroçaria. Liga-se aos serviços online através dos conectores que importas; os outros carros acrescentam-se escrevendo os dados.',
      features: [
        {
          title: 'Num relance',
          text: 'Autonomia, combustível e trancas, com botões e cartões que escolhes e ordenas.',
        },
        {
          title: 'Conectores',
          text: 'Ficheiros que descrevem como falar com o serviço de um carro. Antes de importar um, vês com que domínios vai comunicar; um carro de demonstração mostra como funciona.',
        },
        {
          title: 'Comandos à distância',
          text: 'Trancar e destrancar, ligar o motor, regular o clima, fazer o carro apitar para o encontrar: conforme o conector e o carro. Abrir e ligar pedem Face ID, impressão digital ou código.',
        },
        {
          title: 'Widgets',
          text: 'No ecrã principal: estado do carro, comandos à distância e dados do adaptador OBD, do carro que escolheres.',
        },
        {
          title: 'Estado do veículo',
          text: 'Pressão dos pneus, óleo, avisos e quilometragem, se o carro os comunicar.',
        },
        { title: 'Onde está estacionado', text: 'A posição no mapa e o caminho até lá.' },
        {
          title: 'Diagnóstico',
          text: 'Com um adaptador OBD Wi-Fi ou Bluetooth LE: dados em direto e gráficos, erros da centralina do motor e filtro de partículas.',
        },
        {
          title: 'Em 3D',
          text: 'Alguns modelos podem ser descarregados em 3D: rodar o carro, ver as pressões, abrir as portas, acender faróis e piscas.',
        },
        { title: 'Também sem ligação', text: 'Foto, quilómetros e prazos de seguro, imposto, inspeção e revisão.' },
        {
          title: 'Combustível e abastecimentos',
          text: 'Os preços dos postos próximos em Itália e o registo dos teus abastecimentos, com despesa e consumo.',
        },
        {
          title: 'Noutro telemóvel',
          text: 'Contas e carros passam de um telemóvel para outro com um código QR, na rede de casa.',
        },
      ],
      notes: [
        'Brevemente na App Store para iPhone e iPad com iOS 15 ou posterior; os widgets precisam do iOS 17. A app está em italiano.',
        'Para ler e comandar um carro é preciso um conector, escolhido e importado por quem usa a app. O programador não verifica os conectores escritos por outras pessoas.',
        'App independente, sem afiliação nem aprovação de qualquer construtor automóvel; as marcas pertencem aos respetivos proprietários.',
        ...(AUTOGARAGE_APK
          ? [
              'Para Android está disponível a versão 4.0 como ficheiro APK (não está na Play Store), para telemóveis de 64 bits: permite a instalação a partir desta fonte quando o Android pedir. Como no iPhone, liga-se aos serviços online através de conectores.',
            ]
          : []),
        'Mapas © OpenStreetMap. Modelos 3D: Ddiaz Design (sketchfab.com/ddiaz-design), CC BY-NC-SA 4.0; Nieve5677 (sketchfab.com), CC BY 4.0; Zifir3D (BlendKit). Os modelos foram modificados.',
      ],
    },
    eldercare: {
      title: 'ElderCare: documentos e despesas',
      summary:
        'Documentos, despesas, prazos, medicamentos e cuidados de uma pessoa idosa, em ordem para os familiares que cuidam dela.',
      lead: 'Mantém em ordem documentos, despesas, prazos, medicamentos e cuidados de um familiar idoso, no iPhone, iPad e Mac.',
      features: [
        {
          title: 'Documentos em ordem',
          text: 'Digitaliza, fotografa ou importa: o texto é lido no dispositivo e propõe valor, data e fornecedor. Os documentos de identificação ficam à mão.',
        },
        {
          title: 'Medicamentos e cuidados',
          text: 'Horários, doses tomadas, stock com uma estimativa de quando acaba, cuidados diários e medições com gráfico.',
        },
        {
          title: 'Despesas e prazos',
          text: 'Totais do mês e do ano, importação do extrato em CSV, relatório em PDF, despesas de saúde para a declaração italiana, calendário e lembretes.',
        },
        { title: 'Mensagem ao médico', text: 'O pedido de receita já está escrito: relê e envia.' },
        {
          title: 'Dados a partir do documento',
          text: 'Nome, data de nascimento e código fiscal italiano lidos do documento, no dispositivo.',
        },
        {
          title: 'Sem servidores de terceiros',
          text: 'Os dados ficam no teu dispositivo e no teu iCloud. Sem conta, publicidade ou rastreio.',
        },
      ],
      notes: [
        'Requer iOS 26, iPadOS 26 ou macOS 26. A app está em italiano.',
        'Grátis. O ElderCare Pro é uma compra única, partilhável em família: Apple Intelligence para ler e explicar documentos, perguntas sobre os teus dados, relatórios e partilha com familiares. Preço de lançamento 5,99 € até 28 de fevereiro de 2027, depois 9,99 €.',
        'As funções com Apple Intelligence exigem um dispositivo compatível. O ElderCare não dá aconselhamento médico, fiscal ou jurídico.',
      ],
    },
    travelbuddy: {
      title: 'TravelBuddy: mapa e documentos',
      summary: 'Viagens, bilhetes, documentos e memórias num só app, também offline, com o mapa dos países visitados.',
      lead: 'Planeje suas viagens, tenha bilhetes e documentos à mão e raspe no mapa os países que visitou. Sem conta e sem anúncios.',
      features: [
        {
          title: 'Viagens com dias e paradas',
          text: 'Roteiro, lugares, despesas, listas, calendário e lembretes para cada viagem.',
        },
        {
          title: 'Bilhetes e documentos',
          text: 'PDFs, fotos, digitalizações e passes do Wallet: o texto é lido no aparelho e dá para pesquisar nos documentos.',
        },
        {
          title: 'Durante a viagem',
          text: 'O que acontece agora e o que vem depois, clima, widgets e contagem regressiva da partida.',
        },
        {
          title: 'Mapa dos países visitados',
          text: 'Um mapa-múndi para raspar, com memórias, retrospectiva e estatísticas.',
        },
      ],
      notes: [
        'Disponível na App Store para iPhone e iPad com iOS 18 ou posterior. Interface em italiano e inglês.',
        'Grátis até 3 viagens. TravelBuddy Pro é uma compra única, sem assinatura: em promoção por € 9,99 até 31 de janeiro de 2027.',
      ],
    },
    minitv: {
      title: 'MiniTV – Leitor de rádio e vídeo em streaming para iOS, macOS, tvOS e Android',
      summary:
        'Um leitor leve para rádio e vídeo em streaming. Adiciona as tuas listas e organiza os canais numa grelha limpa e rápida.',
      lead: 'Adiciona as tuas listas M3U/M3U8 ou JSON, organiza os canais à tua maneira e vê com fluidez numa interface limpa e rápida.',
      features: [
        {
          title: 'Importação fácil',
          text: 'Suporte para URL remotos e ficheiros locais. Reconhece M3U/M3U8 e o formato JSON.',
        },
        {
          title: 'Reprodução estável',
          text: 'Leitor do sistema com o VLC como alternativa automática no iPhone, iPad e Mac; no Android, ExoPlayer com HLS e DASH, Picture-in-Picture e Google Cast.',
        },
        {
          title: 'Os canais à tua maneira',
          text: 'Cartões com logótipo e cores, ordem alfabética, manual ou por grupo; podes personalizar ou ocultar cada canal.',
        },
      ],
      notes: [
        'Nota: a app não inclui canais pré-instalados. Usa apenas fontes de que possuas os direitos de visualização/redistribuição.',
        'Android: a app instala-se a partir do ficheiro APK (não está na Play Store). Após a transferência, permite a instalação a partir desta fonte quando o Android o pedir e abre o ficheiro. Para transmitir para uma televisão usa o Google Cast.',
      ],
    },
    racemap: {
      title: 'RaceMap – Calendário, circuitos e classificações para iPhone, iPad e Apple Watch',
      summary:
        'Calendário, circuitos, classificações e Live Activities para acompanhar cada fim de semana de corridas. Também no Apple Watch.',
      lead: 'O teu fim de semana de corridas sempre à mão: contagem decrescente, Live Activities, widgets, lembretes para cada sessão, fichas dos circuitos e classificações atualizadas após cada corrida.',
      features: [
        {
          title: 'A próxima corrida num relance',
          text: 'Contagem decrescente para a próxima sessão e programa completo do fim de semana no teu fuso horário.',
        },
        {
          title: 'Live Activities e Dynamic Island',
          text: 'Acompanha uma sessão a partir do ecrã de bloqueio ou da Dynamic Island, com contagem decrescente e progresso (iPhone).',
        },
        {
          title: 'Widgets',
          text: 'Próxima sessão, classificação de pilotos, classificação de construtores e mapa da corrida, também no ecrã de bloqueio.',
        },
        {
          title: 'Lembretes e Calendário',
          text: 'Um aviso 15 minutos antes de cada sessão e a adição do fim de semana ao Calendário com um toque.',
        },
        {
          title: 'Fichas dos circuitos',
          text: 'Traçado animado, curvas, voltas, recordes de volta e vista de satélite 3D. Os traçados funcionam também offline.',
        },
        {
          title: 'Classificações e estatísticas',
          text: 'Pilotos e construtores com as cores das equipas, gráficos de pontos de cada piloto e equipa, e os teus favoritos.',
        },
        { title: 'Apple Watch', text: 'Calendário, classificações e detalhe da corrida diretamente do pulso.' },
      ],
      notes: [
        'Nota: a app é independente e não é afiliada, aprovada nem patrocinada pela Fórmula 1, pela FIA ou pelas equipas; as marcas pertencem aos respetivos proprietários. Não mostra telemetria nem tempos em direto: os resultados e as classificações são atualizados após as sessões.',
        'Dados de corrida do Ergast através do Jolpica (licença CC BY-NC-SA 4.0, uso não comercial); traçados do projeto f1-circuits (licença MIT); fotografias dos pilotos da Wikimedia Commons com as respetivas licenças, indicadas em Info > Créditos e licenças.',
      ],
    },
    curalink: {
      title: 'CuraLink – Comunica com o teu médico',
      summary:
        'Prepara em poucos segundos os pedidos de medicamentos e terapias para enviar ao teu médico. Os teus dados ficam no dispositivo.',
      lead: 'O CuraLink ajuda a preparar mensagens para enviar ao teu médico sobre medicamentos e terapias, mantendo todos os dados exclusivamente no dispositivo.',
      features: [
        {
          title: 'Mensagens prontas em poucos segundos',
          text: 'Organiza os teus medicamentos e prepara facilmente pedidos para enviar ao teu médico.',
        },
        { title: 'Privacidade total', text: 'Todos os dados ficam guardados exclusivamente no dispositivo.' },
        {
          title: 'Envio com as tuas apps favoritas',
          text: 'O CuraLink prepara a mensagem e envia-a através das apps de e-mail ou de mensagens já existentes no dispositivo.',
        },
      ],
      notes: [
        'Nota: o CuraLink não fornece aconselhamento médico, diagnósticos nem prescrições. A app ajuda apenas a preparar mensagens destinadas ao teu próprio médico.',
      ],
    },
    'spese-immobili': {
      title: 'Spese Immobili – Despesas e quotas de imóveis em compropriedade',
      summary:
        'Despesas, quotas e venda de imóveis em compropriedade: quem pagou, quem deve o quê a quem e como dividir o produto da venda.',
      lead: 'Despesas, quotas e venda de imóveis em compropriedade: quem pagou, quem deve dinheiro a quem e como dividir o preço de venda entre os proprietários.',
      features: [
        {
          title: 'Funciona também sem conta',
          text: 'Sem iniciar sessão, os teus dados ficam exclusivamente no teu dispositivo.',
        },
        {
          title: 'Sincronização e partilha opcionais',
          text: 'Com o início de sessão Google ou Apple podes usar vários dispositivos e partilhar uma casa com outras pessoas, com permissão de edição ou só de leitura.',
        },
        {
          title: 'Os teus dados, sob o teu controlo',
          text: 'Podes exportá-los e, a partir da app, eliminar a tua conta com todos os dados na nuvem.',
        },
      ],
      notes: [
        'Em breve também para Android.',
        'Nota: os cálculos são indicativos e não constituem aconselhamento jurídico, fiscal ou profissional.',
      ],
    },
  },
  projects: {
    HSB: 'Http Server Boxed: uma pequena biblioteca C# que inclui um servidor web completo.',
    GeniaLogic:
      'Cria, explora e preserva árvores genealógicas complexas, com os dados guardados localmente no navegador.',
    'samsung-m2020-printer-app':
      'Controlador para as impressoras laser Samsung M2020 apenas USB: transforma-as em impressoras AirPrint, utilizáveis no Mac, iPhone, iPad, Linux e Windows sem instalar controladores. Baseado em PAPPL e SpliX.',
    berryOS: 'Uma interface web ao estilo de um sistema operativo para aceder aos serviços do teu servidor.',
    'typed-linq': 'Extensões ao estilo LINQ para Array.prototype, totalmente tipadas em TypeScript.',
    MqttRemote: 'Expõe e controla um servidor Linux através de MQTT, pensado para o Home Assistant.',
    'HA-PrezziCarburante': 'Integração do Home Assistant com os preços dos combustíveis dos postos italianos.',
    XCEM: 'Xiaomi Camera Effects Manager: cria módulos Magisk que alteram o som da câmara.',
    Invaders: 'Projeto de Sistemas Operativos 1 (UniCa): um Space Invaders em C com ncurses.',
  },
}
