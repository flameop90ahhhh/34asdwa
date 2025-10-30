const { Client } = require('discord.js-selfbot-v13')

module.exports = {
  name: 'tokeninfo',
  async execute(message, args) {
    message.delete().catch(() => {})

    const token = args[0]
    if (!token) return message.channel.send('> ** Please Provide A Token **')

    const data = await getTokenInfo(token)
    if (!data) return message.channel.send('> ** Invalid Or Expired Token **')

    message.channel.send(`> ** TOKEN INFO **
> ** Username ** ➜ \`${data.username}\`
> ** ID ** ➜ \`${data.id}\`
> ** Bot ** ➜ \`${data.bot}\`
> ** Servers ** ➜ \`${data.guilds}\`
> ** Channels ** ➜ \`${data.channels}\`
> ** Users ** ➜ \`${data.users}\`
> ** Bots ** ➜ \`${data.bots}\`
> ** Admin In ** ➜ \`${data.adminGuilds}\` Guilds
> ** Owner Of ** ➜ \`${data.ownerGuilds}\` Guilds
> ** Emojis ** ➜ \`${data.emojis}\`
> ** Email ** ➜ \`${data.email}\`
> ** Phone ** ➜ \`${data.phone}\``)
  }
}

async function getTokenInfo(token) {
  try {
    const client = new Client({ checkUpdate: false })
    await client.login(token)

    const user = client.user
    const guilds = client.guilds.cache
    const channels = client.channels.cache
    const users = client.users.cache

    const info = {
      username: user.username,
      id: user.id,
      bot: user.bot ? 'Yes' : 'No',
      guilds: guilds.size,
      channels: channels.size,
      users: users.size,
      bots: users.filter(u => u.bot).size,
      adminGuilds: guilds.filter(g => g.members.me.permissions.has('ADMINISTRATOR')).size,
      ownerGuilds: guilds.filter(g => g.ownerId === user.id).size,
      emojis: client.emojis.cache.size,
      email: user.emailAddress || 'None',
      phone: user.phoneNumber || 'None'
    }

    client.destroy()
    return info
  } catch {
    return false
  }
}
