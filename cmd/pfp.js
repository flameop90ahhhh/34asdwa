module.exports = {
  name: 'pfp',
  async execute(message, args) {
    message.delete().catch(() => {})

    let user = message.mentions.users.first()

    if (!user && args[0]) {
      try {
        user = await message.client.users.fetch(args[0])
      } catch {
        return message.channel.send(`> ** No User Found For \`${args[0]}\` **`)
      }
    }

    if (!user) user = message.author

    const avatar = user.displayAvatarURL({ dynamic: true, size: 4096 })

    message.channel.send(`${avatar}`)
  }
}
