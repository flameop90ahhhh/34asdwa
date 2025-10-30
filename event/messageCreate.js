const { trackedUsers } = require('../cmd/react')

const inflight = new Map()

module.exports = {
  name: 'messageCreate',
  execute: async (message, client) => {
    const selfId = client.user.id
    const authorId = message.author?.id
    if (!authorId || !message.content) return

    const isSelf = authorId === selfId
    const isTracked = trackedUsers.has(authorId)
    const isPinged = message.mentions?.has?.(selfId)
    const isSelfTracked = trackedUsers.has(selfId)

    let emojis = []
    if (isTracked) emojis = trackedUsers.get(authorId)
    if (isPinged && isSelfTracked) emojis = trackedUsers.get(selfId)
    if (isSelf && isSelfTracked) emojis = trackedUsers.get(selfId)
    if (!emojis?.length) return

    const key = message.channel.id
    if (!inflight.has(key)) inflight.set(key, { q: [], running: false, delay: 200, conc: 2 })
    const state = inflight.get(key)

    const resolved = resolveEmojis(client, emojis)
    state.q.push({ message, emojis: dedup(resolved) })
    if (!state.running) runQueue(key, state)
  }
}

function resolveEmojis(client, list) {
  const out = []
  for (const e of list) {
    if (e.startsWith('<') && e.endsWith('>')) out.push(e)
    else if (/^\d{17,20}$/.test(e)) {
      const ce = client.emojis.cache.get(e)
      if (ce) out.push(ce.identifier || ce.toString())
    } else out.push(e)
  }
  return out.filter(Boolean)
}

function dedup(arr) {
  const s = new Set()
  const out = []
  for (const x of arr) if (!s.has(x)) { s.add(x); out.push(x) }
  return out
}

async function runQueue(key, state) {
  state.running = true
  while (state.q.length) {
    const job = state.q.shift()
    await reactFast(job.message, job.emojis, state)
    await sleep(0)
  }
  state.running = false
}

async function reactFast(message, emojis, state) {
  let i = 0
  let rateUntil = 0
  let active = 0
  let idx = 0
  const next = async () => {
    while (active < state.conc && idx < emojis.length) {
      const now = Date.now()
      if (now < rateUntil) { await sleep(rateUntil - now); continue }
      const emoji = emojis[idx++]
      active++
      reactOne(message, emoji).then(rtt => {
        active--
        tune(state, rtt)
      }).catch(async err => {
        active--
        const retry = parseRetryMs(err)
        if (retry > 0) rateUntil = Date.now() + retry
        else rateUntil = Date.now() + Math.min(Math.max(Math.round(state.delay * 2), 200), 5000)
      })
      await sleep(Math.max(0, Math.round(state.delay / state.conc)))
    }
  }
  while (i < emojis.length) {
    await next()
    if (active === 0 && idx >= emojis.length) break
    i = idx
    await sleep(10)
  }
}

async function reactOne(message, emoji) {
  const t0 = Date.now()
  await message.react(emoji)
  return Date.now() - t0
}

function tune(state, rtt) {
  if (rtt > 900) state.delay = Math.min(Math.ceil(state.delay * 1.3), 2000)
  else if (rtt < 250) state.delay = Math.max(Math.floor(state.delay * 0.8), 60)
}

function parseRetryMs(err) {
  let ms = 0
  const raw = err?.rawError || err?.data || err
  if (raw && typeof raw === 'object') {
    if (raw.retry_after) ms = Math.max(ms, Math.ceil(Number(raw.retry_after) * 1000))
    if (raw.retryAfter) ms = Math.max(ms, Math.ceil(Number(raw.retryAfter) * 1000))
  }
  const h = err?.response?.headers
  if (h) {
    const v = h['retry-after'] || (typeof h.get === 'function' ? h.get('retry-after') : null)
    if (v) ms = Math.max(ms, Math.ceil(parseFloat(v) * 1000))
  }
  return ms
}

function sleep(ms) {
  return new Promise(r => setTimeout(r, ms))
}
