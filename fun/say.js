const Discord = require("discord.js-selfbot-v13")

module.exports = {
  name: "webhooksay",
  description: "Say Something As Another User (Using Webhook)",
  run: async (client, message, args) => {
    try {
      if (!message.guild)
        return message.edit('> **Use This Command In A Server**')

      if (!message.member.permissions.has("MANAGE_WEBHOOKS"))
        return message.edit('> **You Don’t Have Permission To Use This**')

      if (!args[0])
        return message.edit('> **Mention A User**')

      if (!args[1])
        return message.edit('> **Provide Text To Send**')

      const user =
        message.mentions.users.first() ||
        client.users.cache.get(args[0]) ||
        await client.users.fetch(args[0]).catch(() => null)

      if (!user)
        return message.edit(`> **No User Found For \`${args[0]}\`**`)

      await message.delete().catch(() => false)

      const webhook = await message.channel.createWebhook(user.username, {
        avatar: user.displayAvatarURL({ dynamic: true })
      }).catch(() => null)

      if (!webhook)
        return message.channel.send('> **Failed To Create Webhook**')

      await webhook.send(args.slice(1).join(' ')).catch(() => null)

      await webhook.delete().catch(() => false)
    } catch {
      message.channel.send('> **Command Failed**')
    }
  }
}
