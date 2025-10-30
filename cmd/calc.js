module.exports = {
  name: 'calc',
  description: 'Calculate A Math Expression',
  async run(client, message, args) {
    await message.delete().catch(() => {})

    const input = args.join(' ')
    if (!input) {
      const m = await message.channel.send(`\`\`\`ansi
\u001b[1;31m> Please Provide A Math Expression
\`\`\``)
      return setTimeout(() => m.delete().catch(() => {}), 3000)
    }

    try {
      if (!/^[0-9+\-*/().\s]+$/.test(input))
        throw new Error('Invalid Characters Detected')

      const result = Function(`"use strict"; return (${input})`)()

      const m = await message.channel.send(`\`\`\`ansi
\u001b[1;31m╭──────────────────────────────╮
\u001b[1;31m           CALCULATOR
\u001b[1;31m╰──────────────────────────────╯

\u001b[1;36m> Expression:\u001b[0m  \u001b[1;37m${input}\u001b[0m
\u001b[1;36m> Result:\u001b[0m      \u001b[1;37m${result}\u001b[0m
\`\`\``)
    } catch {
      const m = await message.channel.send(`\`\`\`ansi
\u001b[1;31m> Invalid Expression
\`\`\``)
      setTimeout(() => m.delete().catch(() => {}), 3000)
    }
  }
}
