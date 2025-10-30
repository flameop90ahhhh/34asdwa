module.exports = {
  name: 'rizz',
  description: 'Send A Flirty Message With A Rice Twist',
  run: async (client, message, args) => {
    const rizzLines = [
      "You're as soft as perfectly steamed rice.",
      "If I were a grain of rice, I'd be honored to be in your bowl.",
      "Your smile shines like sunlight on a rice field.",
      "You're the rice to my curry — the key ingredient in my life.",
      "Like rice, you fill my heart with warmth and happiness."
    ]

    const pick = rizzLines[Math.floor(Math.random() * rizzLines.length)]
    message.edit(pick)
  }
}
