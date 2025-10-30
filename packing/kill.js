const fs = require('fs')
const path = require('path')

module.exports = {
  name: 'kill',
  run: async (client, message, args) => {
    client.chatpack = client.chatpack || new Map()
    const chanId = message.channel.id
    const ansi = t =>
      "```ansi\n[1;31m╭──────────────────────────────╮\n[1;31m  " +
      t +
      "\n[1;31m╰──────────────────────────────╯[0m```"

    if (client.chatpack.get(chanId)?.running)
      return message.edit({ content: ansi('Already Running') })

    const target = message.mentions.users.first()
    const n = parseInt(args[1])
    const infinite = !Number.isFinite(n)
    const requested = infinite ? 0 : Math.min(Math.max(n || 0, 1), 50)
    if (!target) return message.edit({ content: ansi('Mention A User') })

    const filePath = path.join(process.cwd(), 'chatpack.txt')
    let lines
    try {
      lines = fs
        .readFileSync(filePath, 'utf8')
        .split(/\r?\n/)
        .map(l => l.trim())
        .filter(Boolean)
      if (!lines.length)
        return message.edit({ content: ansi('Chatpack Is Empty') })
    } catch {
      return message.edit({ content: ansi('Failed To Read Chatpack.Txt') })
    }

    await message.delete().catch(() => {})

    const sleep = ms => new Promise(r => setTimeout(r, ms))
    const pickLine = () => lines[Math.floor(Math.random() * lines.length)]
    const makePayload = () => {
      const pack = []
      for (let i = 0; i < 5; i++) pack.push('- ' + pickLine())
      return '```diff\n' + pack.join('\n') + '\n```\n<@' + target.id + '>'
    }

    const state = {
      running: true,
      queue: [],
      left: requested,
      infinite,
      baseDelay: 500
    }
    client.chatpack.set(chanId, state)

    const fillQueue = () => {
      if (state.infinite) while (state.queue.length < 10) state.queue.push(makePayload())
      else {
        const need = Math.min(10 - state.queue.length, state.left)
        for (let i = 0; i < need; i++) state.queue.push(makePayload())
        state.left -= need
      }
    }

    const safeSend = async content => {
      while (true) {
        try {
          await message.channel.send({ content })
          await sleep(state.baseDelay)
          break
        } catch (err) {
          if (err?.status === 429) {
            const wait = err?.retry_after ? err.retry_after * 1000 : 3000
            await sleep(wait + 1000)
          } else await sleep(2000)
        }
      }
    }

    const loop = async () => {
      while (state.running) {
        fillQueue()
        if (!state.queue.length && !state.infinite) break
        const msg = state.queue.shift()
        if (msg) await safeSend(msg)
      }
      state.running = false
      client.chatpack.delete(chanId)
      await message.channel.send({ content: ansi('Chatpack Stopped') }).catch(() => {})
    }

    await message.channel.send({ content: ansi('Chatpack Started') }).catch(() => {})
    fillQueue()
    loop()
  }
}
