module.exports = {
  name: 'serverinfo',
  description: 'Show Server Information',
  async execute(message, args) {
    await message.delete().catch(() => {})

    const guild = message.client.guilds.cache.get(args[0]) || message.guild
    if (!guild)
      return message.channel.send(`\`\`\`ansi
\u001b[1;31m> Server Not Found
\`\`\``)

    const tier = guild.premiumTier === 'NONE' ? '0' : guild.premiumTier.split('TIER_')[1]

    const msg = `\`\`\`ansi
\u001b[1;31m╭──────────────────────────────╮
\u001b[1;31m          SERVER INFO
\u001b[1;31m╰──────────────────────────────╯

\u001b[1;36m> Name:\u001b[0m              \u001b[1;37m${guild.name}\u001b[0m
\u001b[1;36m> ID:\u001b[0m                \u001b[1;37m${guild.id}\u001b[0m
\u001b[1;36m> Owner:\u001b[0m             \u001b[1;37m<@${guild.ownerId}>\u001b[0m
\u001b[1;36m> Members:\u001b[0m           \u001b[1;37m${guild.memberCount}\u001b[0m
\u001b[1;36m> Roles:\u001b[0m             \u001b[1;37m${guild.roles.cache.size}\u001b[0m
\u001b[1;36m> Channels:\u001b[0m          \u001b[1;37m${guild.channels.cache.size}\u001b[0m
\u001b[1;36m> Boost Level:\u001b[0m       \u001b[1;37m${tier}/3\u001b[0m
\u001b[1;36m> Boost Count:\u001b[0m       \u001b[1;37m${guild.premiumSubscriptionCount}\u001b[0m
\u001b[1;36m> Created:\u001b[0m           \u001b[1;37m<t:${Math.floor(guild.createdTimestamp / 1000)}:R>\u001b[0m
\u001b[1;36m> AFK Channel:\u001b[0m       \u001b[1;37m${guild.afkChannel ? `<#${guild.afkChannelId}>` : 'None'}\u001b[0m
\u001b[1;36m> Rules Channel:\u001b[0m     \u001b[1;37m${guild.rulesChannel ? `<#${guild.rulesChannelId}>` : 'None'}\u001b[0m
\u001b[1;36m> Icon:\u001b[0m              \u001b[1;37m${guild.icon ? guild.iconURL({ dynamic: true, size: 4096 }) : 'None'}\u001b[0m
\u001b[1;36m> Banner:\u001b[0m            \u001b[1;37m${guild.banner ? guild.bannerURL({ dynamic: true, size: 4096 }) : 'None'}\u001b[0m
\u001b[1;36m> Splash:\u001b[0m            \u001b[1;37m${guild.splash ? guild.splashURL() : 'None'}\u001b[0m
\u001b[1;36m> Description:\u001b[0m       \u001b[1;37m${guild.description || 'None'}\u001b[0m

\u001b[1;32mMADE BY FLAME\u001b[0m
\`\`\``

    message.channel.send(msg)
  }
}
