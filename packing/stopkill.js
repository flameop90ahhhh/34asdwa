module.exports = {
  name: 'stopkill',
  description: 'Stop Active Chatpack',
  async run(client, message) {
    await message.delete().catch(() => {})
    client.chatpack = client.chatpack || new Map()
    const state = client.chatpack.get(message.channel.id)

    if (!state?.running) {
      const m = await message.channel.send("```ansi\n\u001b[1;33m> No Active Chatpack\n```")
      return setTimeout(() => m.delete().catch(() => {}), 3000)
    }

    state.running = false
    client.chatpack.delete(message.channel.id)
    await message.channel.send("```ansi\n\u001b[1;32m> Chatpack Stopped Instantly\n```").catch(() => {})
  }
}
