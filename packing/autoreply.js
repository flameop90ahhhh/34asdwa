const fs = require('fs')
const path = require('path')

module.exports = {
  name: 'autoreply',
  run: async (client, message, args) => {
    const ansi = t => "```ansi\n[1;31m╭──────────────────────────────╮\n[1;31m  " + t + "\n[1;31m╰──────────────────────────────╯[0m```"
    const target = message.mentions.users.first()
    if (!target) return message.edit({ content: ansi('Mention A User') })

    const text = args.slice(1).join(' ')
    const filePath = path.join(process.cwd(), 'chatpack.txt')

    client.autoreply = client.autoreply || new Map()

    if (client.autoreply.has(target.id)) {
      client.autoreply.delete(target.id)
      return message.edit({ content: ansi('Autoreply Disabled For User') })
    }

    let lines = []
    if (!text) {
      try {
        lines = fs.readFileSync(filePath, 'utf8').split(/\r?\n/).map(l => l.trim()).filter(Boolean)
        if (!lines.length) return message.edit({ content: ansi('Chatpack Is Empty') })
      } catch {
        return message.edit({ content: ansi('Failed To Read Chatpack.Txt') })
      }
    }

    const pickLine = () => lines[Math.floor(Math.random() * lines.length)]
    client.autoreply.set(target.id, text || null)
    message.edit({ content: ansi('Autoreply Enabled For User') })

    if (!client._autoreplyListener) {
      client._autoreplyListener = true
      client.on('messageCreate', async msg => {
        if (!client.autoreply || !msg.author) return
        if (!client.autoreply.has(msg.author.id)) return
        const reply = client.autoreply.get(msg.author.id)
        const format = t => `> **# ${t}**`
        if (!reply) {
          try {
            const file = fs.readFileSync(filePath, 'utf8').split(/\r?\n/).map(l => l.trim()).filter(Boolean)
            if (file.length) await msg.reply({ content: format(file[Math.floor(Math.random() * file.length)]) })
          } catch {}
        } else {
          await msg.reply({ content: format(reply) }).catch(() => {})
        }
      })
    }
  }
}
