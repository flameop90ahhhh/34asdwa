const fs = require('fs')
const path = require('path')
const config = require('../config.json')

module.exports = {
  name: 'help',
  description: 'Show Help Menu',
  async execute(message, args) {
    await message.delete().catch(() => {})

    const input = args[0]?.toLowerCase()
    const validSections = ['cmd', 'tools', 'status', 'vc', 'packing', 'fun','nsfw']
    const prefix = config.prefix

    if (input && validSections.includes(input)) {
      const folderPath = path.join(__dirname, `../${input}`)
      if (!fs.existsSync(folderPath))
        return message.channel.send('> **Folder Not Found Or Invalid Section**')

      const files = fs.readdirSync(folderPath).filter(f => f.endsWith('.js'))
      const cmds = files.map(file => {
        try {
          const cmd = require(`${folderPath}/${file}`)
          return cmd.name ? `\u001b[1;36m${prefix}${cmd.name}\u001b[0m` : null
        } catch {
          return null
        }
      }).filter(Boolean).join('\n')

      const msg = `\`\`\`ansi
\u001b[1;31m╭──────────────────────────────╮
\u001b[1;31m  ${input.toUpperCase()}
\u001b[1;31m╰──────────────────────────────╯

${cmds || '\u001b[1;33mNo Commands Found\u001b[0m'}

\u001b[1;32mMADE BY FLAME\u001b[0m
\`\`\``

      return message.channel.send(msg)
    }

    const msg = `\`\`\`ansi
\u001b[1;31m╭──────────────────────────────╮
\u001b[1;31m              HELP
\u001b[1;31m╰──────────────────────────────╯

\u001b[1;34m${prefix}help cmd\u001b[0m     \u001b[2m— Core Commands\u001b[0m
\u001b[1;34m${prefix}help fun\u001b[0m     \u001b[2m— Fun Commands\u001b[0m
\u001b[1;34m${prefix}help packing\u001b[0m      \u001b[2m— Packing Commands\u001b[0m
\u001b[1;34m${prefix}help tools\u001b[0m   \u001b[2m— Utility Tools\u001b[0m
\u001b[1;34m${prefix}help vc\u001b[0m      \u001b[2m— Voice Commands\u001b[0m
\u001b[1;34m${prefix}help nsfw\u001b[0m      \u001b[2m— Heheheaheheh\u001b[0m
\u001b[1;34m${prefix}help status\u001b[0m  \u001b[2m— Status Setters\u001b[0m

\u001b[1;32mMADE BY FLAME\u001b[0m
\`\`\``

    return message.channel.send(msg)
  }
}
