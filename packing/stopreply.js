module.exports = {
  name: 'stopreply',
  run: async (client, message) => {
    const ansi = t => "```ansi\n[1;31m╭──────────────────────────────╮\n[1;31m  " + t + "\n[1;31m╰──────────────────────────────╯[0m```"
    if (!client.autoreply || client.autoreply.size === 0)
      return message.edit({ content: ansi('No Active Autoreply') })

    client.autoreply.clear()
    message.edit({ content: ansi('All Autoreply Disabled') })
  }
}
