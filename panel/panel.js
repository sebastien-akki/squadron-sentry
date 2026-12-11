const me = Math.random().toString(36).slice(2)
const pick = (l) => (String(l || 'en').toLowerCase().startsWith('fr') ? 'fr' : 'en')
let lang = pick(squadron.lang || (navigator.languages || [])[0] || navigator.language)

const plural = (n, one, many) => (n === 1 ? one : many)

const TEXTS = {
  en: {
    facets: { all: 'All', cause: 'Same cause', noise: 'Nothing to fix', ready: 'Plan ready', back: 'Back' },
    staleFacet: (d) => `Not seen for ${d} days`,
    unstale: 'Back to all errors',
    notSeen: 'Not seen for',
    days: 'days',
    daysLabel: 'Days without an event',
    list: 'List',
    refresh: 'Refresh',
    totalHint: 'Unresolved over 14 days, as Sentry counts them',
    unresolved: () => ' unresolved',
    shown: (n) => ` · ${n} shown`,
    projects: 'Projects',
    followed: 'Sentry projects followed here',
    loading: 'Loading…',
    sorting: 'Haiku is sorting…',
    triaged: (w) => `Triage ${w}`,
    notSorted: 'Not sorted yet',
    resort: 'Sort again',
    keys: 'Keyboard shortcuts',
    keysHint: 'Keyboard shortcuts (?)',
    keyList: [
      ['j k', 'Move'],
      ['x', 'Select'],
      ['o Enter', 'Open or close the row'],
      ['r i', 'Resolve, ignore (selection or row)'],
      ['m', 'Merge the selection'],
      ['a', 'Analyse and plan'],
      ['f', 'Fix with an agent (selection or row)'],
      ['Esc', 'Close, clear'],
    ],
    status: { regressed: 'Back', escalating: 'Escalating', new: 'New' },
    substatus: { new: 'new', regressed: 'back', ongoing: 'ongoing', escalating: 'escalating', archived_until_escalating: 'archived' },
    reasons: { mep: 'deploy', local: 'local', test: 'test', other: 'other' },
    cause: (n) => `cause ${n}`,
    plan: { ready: 'ready', running: 'running', failed: 'failed' },
    select: (key) => `Select ${key}`,
    selectAll: 'Select all',
    resolve: 'Resolve',
    ignore: 'Ignore',
    resolveOne: (key) => `Resolve ${key}`,
    ignoreOne: (key) => `Ignore ${key}`,
    resolveKey: 'Resolve (r)',
    ignoreKey: 'Ignore (i)',
    firstSeen: (d) => `First seen ${d}`,
    lastSeen: (d) => `Last seen ${d}`,
    users: (n) => `${n} ${plural(n, 'user', 'users')}`,
    first: (d) => `first ${d}`,
    last: (d) => `last ${d}`,
    fix: 'Fix with an agent',
    fixOne: (key) => `Fix ${key} with an agent`,
    fixKey: 'Fix with an agent (f)',
    propose: 'Analyse and plan',
    repropose: 'Analyse again',
    open: 'Open in Sentry',
    setAside: (r, why) => `Set aside by the triage (${r}): ${why}`,
    noAnalysis: 'No analysis yet. Claude Code reads the repository without changing it and writes a diagnosis, a plan and what to check.',
    proposing: 'Claude Code is reading the code and preparing its plan (up to 2 minutes)…',
    failed: 'The analysis did not finish:',
    analysis: 'Analysis',
    written: (w) => `written ${w} · read-only`,
    stack: 'Stack trace and context sent to Claude',
    selectN: (n) => `Select ${n}`,
    noiseHead: (n) => `${n} ${plural(n, 'error', 'errors')} with nothing to fix: a deployment, a local environment, a test or a robot`,
    teamAsk: 'For the whole team?',
    resolveN: (n) => `Resolve ${n}`,
    resolveAll: (n) => `Resolve all ${n}`,
    cancel: 'Cancel',
    staleHead: (n, d) => `${n} unresolved ${plural(n, 'error', 'errors')} with no event for ${d} days. One that comes back reopens in Sentry. The number of days, up to 89, is kept for this project.`,
    staleAsk: 'Resolve them all?',
    staleNone: 'Nothing left behind',
    staleNoneText: (d) => `No unresolved error left unseen for ${d} days.`,
    cols: { error: 'Error', triage: 'Triage', plan: 'Plan', user: 'Users', freq: 'Events', new: 'Age', date: 'Last' },
    colHints: { user: 'Users', freq: 'Events', new: 'Age, since first seen', date: 'Last seen' },
    sortBy: (label) => `Sort by ${label.toLowerCase()}`,
    selection: 'Selection',
    selected: () => ' selected',
    mergeAsk: (n) => `Merge ${n} into `,
    mergeAskEnd: '? Sentry keeps one issue for all their events, for the whole team.',
    mergeN: (n) => `Merge ${n}`,
    merge: 'Merge in Sentry',
    mergeNeeds: 'Merging needs two errors of one Sentry project',
    mergeTwo: 'two to merge',
    mergeOne: 'not one project',
    clear: 'Clear',
    reading: 'Reading Sentry',
    readingText: 'The unresolved errors of the followed projects, over 14 days.',
    connect: 'Connect a Sentry organization',
    connectText: 'Add the server, the organization slug and a personal token. The token stays in your system keyring.',
    addAccount: 'Add an organization',
    accountOpened: 'Settings › Extensions › Sentry is open on a new account.',
    agentOpened: 'New agent is open with the error as context; the agent shows its plan and waits for your go-ahead.',
    agentsOpened: 'New agent is open with the errors as context; the agent shows its plan and waits for your go-ahead.',
    follow: 'Follow a Sentry project',
    followText: 'Choose the Sentry projects to follow in this Squadron project. Errors that come in afterwards are notified and sorted.',
    choose: 'Choose projects',
    unreadable: 'Sentry could not be read',
    unreadableText: 'Check the organization in Settings › Extensions › Sentry, then refresh.',
    noIssue: 'No unresolved error',
    noIssueText: 'Nothing unresolved in the followed Sentry projects over the last 14 days.',
    emptyFilter: 'Nothing in this filter.',
    triageFailed: (e) => `The triage did not finish: ${e}`,
    footKeys: ['move', 'select', 'open', 'all keys'],
    auto: 'New and returning errors are analysed automatically.',
    manual: 'Automatic analysis is off: a for Analyse and plan.',
    units: { min: 'm', h: 'h', d: 'd' },
  },
  fr: {
    facets: { all: 'Toutes', cause: 'Même cause', noise: 'Rien à corriger', ready: 'Plan prêt', back: 'Revenues' },
    staleFacet: (d) => `Sans occurrence depuis ${d} jours`,
    unstale: 'Revenir à toutes les erreurs',
    notSeen: 'Sans occurrence depuis',
    days: 'jours',
    daysLabel: 'Jours sans événement',
    list: 'Lister',
    refresh: 'Actualiser',
    totalHint: 'Non résolues sur 14 jours, selon le compte de Sentry',
    unresolved: (n) => ` ${plural(n, 'non résolue', 'non résolues')}`,
    shown: (n) => ` · ${n} ${plural(n, 'affichée', 'affichées')}`,
    projects: 'Projets',
    followed: 'Projets Sentry suivis ici',
    loading: 'Chargement…',
    sorting: 'Haiku trie…',
    triaged: (w) => `Tri ${w}`,
    notSorted: 'Pas encore trié',
    resort: 'Relancer le tri',
    keys: 'Raccourcis clavier',
    keysHint: 'Raccourcis clavier (?)',
    keyList: [
      ['j k', 'Se déplacer'],
      ['x', 'Cocher'],
      ['o Entrée', 'Ouvrir ou fermer la ligne'],
      ['r i', 'Résoudre, ignorer (sélection ou ligne)'],
      ['m', 'Fusionner la sélection'],
      ['a', 'Analyser et planifier'],
      ['f', 'Corriger avec un agent (sélection ou ligne)'],
      ['Échap', 'Fermer, décocher'],
    ],
    status: { regressed: 'Revenue', escalating: 'En hausse', new: 'Nouvelle' },
    substatus: { new: 'nouvelle', regressed: 'revenue', ongoing: 'en cours', escalating: 'en hausse', archived_until_escalating: 'archivée' },
    reasons: { mep: 'MEP', local: 'local', test: 'test', other: 'autre' },
    cause: (n) => `cause ${n}`,
    plan: { ready: 'prêt', running: 'en cours', failed: 'échec' },
    select: (key) => `Cocher ${key}`,
    selectAll: 'Tout cocher',
    resolve: 'Résoudre',
    ignore: 'Ignorer',
    resolveOne: (key) => `Résoudre ${key}`,
    ignoreOne: (key) => `Ignorer ${key}`,
    resolveKey: 'Résoudre (r)',
    ignoreKey: 'Ignorer (i)',
    firstSeen: (d) => `Première occurrence : ${d}`,
    lastSeen: (d) => `Dernière occurrence : ${d}`,
    users: (n) => `${n} ${plural(n, 'utilisateur', 'utilisateurs')}`,
    first: (d) => `première ${d}`,
    last: (d) => `dernière ${d}`,
    fix: 'Corriger avec un agent',
    fixOne: (key) => `Corriger ${key} avec un agent`,
    fixKey: 'Corriger avec un agent (f)',
    propose: 'Analyser et planifier',
    repropose: 'Relancer l’analyse',
    open: 'Ouvrir dans Sentry',
    setAside: (r, why) => `Mise de côté par le tri (${r}) : ${why}`,
    noAnalysis: 'Pas encore d’analyse. Claude Code lit le dépôt sans le modifier et rédige un diagnostic, un plan et ce qu’il faut vérifier.',
    proposing: 'Claude Code lit le code et prépare son plan (jusqu’à 2 minutes)…',
    failed: 'L’analyse n’a pas abouti :',
    analysis: 'Analyse',
    written: (w) => `écrite ${w} · lecture seule`,
    stack: 'Stack trace et contexte envoyés à Claude',
    selectN: (n) => `Cocher les ${n}`,
    noiseHead: (n) => `${n} ${plural(n, 'erreur', 'erreurs')} sans rien à corriger : une mise en production, un environnement local, un test ou un robot`,
    teamAsk: 'Pour toute l’équipe ?',
    resolveN: (n) => `Résoudre ${n}`,
    resolveAll: (n) => `Tout résoudre (${n})`,
    cancel: 'Annuler',
    staleHead: (n, d) => `${n} ${plural(n, 'erreur non résolue', 'erreurs non résolues')} sans événement depuis ${d} jours. Une erreur qui revient se rouvre dans Sentry. Le nombre de jours, jusqu’à 89, est retenu pour ce projet.`,
    staleAsk: 'Toutes les résoudre ?',
    staleNone: 'Rien d’oublié',
    staleNoneText: (d) => `Aucune erreur non résolue sans occurrence depuis ${d} jours.`,
    cols: { error: 'Erreur', triage: 'Tri', plan: 'Plan', user: 'Util.', freq: 'Occ.', new: 'Âge', date: 'Vue' },
    colHints: { user: 'Utilisateurs', freq: 'Occurrences', new: 'Âge, depuis la première occurrence', date: 'Dernière occurrence' },
    sortBy: (label) => `Trier par ${label.toLowerCase()}`,
    selection: 'Sélection',
    selected: (n) => ` ${plural(n, 'cochée', 'cochées')}`,
    mergeAsk: (n) => `Fusionner ${n} erreurs dans `,
    mergeAskEnd: ' ? Sentry garde une seule erreur pour tous leurs événements, pour toute l’équipe.',
    mergeN: (n) => `Fusionner ${n}`,
    merge: 'Fusionner dans Sentry',
    mergeNeeds: 'Fusionner demande deux erreurs d’un même projet Sentry',
    mergeTwo: 'deux pour fusionner',
    mergeOne: 'pas un seul projet',
    clear: 'Décocher',
    reading: 'Lecture de Sentry',
    readingText: 'Les erreurs non résolues des projets suivis, sur 14 jours.',
    connect: 'Connectez une organisation Sentry',
    connectText: 'Ajoutez le serveur, le slug de l’organisation et un jeton personnel. Le jeton reste dans le trousseau de votre système.',
    addAccount: 'Ajouter une organisation',
    accountOpened: 'Réglages › Extensions › Sentry est ouvert sur un nouveau compte.',
    agentOpened: 'Nouvel agent est ouvert avec l’erreur en contexte ; l’agent présente son plan et attend votre accord.',
    agentsOpened: 'Nouvel agent est ouvert avec les erreurs en contexte ; l’agent présente son plan et attend votre accord.',
    follow: 'Suivez un projet Sentry',
    followText: 'Choisissez les projets Sentry à suivre dans ce projet Squadron. Les erreurs arrivées ensuite sont notifiées et triées.',
    choose: 'Choisir les projets',
    unreadable: 'Sentry n’a pas pu être lu',
    unreadableText: 'Vérifiez l’organisation dans Réglages › Extensions › Sentry, puis actualisez.',
    noIssue: 'Aucune erreur non résolue',
    noIssueText: 'Rien de non résolu dans les projets Sentry suivis ces 14 derniers jours.',
    emptyFilter: 'Rien dans ce filtre.',
    triageFailed: (e) => `Le tri n’a pas abouti : ${e}`,
    footKeys: ['déplacer', 'cocher', 'ouvrir', 'tous les raccourcis'],
    auto: 'Les erreurs nouvelles et revenues sont analysées automatiquement.',
    manual: 'Analyse automatique coupée : a pour Analyser et planifier.',
    units: { min: 'min', h: 'h', d: 'j' },
  },
}
const T = (key, ...args) => {
  const v = TEXTS[lang][key] ?? TEXTS.en[key]
  return typeof v === 'function' ? v(...args) : v
}

let fmt
function formats() {
  fmt = {
    number: new Intl.NumberFormat(lang),
    relative: new Intl.RelativeTimeFormat(lang, { numeric: 'auto' }),
    short: new Intl.RelativeTimeFormat(lang, { numeric: 'auto', style: 'short' }),
    dateTime: new Intl.DateTimeFormat(lang, { dateStyle: 'medium', timeStyle: 'short' }),
  }
}
formats()

const S = { data: null, facet: 'all', sort: 'date', selected: new Set(), cursor: 0, expanded: '', context: {}, arm: '', busy: false, sorting: false, days: null, stale: null, staleMode: false, staleBusy: false, picking: false, projects: null, keys: false, note: '', error: '' }
const send = (type, extra = {}) => squadron.send({ ...extra, type, to: me, sort: S.sort })

const number = (n) => fmt.number.format(Number(n) || 0)
const fullDate = (iso) => (Date.parse(iso) ? fmt.dateTime.format(new Date(iso)) : '')

function when(iso) {
  const at = Date.parse(iso)
  if (!at) return ''
  const m = Math.round((at - Date.now()) / 60000)
  if (m > -1) return fmt.relative.format(0, 'minute')
  if (m > -60) return fmt.relative.format(m, 'minute')
  if (m > -1440) return fmt.relative.format(Math.round(m / 60), 'hour')
  return fmt.relative.format(Math.round(m / 1440), 'day')
}

function age(iso) {
  if (!Date.parse(iso)) return ''
  const u = T('units')
  const m = Math.max(0, Math.round((Date.now() - Date.parse(iso)) / 60000))
  return m < 60 ? `${m}${u.min}` : m < 2880 ? `${Math.round(m / 60)}${u.h}` : `${Math.round(m / 1440)}${u.d}`
}

function h(tag, props = {}, ...children) {
  const el = document.createElement(tag)
  for (const [k, v] of Object.entries(props)) {
    if (v === undefined || v === null || v === false) continue
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v)
    else if (k in el && k !== 'list') el[k] = v
    else el.setAttribute(k, v)
  }
  el.append(...children.flat(Infinity).filter((c) => c !== null && c !== undefined && c !== false))
  return el
}

const PATHS = {
  ext: 'M9 3h4v4M13 3L7.5 8.5M12 9.5V13H3V4h3.5',
  refresh: 'M13 8a5 5 0 1 1-1.6-3.7M13 2.5v3h-3',
  down: 'M4 6l4 4 4-4',
  check: 'M3.5 8.5l3 3 6-7',
  hide: 'M2 2l12 12M6.6 6.7a2 2 0 0 0 2.7 2.7M4.3 4.4C3 5.3 2.1 6.5 1.5 8c1.2 3 3.8 5 6.5 5 1.3 0 2.5-.4 3.5-1.1M7 3.1C7.3 3 7.7 3 8 3c2.7 0 5.3 2 6.5 5-.3.8-.8 1.6-1.3 2.2',
  close: 'M4 4l8 8M12 4l-8 8',
  agent: 'M5 3.5l7 4.5-7 4.5z',
  spark: 'M8 2v3M8 11v3M2 8h3M11 8h3M4 4l1.8 1.8M10.2 10.2L12 12M12 4l-1.8 1.8M4 12l1.8-1.8',
  logo: 'M8 2.5l6 10.5H2zM8 7v3M8 11.6v.1',
}
function ic(name) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  svg.setAttribute('viewBox', '0 0 16 16')
  svg.setAttribute('class', 'i')
  svg.setAttribute('aria-hidden', 'true')
  const p = document.createElementNS('http://www.w3.org/2000/svg', 'path')
  p.setAttribute('d', PATHS[name])
  svg.append(p)
  return svg
}

const inline = (text) =>
  text
    .split(/(`[^`]+`|\*\*[^*]+\*\*)/)
    .filter(Boolean)
    .map((p) => (p[0] === '`' && p.endsWith('`') && p.length > 2 ? h('code', {}, p.slice(1, -1)) : p.startsWith('**') && p.endsWith('**') && p.length > 4 ? h('strong', {}, p.slice(2, -2)) : p))

function blocks(lines) {
  const out = []
  let list = null
  const flush = () => list && (out.push(list), (list = null))
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i]
    if (/^\s*```/.test(l)) {
      flush()
      const code = []
      while (++i < lines.length && !/^\s*```/.test(lines[i])) code.push(lines[i])
      out.push(h('pre', {}, code.map((c, k) => [h('span', { className: /^\+(?!\+\+)/.test(c) ? 'add' : /^-(?!--)/.test(c) ? 'del' : '' }, c), k < code.length - 1 ? '\n' : ''])))
      continue
    }
    const item = l.match(/^\s*(\d+\.|[-*])\s+(.*)/)
    if (item) {
      const tag = /\d/.test(item[1]) ? 'OL' : 'UL'
      if (!list || list.tagName !== tag) flush(), (list = h(tag.toLowerCase()))
      list.append(h('li', {}, inline(item[2])))
    } else if (l.trim()) flush(), out.push(h('p', {}, inline(l)))
  }
  flush()
  return out
}

function analysis(text) {
  const parts = []
  for (const l of text.split('\n')) {
    const head = l.match(/^#{1,6}\s+(.*)/)
    if (head) parts.push({ title: head[1], lines: [] })
    else (parts.at(-1) || parts[parts.push({ title: '', lines: [] }) - 1]).lines.push(l)
  }
  const wide = (p) => /plan/i.test(p.title)
  const order = [...parts.filter((p) => !wide(p)), ...parts.filter(wide)]
  return h('div', { className: 'md' }, order.map((p) => h('section', { className: wide(p) ? 'wide' : '' }, p.title && h('h3', {}, p.title), blocks(p.lines))))
}

const keyOf = (x) => `${x.account}|${x.issue.id}`
const issues = () => S.data?.issues || []
const triage = () => S.data?.triage || { at: 0, groups: [], noise: [], errors: [] }
const byId = (account, id) => issues().find((x) => x.account === account && x.issue.id === id)
const noiseOf = (x) => triage().noise.find((n) => n.account === x.account && n.id === x.issue.id)
const groupOf = (x) => triage().groups.findIndex((g) => g.account === x.account && g.ids.includes(x.issue.id))
const accountsOf = (items) => [...new Set(items.map((x) => x.account))].map((a) => [a, items.filter((x) => x.account === a).map((x) => x.id)])
const reason = (r) => T('reasons')[r] || r

function statusTag(i) {
  const label = T('status')[i.substatus]
  return label && h('span', { className: i.substatus === 'new' ? 'tag' : 'tag err' }, label)
}

function setStatus(account, ids, status = 'resolved') {
  S.busy = true
  S.arm = ''
  send('status', { account, ids, status })
  ids.forEach((id) => S.selected.delete(`${account}|${id}`))
  if (S.stale) S.stale.issues = S.stale.issues.filter((x) => !(x.account === account && ids.includes(x.issue.id)))
  render()
}

const FACETS = {
  all: () => issues(),
  cause: () => issues().filter((x) => groupOf(x) >= 0),
  noise: () => issues().filter(noiseOf),
  ready: () => issues().filter((x) => x.proposal?.status === 'ready'),
  back: () => issues().filter((x) => x.issue.substatus === 'regressed'),
}

function items() {
  if (S.staleMode) return (S.stale?.issues || []).map((x) => ({ x }))
  if (S.facet === 'cause')
    return triage().groups.flatMap((g, k) => [{ group: g, k }, ...g.ids.map((id) => byId(g.account, id)).filter(Boolean).map((x) => ({ x }))])
  if (S.facet === 'noise') {
    const list = FACETS.noise()
    return list.length ? [{ noise: list }, ...list.map((x) => ({ x }))] : []
  }
  return FACETS[S.facet]().map((x) => ({ x }))
}
const rowsOnly = () => items().filter((it) => it.x).map((it) => it.x)

function focusRow(k) {
  const list = rowsOnly()
  if (!list.length) return
  const to = Math.max(0, Math.min(list.length - 1, k))
  document.activeElement?.blur()
  S.cursor = to
  render()
  document.querySelector(`[data-k="e${list[to].issue.id}"]`)?.focus()
}

function toggleOpen(x, idx) {
  S.cursor = idx
  S.expanded = S.expanded === keyOf(x) ? '' : keyOf(x)
  S.note = ''
  if (S.expanded && !S.context[x.issue.id]) send('detail', { account: x.account, id: x.issue.id })
  render()
}

function fix(list, bulk) {
  S.busy = true
  S.error = S.note = ''
  if (bulk) S.selected.clear()
  send('fix', { items: list.map((x) => ({ account: x.account, id: x.issue.id })) })
  render()
}

const mergeable = (picked) => picked.length >= 2 && picked.every((x) => x.account === picked[0].account && x.issue.project_id === picked[0].issue.project_id)

function merge(picked) {
  const one = picked[0]
  S.busy = true
  S.arm = ''
  S.selected.clear()
  send('merge', { account: one.account, project: one.issue.project_id, ids: picked.map((x) => x.issue.id) })
  render()
}

function armedOr(id, ask, label, go, idle) {
  return S.arm === id ? [h('span', { className: 'ask' }, ask), h('button', { className: 'sm', onclick: () => ((S.arm = ''), render()) }, T('cancel')), h('button', { className: 'sm danger', 'data-k': `${id}-go`, onclick: go }, label)] : idle
}

function listStale() {
  S.staleBusy = true
  S.staleMode = true
  S.expanded = ''
  send('stale', { days: Number(S.days) || 30 })
  render()
}

function toolbar() {
  return h(
    'div',
    { className: 'bar' },
    S.staleMode
      ? h('button', { className: 'facet', 'aria-pressed': 'true', 'aria-label': T('unstale'), 'data-k': 'unstale', onclick: () => ((S.staleMode = false), (S.arm = ''), render()) }, T('staleFacet', S.stale?.days ?? S.days), h('span', { className: 'n' }, S.stale ? S.stale.issues.length : '…'), ic('close'))
      : Object.entries(FACETS).map(([id, list]) => {
          const n = list().length
          return h('button', { className: 'facet', 'aria-pressed': String(S.facet === id), 'data-k': `f-${id}`, onclick: () => ((S.facet = id), (S.cursor = 0), (S.arm = ''), render()) }, T('facets')[id], h('span', { className: `n${id === 'ready' && n ? ' wait' : ''}` }, n))
        }),
    h('span', { className: 'grow' }),
    h(
      'span',
      { className: 'stalegroup' },
      h('label', { className: 'stalebox' }, T('notSeen'), h('input', { type: 'number', min: 1, max: 89, value: S.days ?? 30, 'aria-label': T('daysLabel'), oninput: (e) => (S.days = e.target.value), onkeydown: (e) => e.key === 'Enter' && listStale() }), T('days')),
      h('button', { className: 'sm', disabled: S.staleBusy, 'data-k': 'list', onclick: listStale }, S.staleBusy && h('span', { className: 'spin sm' }), T('list')),
      h('button', { className: 'icon', 'aria-label': T('refresh'), title: T('refresh'), disabled: S.busy, 'data-k': 'refresh', onclick: () => ((S.error = ''), (S.data = null), send('refresh'), render()) }, ic('refresh')),
    ),
  )
}

function projectMenu() {
  const d = S.data
  return h(
    'div',
    { className: 'menu', role: 'group', 'aria-label': T('followed') },
    S.projects === null
      ? h('div', { className: 'wait' }, T('loading'))
      : d.accounts.map((a) => [
          d.accounts.length > 1 && h('div', { className: 'lbl org' }, a.label),
          S.projects
            .filter((p) => p.account === a.id)
            .map((p) => {
              const on = d.follows.some((f) => f.account === p.account && String(f.project_id) === String(p.id))
              return h('label', {}, h('input', { type: 'checkbox', checked: on, onchange: (e) => send('follow', { account: p.account, project: String(p.id), slug: p.slug, on: e.target.checked }) }), h('span', { className: 'chip' }, p.slug), h('span', { className: 'sub' }, p.name))
            }),
        ]),
  )
}

function openPicker() {
  S.picking = true
  S.keys = false
  if (S.projects === null) send('projects')
  render()
}

function metaLine() {
  const d = S.data
  const t = triage()
  const total = d.total ?? d.issues.length
  return h(
    'div',
    { className: 'meta' },
    h('b', { title: T('totalHint') }, number(total)),
    T('unresolved', total),
    total > d.issues.length && T('shown', d.issues.length),
    d.follows.length > 0 && [' ·', d.follows.map((f) => h('span', { className: 'chip' }, f.slug))],
    h('button', { className: 'sm ghost', 'aria-expanded': String(S.picking), 'data-k': 'projects', onclick: () => (S.picking ? ((S.picking = false), render()) : openPicker()) }, T('projects'), ic('down')),
    h('span', { className: 'grow' }),
    S.sorting ? [h('span', { className: 'spin sm' }), T('sorting')] : t.at ? T('triaged', fmt.short.format(Math.round((t.at - Date.now()) / 60000), 'minute')) : T('notSorted'),
    h('button', { className: 'sm ghost', disabled: S.sorting || S.busy || !d.issues.length, 'data-k': 'resort', onclick: () => ((S.sorting = true), send('triage'), render()) }, T('resort')),
    h('button', { className: 'icon', 'aria-label': T('keys'), title: T('keysHint'), 'aria-expanded': String(S.keys), 'data-k': 'keys', onclick: () => ((S.keys = !S.keys), (S.picking = false), render()) }, h('span', { 'aria-hidden': 'true' }, '?')),
    S.picking && projectMenu(),
    S.keys && h('div', { className: 'keys', role: 'note' }, T('keyList').map(([k, v]) => [h('span', {}, k.split(' ').map((c) => [h('kbd', {}, c), ' '])), h('span', {}, v)])),
  )
}

function triageCell(x) {
  const g = groupOf(x)
  if (g >= 0) return h('span', { className: 'tag', title: triage().groups[g].subject }, T('cause', g + 1))
  const n = noiseOf(x)
  return n && h('span', { className: 'tag', title: n.why }, reason(n.reason))
}

function planCell(p) {
  if (!p) return h('span', { className: 'plan' }, '—')
  return h('span', { className: `plan ${p.status}` }, h('span', { className: 'd' }), T('plan')[p.status] || p.status)
}

function row(x, idx) {
  const i = x.issue
  const on = S.selected.has(keyOf(x))
  const open = S.expanded === keyOf(x)
  const n = S.facet === 'noise' && !S.staleMode && noiseOf(x)
  const narrow = !S.staleMode && [triageCell(x), x.proposal && planCell(x.proposal)].filter(Boolean)
  const out = [
    h(
      'tr',
      { className: ['row', on && 'picked', S.cursor === idx && 'cursor', open && 'opened'].filter(Boolean).join(' ') },
      h('td', { className: 'pick' }, !S.staleMode && h('input', { type: 'checkbox', checked: on, 'aria-label': T('select', i.short_id), 'data-k': `c${i.id}`, onchange: (e) => (e.target.checked ? S.selected.add(keyOf(x)) : S.selected.delete(keyOf(x)), (S.cursor = idx), render()) })),
      h(
        'td',
        {},
        h(
          'button',
          { className: 'err', title: i.title, 'aria-expanded': String(open), 'data-k': `e${i.id}`, onclick: () => toggleOpen(x, idx), onfocus: () => (S.cursor = idx) },
          h('span', { className: 'l1' }, h('span', { className: 'key' }, i.short_id), statusTag(i), h('span', { className: 't' }, i.title)),
          n && h('span', { className: 'why' }, n.why),
          h('span', { className: 'l2' }, h('span', { className: 'key' }, i.short_id), statusTag(i), narrow),
        ),
      ),
      h('td', { className: 'c-tri' }, !S.staleMode && triageCell(x)),
      h('td', { className: 'c-plan' }, !S.staleMode && planCell(x.proposal)),
      h('td', { className: 'r mono c-users' }, number(i.users)),
      h('td', { className: 'r mono strong' }, number(i.count)),
      h('td', { className: 'r mono c-age', title: T('firstSeen', fullDate(i.first_seen)) }, age(i.first_seen)),
      h('td', { className: 'r mono', title: T('lastSeen', fullDate(i.last_seen)) }, age(i.last_seen)),
      h(
        'td',
        {},
        h(
          'span',
          { className: 'acts' },
          !S.staleMode && h('button', { className: 'icon', 'aria-label': T('fixOne', i.short_id), title: T('fixKey'), disabled: S.busy, onclick: () => fix([x]) }, ic('agent')),
          h('button', { className: 'icon', 'aria-label': T('resolveOne', i.short_id), title: T('resolveKey'), disabled: S.busy, onclick: () => setStatus(x.account, [i.id]) }, ic('check')),
          !S.staleMode && h('button', { className: 'icon', 'aria-label': T('ignoreOne', i.short_id), title: T('ignoreKey'), disabled: S.busy, onclick: () => setStatus(x.account, [i.id], 'ignored') }, ic('hide')),
        ),
      ),
    ),
  ]
  if (open) out.push(expansion(x))
  return out
}

function expansion(x) {
  const i = x.issue
  const p = x.proposal
  const n = noiseOf(x)
  const act = (type, extra = {}) => () => ((S.busy = true), (S.error = S.note = ''), send(type, { account: x.account, id: i.id, ...extra }), render())
  const live = !S.staleMode
  return h(
    'tr',
    { className: 'exp' },
    h(
      'td',
      { colSpan: 9 },
      h('p', { className: 'title' }, i.title),
      h('p', { className: 'facts' }, i.culprit && [h('code', {}, i.culprit), ' · '], [T('substatus')[i.substatus] || i.substatus, i.level, i.project, T('users', i.users), T('first', fullDate(i.first_seen)), T('last', fullDate(i.last_seen))].filter(Boolean).join(' · ')),
      h(
        'div',
        { className: 'actions' },
        live && h('button', { className: 'primary', disabled: S.busy, 'data-k': 'fix', onclick: () => fix([x]) }, ic('agent'), T('fix'), h('kbd', {}, 'f')),
        live && h('button', { className: 'sm', disabled: S.busy || p?.status === 'running', 'data-k': 'propose', onclick: act('propose') }, ic('spark'), p ? T('repropose') : T('propose'), h('kbd', {}, 'a')),
        h('button', { className: 'sm', disabled: S.busy, 'data-k': 'x-resolve', onclick: () => setStatus(x.account, [i.id]) }, ic('check'), T('resolve'), h('kbd', {}, 'r')),
        live && h('button', { className: 'sm', disabled: S.busy, 'data-k': 'x-ignore', onclick: () => setStatus(x.account, [i.id], 'ignored') }, ic('hide'), T('ignore'), h('kbd', {}, 'i')),
        h('span', { className: 'grow' }),
        i.permalink && h('a', { className: 'ext', href: i.permalink }, T('open'), ic('ext')),
      ),
      S.note && h('p', { className: 'note', role: 'status' }, h('span', { className: 'dot' }), T(S.note)),
      n && h('p', { className: 'side' }, T('setAside', reason(n.reason), n.why)),
      live &&
        (!p
          ? h('p', { className: 'side' }, T('noAnalysis'))
          : p.status === 'running'
            ? h('div', { className: 'wait', role: 'status' }, h('span', { className: 'spin sm' }), T('proposing'))
            : p.status === 'failed'
              ? [h('p', { className: 'side', role: 'alert' }, T('failed')), h('pre', { className: 'err' }, p.text)]
              : [h('div', { className: 'ah' }, h('span', { className: 'lbl' }, T('analysis')), p.at && h('span', { className: 'when' }, T('written', when(new Date(p.at).toISOString())))), analysis(p.text)]),
      h('details', {}, h('summary', {}, T('stack')), h('pre', {}, S.context[i.id] || T('loading'))),
    ),
  )
}

function groupHead(g, k) {
  const first = byId(g.account, g.ids[0])
  return h(
    'tr',
    { className: 'ghead' },
    h(
      'td',
      { colSpan: 9 },
      h(
        'div',
        { className: 'gh' },
        h('span', { className: 'tag' }, T('cause', k + 1)),
        h('span', { className: 's' }, g.subject),
        first && h('span', { className: 'chip' }, first.issue.project),
        h('button', { className: 'sm', onclick: () => (g.ids.forEach((id) => S.selected.add(`${g.account}|${id}`)), render()) }, T('selectN', g.ids.length)),
      ),
    ),
  )
}

function noiseHead(list) {
  return h(
    'tr',
    { className: 'ghead' },
    h(
      'td',
      { colSpan: 9 },
      h(
        'div',
        { className: 'gh' },
        h('span', { className: 's' }, T('noiseHead', list.length)),
        armedOr('noise', T('teamAsk'), T('resolveN', list.length), () => accountsOf(list.map((x) => ({ account: x.account, id: x.issue.id }))).forEach(([a, ids]) => setStatus(a, ids)), h('button', { className: 'sm', disabled: S.busy, 'data-k': 'noise', onclick: () => ((S.arm = 'noise'), render()) }, T('resolveAll', list.length))),
      ),
    ),
  )
}

function table() {
  const its = items()
  const picked = issues().filter((x) => S.selected.has(keyOf(x)))
  const allOn = !S.staleMode && issues().length > 0 && picked.length === issues().length
  const cols = T('cols')
  const hints = T('colHints')
  const sortBtn = (v) => h('button', { className: 'sort', 'aria-pressed': String(S.sort === v), 'aria-label': T('sortBy', hints[v]), title: T('sortBy', hints[v]), onclick: () => ((S.sort = v), (S.data = null), send('refresh'), render()) }, cols[v], S.sort === v && ic('down'))
  const th = (v, cls, dir) => h('th', { className: `r ${cls}`, 'aria-sort': S.sort === v ? dir : 'none' }, sortBtn(v))
  let idx = -1
  return h(
    'table',
    {},
    h('colgroup', {}, ['pick', 'err', 'tri', 'plan', 'users', 'ev', 'age', 'last', 'act'].map((c) => h('col', { className: `c-${c}` }))),
    h(
      'thead',
      {},
      h(
        'tr',
        {},
        h('th', { className: 'pick' }, !S.staleMode && h('input', { type: 'checkbox', checked: allOn, 'aria-label': T('selectAll'), onchange: () => (allOn ? S.selected.clear() : issues().forEach((x) => S.selected.add(keyOf(x))), render()) })),
        h('th', { className: 'lbl' }, cols.error),
        h('th', { className: 'lbl c-tri' }, cols.triage),
        h('th', { className: 'lbl c-plan' }, cols.plan),
        th('user', 'c-users', 'descending'),
        th('freq', '', 'descending'),
        th('new', 'c-age', 'ascending'),
        th('date', '', 'ascending'),
        h('th', {}),
      ),
    ),
    h(
      'tbody',
      {},
      its.map((it) => (it.group ? groupHead(it.group, it.k) : it.noise ? noiseHead(it.noise) : row(it.x, ++idx))),
    ),
  )
}

function bulk(picked) {
  const one = picked[0]
  const list = picked.map((x) => ({ account: x.account, id: x.issue.id }))
  const all = (status) => accountsOf(list).forEach(([a, ids]) => setStatus(a, ids, status))
  const ok = mergeable(picked)
  return h(
    'div',
    { className: 'bulk', role: 'region', 'aria-label': T('selection') },
    S.arm === 'merge'
      ? [h('span', { className: 'ask' }, T('mergeAsk', picked.length), h('b', {}, one.issue.short_id), T('mergeAskEnd')), h('button', { className: 'sm', onclick: () => ((S.arm = ''), render()) }, T('cancel')), h('button', { className: 'sm danger', 'data-k': 'merge-go', onclick: () => merge(picked) }, T('mergeN', picked.length))]
      : [
          h('b', {}, picked.length),
          T('selected', picked.length),
          h('span', { className: 'sep' }),
          h('button', { className: 'sm', disabled: S.busy, 'data-k': 'bulk-fix', onclick: () => fix(picked, true) }, ic('agent'), T('fix'), h('kbd', {}, 'f')),
          h('button', { className: 'sm', disabled: S.busy, onclick: () => all('resolved') }, T('resolve'), h('kbd', {}, 'r')),
          h('button', { className: 'sm', disabled: S.busy, onclick: () => all('ignored') }, T('ignore'), h('kbd', {}, 'i')),
          h('button', { className: 'sm', disabled: S.busy || !ok, title: ok ? '' : T('mergeNeeds'), 'data-k': 'merge', onclick: () => ((S.arm = 'merge'), render()) }, T('merge'), h('kbd', {}, 'm')),
          !ok && h('span', { className: 'why' }, picked.length < 2 ? T('mergeTwo') : T('mergeOne')),
          h('button', { className: 'sm ghost', onclick: () => (S.selected.clear(), render()) }, T('clear'), h('kbd', {}, lang === 'fr' ? 'Échap' : 'Esc')),
        ],
  )
}

function empty(title, text, ...actions) {
  return h('div', { className: 'empty' }, h('div', { className: 'logo' }, ic('logo')), h('h2', {}, title), h('p', {}, text), actions)
}

const note = () => S.note && h('p', { className: 'note', role: 'status' }, h('span', { className: 'dot' }), T(S.note))

function main() {
  const d = S.data
  const alerts = (d.errors || []).map((e) => h('p', { className: 'alert', role: 'alert' }, e))
  if (!d.follows.length) return [metaLine(), alerts, empty(T('follow'), T('followText'), h('button', { className: 'primary', 'data-k': 'choose', onclick: openPicker }, T('choose')))]
  const t = triage()
  const picked = issues().filter((x) => S.selected.has(keyOf(x)))
  const s = S.stale
  const resolveStale = () => accountsOf(s.issues.map((x) => ({ account: x.account, id: x.issue.id }))).forEach(([a, ids]) => setStatus(a, ids))
  return [
    toolbar(),
    metaLine(),
    alerts,
    (t.errors || []).map((e) => h('p', { className: 'alert', role: 'alert' }, T('triageFailed', e))),
    S.staleMode && s && s.issues.length > 0 && h('div', { className: 'stalehead' }, h('span', {}, T('staleHead', s.issues.length, s.days)), h('span', { className: 'grow' }), armedOr('stale', T('staleAsk'), T('resolveN', s.issues.length), resolveStale, h('button', { className: 'sm', disabled: S.busy, 'data-k': 'stale', onclick: () => ((S.arm = 'stale'), render()) }, T('resolveAll', s.issues.length)))),
    S.staleMode && s && !s.issues.length && empty(T('staleNone'), T('staleNoneText', s.days)),
    !S.staleMode && !d.issues.length ? (alerts.length ? empty(T('unreadable'), T('unreadableText')) : empty(T('noIssue'), T('noIssueText'))) : !(S.staleMode && (!s || !s.issues.length)) && table(),
    !S.expanded && note(),
    !S.staleMode && S.facet !== 'all' && d.issues.length > 0 && !items().length && h('p', { className: 'note pad' }, T('emptyFilter')),
    h('p', { className: 'foot' }, h('span', {}, ['j', 'k'].map((k) => [h('kbd', {}, k), ' ']), T('footKeys')[0], ' · ', h('kbd', {}, 'x'), ' ', T('footKeys')[1], ' · ', h('kbd', {}, 'o'), ' ', T('footKeys')[2], ' · ', h('kbd', {}, '?'), ' ', T('footKeys')[3]), h('span', {}, d.auto ? T('auto') : T('manual'))),
    !S.staleMode && picked.length > 0 && bulk(picked),
  ]
}

function render() {
  const focus = document.activeElement?.dataset?.k
  const d = S.data
  let body
  if (!d) body = h('div', { className: 'empty', role: 'status' }, h('div', { className: 'spin' }), h('h2', {}, T('reading')), h('p', {}, T('readingText')))
  else if (!d.accounts.length) body = [empty(T('connect'), T('connectText'), h('button', { className: 'primary', 'data-k': 'account', disabled: S.busy, onclick: () => ((S.busy = true), send('account'), render()) }, T('addAccount'))), note()]
  else body = main()
  const app = document.getElementById('app')
  app.replaceChildren(...[S.error && h('p', { className: 'alert', role: 'alert' }, S.error), body].flat(Infinity).filter(Boolean))
  if (focus) app.querySelector(`[data-k="${CSS.escape(focus)}"]`)?.focus()
}

document.addEventListener('keydown', (e) => {
  if (!S.data || e.metaKey || e.ctrlKey || e.altKey || e.target.matches('input, select, textarea')) return
  const list = rowsOnly()
  const x = list[S.cursor]
  const picked = issues().filter((y) => S.selected.has(keyOf(y)))
  const targets = picked.length ? picked : x ? [x] : []
  const status = (st) => accountsOf(targets.map((y) => ({ account: y.account, id: y.issue.id }))).forEach(([a, ids]) => setStatus(a, ids, st))
  const live = x && !S.busy && !S.staleMode
  const keys = {
    j: () => focusRow(S.cursor + 1),
    ArrowDown: () => focusRow(S.cursor + 1),
    k: () => focusRow(S.cursor - 1),
    ArrowUp: () => focusRow(S.cursor - 1),
    x: () => x && !S.staleMode && (S.selected.has(keyOf(x)) ? S.selected.delete(keyOf(x)) : S.selected.add(keyOf(x)), render()),
    o: () => x && toggleOpen(x, S.cursor),
    r: () => targets.length && !S.busy && status('resolved'),
    i: () => targets.length && !S.busy && !S.staleMode && status('ignored'),
    m: () => !S.staleMode && mergeable(picked) && ((S.arm = 'merge'), render()),
    a: () => live && x.proposal?.status !== 'running' && ((S.busy = true), (S.expanded = keyOf(x)), send('propose', { account: x.account, id: x.issue.id }), render()),
    f: () => (picked.length ? !S.busy && !S.staleMode && fix(picked, true) : live && ((S.expanded = keyOf(x)), fix([x]))),
    '?': () => ((S.keys = !S.keys), (S.picking = false), render()),
    Escape: () => (S.arm ? (S.arm = '') : S.keys || S.picking ? (S.keys = S.picking = false) : S.expanded ? (S.expanded = '') : S.selected.clear(), render()),
  }
  if (e.key === 'Enter' && e.target.tagName !== 'BUTTON' && x) return e.preventDefault(), toggleOpen(x, S.cursor)
  if (keys[e.key]) e.preventDefault(), keys[e.key]()
})

squadron.on((msg) => {
  if (!msg || (msg.to !== me && msg.to !== '*')) return
  switch (msg.type) {
    case 'init':
      S.data = msg
      S.busy = S.sorting = false
      S.days ??= msg.days
      S.sort = msg.sort || S.sort
      S.selected = new Set((msg.issues || []).map(keyOf).filter((k) => S.selected.has(k)))
      S.cursor = Math.min(S.cursor, Math.max(0, rowsOnly().length - 1))
      return render()
    case 'stale':
      S.stale = msg
      S.staleBusy = false
      S.days = msg.days
      return render()
    case 'projects':
      S.projects = msg.projects
      if (msg.errors?.length) S.error = msg.errors.join(' · ')
      return render()
    case 'detail':
      S.context[msg.id] = msg.context
      return render()
    case 'proposal': {
      const x = byId(msg.account, msg.id)
      if (x) x.proposal = msg.proposal
      if (msg.to === me) S.busy = false
      return render()
    }
    case 'opened':
      S.busy = false
      S.note = msg.what === 'account' ? 'accountOpened' : msg.n > 1 ? 'agentsOpened' : 'agentOpened'
      return render()
    case 'changed':
      return send('refresh')
    case 'error':
      S.busy = S.sorting = S.staleBusy = false
      S.error = msg.message
      S.data ??= { accounts: [], follows: [], issues: [], errors: [] }
      return render()
  }
})

document.documentElement.lang = lang
render()
squadron.language((l) => {
  lang = pick(l)
  document.documentElement.lang = lang
  formats()
  render()
})
send('ready')
