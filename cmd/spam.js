module.exports = {
  name: 'spam',
  description: 'Spam A Text Message Fast',
  async execute(message, args) {
    await message.delete().catch(() => {})

    const count = parseInt(args[0])
    const text = args.slice(1).join(' ')
    if (isNaN(count) || count < 1 || count > 100)
      return message.channel.send(`\`\`\`ansi
\u001b[1;31m> Please Provide A Number Between 1 And 100
\`\`\``)
    if (!text)
      return message.channel.send(`\`\`\`ansi
\u001b[1;33m> Please Provide A Message To Spam
\`\`\``)

    const promises = []
    for (let i = 0; i < count; i++) {
      promises.push(message.channel.send(text).catch(() => {}))
      await new Promise(r => setTimeout(r, 1)) 
    }

    await Promise.allSettled(promises)
    message.channel.send(`\`\`\`ansi
\u001b[1;32m> Sent ${count} Messages Successfully
\`\`\``)
  }
}
