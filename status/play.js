module.exports = {
  name: 'play',
  description: 'Set Custom Playing Status',
  async run(client, message, args) {
    await message.delete().catch(() => {})

    const text = args.join(' ')
    if (!text) {
      const m = await message.channel.send(`\`\`\`ansi
\u001b[1;31m> Please Provide Text To Play
\`\`\``)
      return setTimeout(() => m.delete().catch(() => {}), 3000)
    }

    try {
      await client.user.setActivity(text, { type: 'PLAYING' })
      const m = await message.channel.send(`\`\`\`ansi
\u001b[1;31m╭──────────────────────────────╮
\u001b[1;31m         PLAYING STATUS
\u001b[1;31m╰──────────────────────────────╯

\u001b[1;36m> Now Playing:\u001b[0m  \u001b[1;37m${text}\u001b[0m
\`\`\``)
      setTimeout(() => m.delete().catch(() => {}), 3000)
    } catch {
      const m = await message.channel.send(`\`\`\`ansi
\u001b[1;31m> Failed To Set Playing Status
\`\`\``)
      setTimeout(() => m.delete().catch(() => {}), 3000)
    }
  }
}
