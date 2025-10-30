const Discord = require("discord.js-selfbot-v13")

module.exports = {
  name: "coinflip",
  description: "Flips A Coin. Choose Heads Or Tails.",
  run: async (client, message, args) => {
    if (!args.length || (args[0].toLowerCase() !== 'heads' && args[0].toLowerCase() !== 'tails')) {
      return message.edit('> **Choose `Heads` Or `Tails`**')
    }

    const userChoice = args[0].toLowerCase()
    const choices = ['heads', 'tails']
    const botChoice = choices[Math.floor(Math.random() * choices.length)]

    const result = userChoice === botChoice ? '> **You Won**' : '> **You Lost**'

    message.edit(`> **You Picked \`${userChoice}\` | Coin Landed On \`${botChoice}\` | ${result}**`)
  }
}
