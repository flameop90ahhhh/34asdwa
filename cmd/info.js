module.exports = {
  name: 'info',
  description: 'Show User Information',
  async execute(message, args) {
    await message.delete().catch(() => {})

    let user =
      message.mentions.users.first() ||
      message.client.users.cache.get(args[0]) ||
      message.author

    try {
      user = await message.client.users.fetch(user.id)
    } catch {}

    const nitro = type => {
      switch (type) {
        case 'NITRO_BOOST': return 'Nitro Boost'
        case 'NITRO_BASIC': return 'Nitro Basic'
        case 'NITRO_CLASSIC': return 'Nitro Classic'
        default: return 'No Nitro'
      }
    }

    const friends = user.mutualFriends || []
    const friendList = friends.size > 0
      ? [...friends.values()].map(u => u.username).join(', ')
      : 'No Mutual Friends'

    const connections = user.connectedAccounts?.length
      ? user.connectedAccounts.map(c => c.type).join(', ')
      : 'None'

    const banner = user.banner
      ? user.bannerURL({ dynamic: true, size: 4096 })
      : user.accentColor || '`None`'

    const decoration = user.avatarDecoration
      ? user.avatarDecorationURL()
      : 'No Decoration'

    const bio = user.bio || 'No Bio'

    const msg = `\`\`\`ansi
\u001b[1;31m╭──────────────────────────────╮
\u001b[1;31m        USER INFORMATION
\u001b[1;31m╰──────────────────────────────╯

\u001b[1;36m> Username:\u001b[0m        \u001b[1;37m${user.username}\u001b[0m
\u001b[1;36m> ID:\u001b[0m              \u001b[1;37m${user.id}\u001b[0m
\u001b[1;36m> Bot:\u001b[0m             \u001b[1;37m${user.bot ? 'Yes' : 'No'}\u001b[0m
\u001b[1;36m> Nitro:\u001b[0m           \u001b[1;37m${nitro(user.nitroType)}\u001b[0m
\u001b[1;36m> Connections:\u001b[0m     \u001b[1;37m${connections}\u001b[0m
\u001b[1;36m> Created:\u001b[0m         \u001b[1;37m<t:${Math.floor(user.createdTimestamp / 1000)}:R>\u001b[0m
\u001b[1;36m> Mutual Friends:\u001b[0m  \u001b[1;37m${friendList}\u001b[0m
\u001b[1;36m> Banner:\u001b[0m          \u001b[1;37m${banner}\u001b[0m
\u001b[1;36m> Decoration:\u001b[0m      \u001b[1;37m${decoration}\u001b[0m
\u001b[1;36m> About Me:\u001b[0m        \u001b[1;37m${bio}\u001b[0m

\`\`\``

    message.channel.send(msg)
  }
}
