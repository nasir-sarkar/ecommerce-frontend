const memory = new Map()
const inflight = new Map()
const PREFIX = 'cf:'

const RULES = [
  { test: /\/flash-sale/,                       ttl: 5 * 60 * 1000,   staleMax: 2 * 60 * 1000 },
  { test: /\/(home|products|blogs)(\/|\?|$)/,   ttl: 5 * 60 * 1000,   staleMax: 30 * 60 * 1000 },
  { test: /\/(categories|brands|footer|policy|contact\/info)/, ttl: 15 * 60 * 1000, staleMax: 60 * 60 * 1000 },
]

const ruleFor = url => RULES.find(r => r.test.test(url))

const hasAuth = options => {
  const h = options && options.headers
  if (!h) return false
  if (typeof Headers !== 'undefined' && h instanceof Headers) return h.has('Authorization')
  return Object.keys(h).some(k => k.toLowerCase() === 'authorization')
}

const readStore = key => {
  try {
    const raw = sessionStorage.getItem(PREFIX + key)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

const writeStore = (key, entry) => {
  try {
    sessionStorage.setItem(PREFIX + key, JSON.stringify(entry))
  } catch {
    try {
      Object.keys(sessionStorage)
        .filter(k => k.startsWith(PREFIX))
        .forEach(k => sessionStorage.removeItem(k))
    } catch { /* ignore */ }
  }
}

const getEntry = key => memory.get(key) || readStore(key)

const toResponse = entry =>
  new Response(entry.body, {
    status: entry.status,
    headers: { 'Content-Type': entry.type || 'application/json' },
  })

const network = (url, options) => {
  if (inflight.has(url)) return inflight.get(url)
  const p = fetch(url, options)
    .then(async res => {
      if (res.ok) {
        const body = await res.clone().text()
        const entry = {
          t: Date.now(),
          status: res.status,
          type: res.headers.get('Content-Type'),
          body,
        }
        memory.set(url, entry)
        writeStore(url, entry)
      }
      return res
    })
    .finally(() => inflight.delete(url))
  inflight.set(url, p)
  return p
}

export default function cachedFetch(input, options) {
  const url = typeof input === 'string' ? input : input && input.url
  const method = ((options && options.method) || 'GET').toUpperCase()
  const rule = typeof url === 'string' ? ruleFor(url) : null

  if (!rule || method !== 'GET' || hasAuth(options)) {
    return fetch(input, options)
  }

  const entry = getEntry(url)
  if (entry) {
    const age = Date.now() - entry.t
    if (age < rule.ttl) return Promise.resolve(toResponse(entry))
    if (age < rule.staleMax) {
      network(url, options).catch(() => {})
      return Promise.resolve(toResponse(entry))
    }
  }

  return network(url, options).then(res => res.clone())
}
