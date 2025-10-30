module.exports = {
  name: 'listen',
  description: 'Set Custom Listening Status',
  async run(client, message, args) {
    await message.delete().catch(() => {})

    const text = args.join(' ')
    if (!text) {
      const m = await message.channel.send(`\`\`\`ansi
\u001b[1;31m> Please Provide Text To Listen To
\`\`\``)
      return setTimeout(() => m.delete().catch(() => {}), 3000)
    }

    try {
      await client.user.setActivity(text, { type: 'LISTENING' })
      const m = await message.channel.send(`\`\`\`ansi
\u001b[1;31m╭──────────────────────────────╮
\u001b[1;31m        LISTENING STATUS
\u001b[1;31m╰──────────────────────────────╯

\u001b[1;36m> Now Listening:\u001b[0m  \u001b[1;37m${text}\u001b[0m
\`\`\``)
      setTimeout(() => m.delete().catch(() => {}), 3000)
    } catch {
      const m = await message.channel.send(`\`\`\`ansi
\u001b[1;31m> Failed To Set Listening Status
\`\`\``)
      setTimeout(() => m.delete().catch(() => {}), 3000)
    }
  }
}
