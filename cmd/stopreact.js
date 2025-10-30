const { trackedUsers } = require('./react')

module.exports = {
  name: 'stopreact',
  description: 'Disable Auto React For Mentioned Users',
  async run(client, message, args) {
    await message.delete().catch(() => {})

    const mentions = message.mentions.users
    if (mentions.size < 1)
      return message.channel.send(`\`\`\`ansi
\u001b[1;31m> Mention At Least 1 User
\`\`\``)

    let removed = 0
    for (const [id] of mentions) {
      if (trackedUsers.has(id)) {
        trackedUsers.delete(id)
        removed++
      }
    }

    if (removed === 0)
      return message.channel.send(`\`\`\`ansi
\u001b[1;33m> No Mentioned User Had Auto React Enabled
\`\`\``)

    message.channel.send(`\`\`\`ansi
\u001b[1;32m> Auto React Disabled For ${removed} Users
\`\`\``)
  }
}
