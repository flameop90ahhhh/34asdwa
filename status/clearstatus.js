module.exports = {
  name: 'cs',
  description: 'Clear Current Status',
  async run(client, message) {
    await message.delete().catch(() => {})

    try {
      await client.user.setActivity(null)
      const m = await message.channel.send(`\`\`\`ansi
\u001b[1;32m> Cleared All Active Status Successfully
\`\`\``)
      setTimeout(() => m.delete().catch(() => {}), 3000)
    } catch {
      const m = await message.channel.send(`\`\`\`ansi
\u001b[1;31m> Failed To Clear Status
\`\`\``)
      setTimeout(() => m.delete().catch(() => {}), 3000)
    }
  }
}
