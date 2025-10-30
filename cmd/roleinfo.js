module.exports = {
  name: 'roleinfo',
  description: 'Show All Server Roles',
  async execute(message, args) {
    await message.delete().catch(() => {})

    const guild = message.guild
    if (!guild)
      return message.channel.send(`\`\`\`ansi
\u001b[1;31m> Guild Not Found
\`\`\``)

    const roles = guild.roles.cache
      .filter(r => r.name !== '@everyone')
      .sort((a, b) => b.position - a.position)

    if (!roles.size)
      return message.channel.send(`\`\`\`ansi
\u001b[1;33m> No Roles Found
\`\`\``)

    const formatted = roles.map(r => `\u001b[1;36m> ${r.name}\u001b[0m  \u001b[1;37m|\u001b[0m  \u001b[1;37m${r.id}\u001b[0m`).join('\n')
    const chunks = split(formatted, 1800)

    for (const chunk of chunks) {
      const msg = `\`\`\`ansi
\u001b[1;31m╭──────────────────────────────╮
\u001b[1;31m           ROLE INFO
\u001b[1;31m╰──────────────────────────────╯

${chunk}

\u001b[1;32mMADE BY FLAME\u001b[0m
\`\`\``
      await message.channel.send(msg)
    }
  }
}

function split(text, max) {
  const lines = text.split('\n')
  const chunks = []
  let current = ''
  for (const line of lines) {
    if ((current + line + '\n').length > max) {
      chunks.push(current)
      current = ''
    }
    current += line + '\n'
  }
  if (current) chunks.push(current)
  return chunks
}
