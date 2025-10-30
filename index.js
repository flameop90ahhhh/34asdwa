const { Client, Collection } = require('discord.js-selfbot-v13')
const fs = require('fs')
const path = require('path')
const config = require('./config.json')

const client = new Client()
client.commands = new Collection()

const commandFolders = ['cmd', 'fun', 'status', 'tools', 'packing', 'vc']

for (const folder of commandFolders) {
  const folderPath = path.join(__dirname, folder)
  if (!fs.existsSync(folderPath)) continue

  fs.readdirSync(folderPath).filter(file => file.endsWith('.js')).forEach(file => {
    try {
      const command = require(`${folderPath}/${file}`)
      if (command?.name) {
        client.commands.set(command.name, command)
      }
    } catch (err) {
      console.error(`Failed To Load Command ${file}:`, err)
    }
  })
}

fs.readdirSync('./event').filter(file => file.endsWith('.js')).forEach(file => {
  try {
    const event = require(`./event/${file}`)
    client.on(event.name, (...args) => event.execute(...args, client))
  } catch (err) {
    console.error(`Failed To Load Event ${file}:`, err)
  }
})

client.on('messageCreate', async message => {
  if (!message.content.startsWith(config.prefix)) return
  if (message.author.id !== client.user.id) return

  const args = message.content.slice(config.prefix.length).trim().split(/ +/)
  const name = args.shift().toLowerCase()
  const cmd = client.commands.get(name)
  if (!cmd) return

  try {
    if (cmd.run) await cmd.run(client, message, args)
    else if (cmd.execute) await cmd.execute(message, args, client)
    else message.channel.send('> **Command Invalid**')
  } catch (e) {
    console.error(e)
    message.channel.send('> **Command Failed**')
  }
})


client.login(config.token)
