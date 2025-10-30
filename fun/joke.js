const Discord = require("discord.js-selfbot-v13")
const jokes = [
  "Why Are Ducks Always On Time? Because They’re In The Pond!",
  "What’s A Bird In Winter? A Cold Bird.",
  "Why Don’t Skeletons Fight Each Other? Because They Don’t Have The Guts!",
  "What’s The Difference Between A Lemon And A Bicycle? Both Are Yellow, Except The Bicycle."
]

module.exports = {
  name: "joke",
  description: "Sends A Random Joke.",
  run: async (client, message, args) => {
    const joke = jokes[Math.floor(Math.random() * jokes.length)]
    message.channel.send(`> **${joke}**`)
  }
}
