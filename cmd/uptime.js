module.exports = {
  name: 'uptime',
  description: 'Show Bot Uptime',
  async execute(message, args) {
    await message.delete().catch(() => {})

    const total = process.uptime()
    const hours = Math.floor(total / 3600)
    const minutes = Math.floor((total % 3600) / 60)
    const seconds = Math.floor(total % 60)

    const msg = `\`\`\`ansi
\u001b[1;31m╭──────────────────────────────╮
\u001b[1;31m             UPTIME
\u001b[1;31m╰──────────────────────────────╯

\u001b[1;36m> Bot Uptime:\u001b[0m  \u001b[1;37m${hours}h ${minutes}m ${seconds}s\u001b[0m

\u001b[1;32mMADE BY FLAME\u001b[0m
\`\`\``

    message.channel.send(msg)
  }
}
