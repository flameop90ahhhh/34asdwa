const { exec } = require('child_process')

module.exports = {
  name: 'iping',
  description: 'Ping An IP Or Domain 4 Times And Return Output',
  async run(client, message, args) {
    const target = args[0]
    if (!target)
      return message.channel.send(`\`\`\`ansi
\u001b[1;31m> Provide An IP Or Domain To Ping
\`\`\``)

    await message.edit(`\`\`\`ansi
\u001b[1;33m> Pinging ${target}...
\`\`\``)

    const cmd = process.platform === 'win32' ? `ping -n 4 ${target}` : `ping -c 4 ${target}`

    exec(cmd, (err, stdout, stderr) => {
      if (err || stderr)
        return message.edit(`\`\`\`ansi
\u001b[1;31m> Ping Failed
\`\`\``)

      const output = stdout.toString().trim()
      const cleanOutput =
        output.length > 1800
          ? output.slice(0, 1800) + '\n\u001b[1;33m(Output Truncated)\u001b[0m'
          : output

      message.edit(`\`\`\`ansi
\u001b[1;31m╭──────────────────────────────╮
\u001b[1;31m           PING RESULT
\u001b[1;31m╰──────────────────────────────╯

\u001b[1;37m${cleanOutput}\u001b[0m

\u001b[1;32mMADE BY FLAME\u001b[0m
\`\`\``)
    })
  }
}
