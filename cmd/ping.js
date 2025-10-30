module.exports = {
  name: 'ping',
  description: 'Show Real Bot Ping',
  async run(client, message) {
    const start = Date.now()
    const sent = await message.channel.send('```ansi\n\u001b[1;33m> Pinging...\n```')
    const latency = Date.now() - start
    const apiPing = Math.round(client.ws.ping)

    const msg = `\`\`\`ansi
\u001b[1;31m╭──────────────────────────────╮
\u001b[1;31m           PING TEST
\u001b[1;31m╰──────────────────────────────╯

\u001b[1;36m> Message Latency:\u001b[0m  \u001b[1;37m${latency}ms\u001b[0m
\u001b[1;36m> API Latency:\u001b[0m      \u001b[1;37m${apiPing}ms\u001b[0m

\`\`\``

    sent.edit(msg).catch(() => {})
  }
}
