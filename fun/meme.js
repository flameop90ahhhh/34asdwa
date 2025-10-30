const fetch = require('node-fetch')

module.exports = {
  name: 'meme',
  description: 'Send A Random Meme',
  run: async (client, message, args) => {
    try {
      const res = await fetch('https://meme-api.com/gimme')
      const json = await res.json()

      if (!json || !json.url) throw new Error('No meme url')

      await message.channel.send({ files: [json.url] })
    } catch (err) {
      console.error('[MEME ERROR]', err)
      message.channel.send('> **Failed To Load Meme**')
    }
  }
}
