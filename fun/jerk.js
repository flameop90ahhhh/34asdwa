const fs = require('fs')
const Discord = require('discord.js-selfbot-v13')

module.exports = {
  name: "jerk",
  description: "The Best Command",
  run: async (client, message, args) => {
    const animation = [
      "8=:fist:==D",
      "8==:fist:=D",
      "8===:fist:D",
      "8==:fist:=D",
      "8=:fist:==D",
      "8:fist:===D",
      "8=:fist:==D",
      "8==:fist:=D",
      "8===:fist:D",
      "8==:fist:=D:sweat_drops:",
      "8===:fist:D:sweat_drops:"
    ]

    const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

    for (let i = 0; i < animation.length; i++) {
      try {
        await message.edit(animation[i])
        await delay(500)
      } catch (error) {
        console.error("Error While Editing Message:", error)
      }
    }
  }
}
