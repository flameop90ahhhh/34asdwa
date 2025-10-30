module.exports = {
  name: 'unafk',
  description: 'Remove AFK Status',
  async execute(message, args) {
    await message.delete().catch(() => {})

    if (!message.client.afk) {
      return message.channel.send(`\`\`\`ansi
\u001b[1;33m> You Are Not AFK
\`\`\``)
    }

    delete message.client.afk
    message.channel.send(`\`\`\`ansi
\u001b[1;32m> AFK Removed
\`\`\``)
  }
}
