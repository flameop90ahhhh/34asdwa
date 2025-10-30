const trackedUsers = new Map()

module.exports = {
  name: 'react',
  description: 'Auto React To Mentioned Users',
  async run(client, message, args) {
    await message.delete().catch(() => {})

    const mentions = message.mentions.users
    const raw = message.content.replace(/<@!?(\d+)>/g, '').replace(/^.*?\s/, '').trim()
    const emojis = Array.from(
      raw.matchAll(
        /<a?:\w+:\d+>|[\u{1F1E6}-\u{1F1FF}\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]|^\d{17,20}$/gu
      )
    )
      .map(m => m[0])
      .slice(0, 10)

    if (mentions.size < 1)
      return message.channel.send(`\`\`\`ansi
\u001b[1;31m> Mention At Least 1 User
\`\`\``)

    const unique = [...new Set(emojis.length ? emojis : ['🖕'])]

    if (mentions.size > 10)
      return message.channel.send(`\`\`\`ansi
\u001b[1;33m> Max 10 Users Allowed
\`\`\``)

    for (const [id] of mentions) trackedUsers.set(id, unique)

    message.channel.send(`\`\`\`ansi
\u001b[1;32m> Auto React Enabled For ${mentions.size} Users
\`\`\``)
  }
}

module.exports.trackedUsers = trackedUsers
