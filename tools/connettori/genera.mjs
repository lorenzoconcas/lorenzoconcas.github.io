// Genera le pagine statiche dei connettori di AutoGarage nelle lingue del sito:
// node tools/connettori/genera.mjs
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { LANGS, T } from './testi.mjs'

const here = dirname(fileURLToPath(import.meta.url))
const out = join(here, '../../public/autogarage/connettori')
const site = 'https://lorenzoconcas.it'
const names = ['Italiano', 'English', 'Français', 'Deutsch', 'Español', 'Português']
const file = { index: 'index.html', guida: 'guida.html' }
const icons = JSON.parse(readFileSync(join(here, 'icone.json'), 'utf8'))

for (const [key, values] of Object.entries(T))
  if (values.length !== LANGS.length || values.some((v) => !v)) throw new Error(`Testo incompleto: ${key}`)

const path = (lang, page) => `/autogarage/connettori/${lang === 'it' ? '' : lang + '/'}${page === 'index' ? '' : file[page]}`

// Come index.html del sito: scelta salvata, altrimenti lingua del browser.
// Solo sulle pagine italiane, che sono quelle aperte dall'app.
const redirect = (page) => `
    <script>
      ;(function () {
        try {
          if (/bot|crawl|spider|slurp|lighthouse|preview|headless/i.test(navigator.userAgent)) return
          var L = ${JSON.stringify(LANGS)},
            t = null
          try {
            t = localStorage.getItem('lang')
          } catch (e) {}
          if (L.indexOf(t) < 0) {
            t = null
            var prefs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language]
            for (var i = 0; i < prefs.length && !t; i++) {
              var c = String(prefs[i] || '')
                .slice(0, 2)
                .toLowerCase()
              if (L.indexOf(c) > -1) t = c
            }
          }
          if (t && t !== 'it') location.replace(t + '/${file[page]}' + location.search + location.hash)
        } catch (e) {}
      })()
    </script>`

function shell(lang, page, t, body) {
  const up = lang === 'it' ? '' : '../'
  const here = (name) => (name === page ? ' aria-current="page"' : '')
  const switcher = LANGS.map((l, i) => {
    const href = l === lang ? file[page] : `${up}${l === 'it' ? '' : l + '/'}${file[page]}`
    return `<a href="${href}" hreflang="${l}" lang="${l}"${l === lang ? ' aria-current="true"' : ''} onclick="try { localStorage.setItem('lang', '${l}') } catch (e) {}">${names[i]}</a>`
  }).join('\n        ')
  return `<!doctype html>
<html lang="${lang}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <title>${t(page === 'index' ? 'title' : 'gTitle')}</title>
    <link rel="canonical" href="${site}${path(lang, page)}" />
${LANGS.map((l) => `    <link rel="alternate" hreflang="${l}" href="${site}${path(l, page)}" />`).join('\n')}${lang === 'it' ? redirect(page) : ''}
    <script>
      var t = localStorage.theme
      if (t === 'dark' || (!t && matchMedia('(prefers-color-scheme: dark)').matches))
        document.documentElement.classList.add('dark')
    </script>
    <link rel="stylesheet" href="${up}stile.css" />
  </head>
  <body>
    <div class="page">
      <nav>
        <a href="${lang === 'it' ? '' : '/' + lang}/autogarage">AutoGarage</a>
        <a href="index.html"${here('index')}>${t('connectors')}</a>
        <a href="guida.html"${here('guida')}>${t('create')}</a>
      </nav>
      <div class="langs" aria-label="${t('langLabel')}">
        ${switcher}
      </div>
${body}
    </div>
  </body>
</html>
`
}

const svg = (name) =>
  `<span class="icon" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg></span>`

function indexPage(lang, t) {
  const up = lang === 'it' ? '' : '../'
  const card = ({ icon, id, name, text, tags, needs, tested }) => `        <article class="card">
          ${svg(icon)}
          <h3>${name}</h3>
          <p>${text}</p>
          <ul class="tags">${tags.map((tag) => `<li>${t(tag)}</li>`).join('')}</ul>
          <dl>
            <div><dt>${t('needs')}</dt><dd>${needs}</dd></div>
            <div><dt>${t('author')}</dt><dd>Lorenzo Concas</dd></div>
            <div><dt>${t('tested')}</dt><dd>${tested}</dd></div>
          </dl>
          <div class="actions">
            <a class="button" href="autogarage://connector?url=${encodeURIComponent(`${site}/autogarage/connettori/${id}.agconnector`)}">${t('open')}</a>
            <a class="plain" href="${up}${id}.agconnector" download>${t('download')}</a>
          </div>
        </article>`
  const cards = [
    { icon: 'home', id: 'home-assistant', name: 'Home Assistant', text: t('haText'), tags: ['tested', 'status', 'position', 'tires', 'commands'], needs: t('haNeeds'), tested: t('haTested') },
    { icon: 'car', id: 'prova', name: t('demoName'), text: t('demoText'), tags: ['status', 'position', 'tires', 'commands'], needs: t('none'), tested: t('yes') },
    { icon: 'gauge', id: 'ford-ufficiale', name: t('fordName'), text: t('fordText'), tags: ['status', 'position', 'readOnly'], needs: t('fordNeeds'), tested: t('fordTested') },
  ]
  return `      <header>
        <h1>${t('title')}</h1>
        <p class="lead">${t('lead')}</p>
      </header>
      <div class="cards">
${cards.map(card).join('\n')}
      </div>
      <div class="band">
        <div>
          <h3>${t('missing')}</h3>
          <p>${t('missingText')}</p>
        </div>
        <a class="button" href="guida.html">${t('howToMake')}</a>
      </div>
      <div class="text">
        <h2>${t('usage')}</h2>
        <ul>
${['useVersion', 'useHa', 'useFord', 'useTrust'].map((k) => `          <li>${t(k)}</li>`).join('\n')}
        </ul>
        <p class="muted">${t('disclaimer')}</p>
      </div>`
}

const code = (names) => names.map((n) => `<code>${n}</code>`).join(' ')
const rows = (list) =>
  `        <div class="rows">\n${list.map(([a, b]) => `          <div><div>${a}</div><div>${b}</div></div>`).join('\n')}\n        </div>`
const items = (tag, t, keys) => `        <${tag}>\n${keys.map((k) => `          <li>${t(k)}</li>`).join('\n')}\n        </${tag}>`
const h2 = (text) => `        <h2>${text}</h2>`
const p = (text) => `        <p>${text}</p>`

function guidePage(lang, t) {
  const up = lang === 'it' ? '' : '../'
  const example = readFileSync(join(here, 'esempio.json'), 'utf8')
    .trim()
    .replace(/__(\w+)__/g, (_, k) => t(k))
  const login = readFileSync(join(here, 'login.txt'), 'utf8').trim()
  const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
  const link = (href, text) => `<a href="${up}${href}.agconnector">${text}</a>`
  return `      <div class="text">
        <header>
          <h1>${t('create')}</h1>
          <p class="lead">${t('gLead')}</p>
        </header>
${[
  h2(t('whatYouNeed')),
  items('ul', t, ['needService', 'needEditor']),
  h2(t('example')),
  p(`${t('exampleIntro')} <code>[{"targa": "AB123CD", "modello": "Utilitaria"}]</code>, <code>GET /auto/AB123CD</code> ${t('returns')} <code>{"km": 42000, "serbatoio": "63", "porte": "CHIUSE"}</code> ${t('and')} <code>POST /auto/AB123CD/chiudi</code> ${t('returns')} <code>{"richiesta": "r-17"}</code>.`),
  `        <pre><code>${escape(example)}</code></pre>`,
  p(t('placeholderToken')),
  h2(t('tryIt')),
  items('ol', t, ['try1', 'try2', 'try3', 'try4']),
  p(t('share')),
  h2(t('rules')),
  items('ul', t, ['r1', 'r2', 'r3', 'r4', 'r5']),
  h2(t('parts')),
  rows([
    [code(['schemaVersion']), t('pVersion')],
    [code(['id']), t('pId')],
    [code(['name', 'version', 'author', 'description']), t('pName')],
    [code(['brand']), t('pBrand')],
    [code(['hosts']), t('pHosts')],
    [code(['settings']), t('pSettings')],
    [code(['variables']), t('pVariables')],
    [code(['auth']), t('pAuth')],
    [code(['vehicles']), t('pVehicles')],
    [code(['status']), t('pStatus')],
    [code(['commands']), t('pCommands')],
    [code(['climate', 'messages']), t('pClimate')],
  ]),
  h2(t('fieldsTitle')),
  p(t('fieldsIntro')),
  rows([
    [code(['text']), t('fText')],
    [code(['secret']), t('fSecret')],
    [code(['server']), t('fServer')],
    [code(['choice']), t('fChoice')],
  ]),
  h2(t('authTitle')),
  p(t('auth1')),
  p(t('auth2')),
  `        <pre><code>${escape(login)}</code></pre>`,
  p(t('auth3')),
  h2(t('reqTitle')),
  p(t('req')),
  rows([
    [code(['{{ settings.x }}']), t('qSettings')],
    [code(['{{ config.x }}']), t('qConfig')],
    [code(['{{ credentials.api.access }}']), t('qToken')],
    [code(['{{ vehicle.id }}']), t('qVehicle')],
  ]),
  h2(t('vehiclesTitle')),
  p(t('vehicles')),
  h2(t('exprTitle')),
  p(t('expr')),
  `        <pre><code>"fuelRangeKm": { "coalesce": [ "$.autonomia", "$.range.value" ] },
"odometerKm":  { "div": [ "$.metri", 1000 ] },
"doorOpen":    { "any": { "from": "$.porte", "where": { "eq": [ "@.stato", "APERTA" ] } } }</code></pre>`,
  rows([
    [t('eLogic'), code(['eq', 'ne', 'gt', 'gte', 'lt', 'lte', 'in', 'and', 'or', 'not', 'if', 'coalesce', 'lookup'])],
    [t('eTypes'), code(['number', 'parseNumber', 'integer', 'string', 'boolean', 'isNull', 'isNumber', 'isString', 'isObject', 'literal'])],
    [t('eNumbers'), code(['add', 'sub', 'mul', 'div', 'min', 'max', 'fixed', 'concat', 'split', 'contains', 'startsWith', 'replace', 'upper', 'base64'])],
    [t('eLists'), code(['list', 'entries', 'count', 'filter', 'map', 'any', 'object', 'merge', 'toMap'])],
    [t('eTime'), code(['now', 'epoch', 'iso', 'let'])],
  ]),
  h2(t('stTitle')),
  p(t('st')),
  rows([
    [t('sTrip'), code(['updated', 'odometerKm', 'speedKmh', 'latitude', 'longitude', 'ignition'])],
    [t('sEnergy'), code(['fuelPercent', 'fuelRangeKm', 'electrified', 'tractionBatteryPercent', 'charging', 'battery12vPercent', 'battery12vVolts'])],
    [t('sLocks'), `<code>lock</code> (${code(['locked', 'partlyLocked', 'unlocked']).replace(/> </g, '>, <')}) ${code(['doorOpen', 'windowOpen', 'parkingBrake'])} <code>openings</code> (${['FRONT_LEFT', 'FRONT_RIGHT', 'REAR_LEFT', 'REAR_RIGHT', 'HOOD', 'TAILGATE'].map((n) => `<code>${n}</code>`).join(', ')}: ${t('trueIfOpen')})`],
    [t('tires'), `<code>tirePressureKpa</code> <code>lowTires</code> (${t('sameWheels')})`],
    [t('sService'), code(['oilLifePercent', 'adBluePercent', 'adBlueRangeKm', 'adBlueLow', 'adBlueFault', 'dpfStatus', 'dpfSootPercent', 'exhaustOverTemp', 'warnings'])],
    [t('sTemps'), code(['outsideTempC', 'coolantTempC', 'oilTempC'])],
    [t('sDriving'), code(['engineRpm', 'gear', 'acceleratorPercent', 'brakePedal', 'brakeTorque', 'transmissionTorque', 'wheelTorque', 'yawRate', 'acceleration'])],
    [t('sOther'), code(['remoteStartOn', 'remoteStartSeconds', 'commandsPrecluded', 'firmwareUpdateInProgress', 'firmwareUpdateState'])],
  ]),
  h2(t('commands')),
  p(t('cmd1')),
  p(t('cmd2')),
  h2(t('restTitle')),
  items('ul', t, ['rest1', 'rest2', 'rest3', 'rest4']),
  p(`${t('examples')} ${link('prova', t('exDemo'))}, ${link('home-assistant', 'Home Assistant')} ${t('and')} ${link('ford-ufficiale', t('exFord'))}.`),
].join('\n')}
        <div class="band">
          <div>
            <h3>${t('ready')}</h3>
            <p>${t('readyText')}</p>
          </div>
          <a class="button second" href="index.html">${t('seeList')}</a>
        </div>
      </div>`
}

for (const [i, lang] of LANGS.entries()) {
  const t = (key) => {
    if (!T[key]) throw new Error(`Testo mancante: ${key}`)
    return T[key][i]
  }
  const dir = lang === 'it' ? out : join(out, lang)
  mkdirSync(dir, { recursive: true })
  writeFileSync(join(dir, 'index.html'), shell(lang, 'index', t, indexPage(lang, t)))
  writeFileSync(join(dir, 'guida.html'), shell(lang, 'guida', t, guidePage(lang, t)))
}
