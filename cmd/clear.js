module.exports = {
  name: 'clear',
  run: async (client, message, args) => {
    const count = parseInt(args[0])
    if (isNaN(count) || count < 1 || count > 50)
      return message.channel.send(`\`\`\`ansi
\u001b[1;31m> Enter A Number Between 1 And 50
\`\`\``)

    try {
      const messages = await message.channel.messages.fetch({ limit: 100 })
      const own = messages.filter(m => m.author.id === client.user.id).first(count)
      if (!own.length)
        return message.channel.send(`\`\`\`ansi
\u001b[1;33m> No Messages Found
\`\`\``)

      for (const msg of own) msg.delete().catch(() => {})
      const done = await message.channel.send(`\`\`\`ansi
\u001b[1;32m> Deleted ${own.length} Messages Successfully
\`\`\``)
      setTimeout(() => done.delete().catch(() => {}), 3000)
    } catch (e) {
      message.channel.send(`\`\`\`ansi
\u001b[1;31m> Command Failed
\`\`\``)
    }
  }
}
