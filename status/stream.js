module.exports = {
  name: 'stream',
  description: 'Set Custom Streaming Status',
  async run(client, message, args) {
    await message.delete().catch(() => {})

    const text = args.join(' ')
    if (!text) {
      const m = await message.channel.send(`\`\`\`ansi
\u001b[1;31m> Please Provide Stream Title
\`\`\``)
      return setTimeout(() => m.delete().catch(() => {}), 3000)
    }

    try {
      await client.user.setActivity(text, {
        type: 'STREAMING',
        url: 'https://twitch.tv/yourchannel'
      })
      const m = await message.channel.send(`\`\`\`ansi
\u001b[1;31m╭──────────────────────────────╮
\u001b[1;31m        STREAMING STATUS
\u001b[1;31m╰──────────────────────────────╯

\u001b[1;36m> Now Streaming:\u001b[0m  \u001b[1;37m${text}\u001b[0m
\`\`\``)
      setTimeout(() => m.delete().catch(() => {}), 3000)
    } catch {
      const m = await message.channel.send(`\`\`\`ansi
\u001b[1;31m> Failed To Set Streaming Status
\`\`\``)
      setTimeout(() => m.delete().catch(() => {}), 3000)
    }
  }
}
