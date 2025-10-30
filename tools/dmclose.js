module.exports = {
  name: "closedms",
  description: "Close All Your DMs",
  run: async (client, message, args) => {
    try {
      await message.edit('> **Closing All DMs...**')
      await message.delete().catch(() => false)

      client.channels.cache
        .filter(c => c.type === 1 || c.type === 3) // 1 = DM, 3 = GROUP_DM
        .forEach(c => c.delete().catch(() => false))
    } catch {
      message.channel.send('> **Failed To Close DMs**')
    }
  }
}
