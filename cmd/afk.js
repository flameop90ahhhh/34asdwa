module.exports = {
  name: 'afk',
  async execute(message, args) {
    message.delete().catch(() => {})

    const reason = args.length ? args.join(' ') : 'No Reason'
    message.client.afk = {
      reason,
      cooldowns: new Map()
    }

    message.channel.send(`> ** AFK Set: ${reason} **`)
  }
}
