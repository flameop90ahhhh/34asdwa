const fetch = (...args) => import('node-fetch').then(({ default: fetch }) => fetch(...args))

module.exports = {
  name: 'ipinfo',
  description: 'Get Info About An IP Address',
  async run(client, message, args) {
    await message.delete().catch(() => {})

    const ip = args[0]
    if (!ip)
      return message.channel.send(`\`\`\`ansi
\u001b[1;31m> Please Provide An IP Address
\`\`\``)

    try {
      const res = await fetch(`http://ip-api.com/json/${ip}?fields=status,message,country,regionName,city,zip,isp,org,as,lat,lon,timezone,query`)
      const data = await res.json()

      if (!data || data.status !== 'success')
        return message.channel.send(`\`\`\`ansi
\u001b[1;33m> Invalid IP Address
\`\`\``)

      const msg = `\`\`\`ansi
\u001b[1;31m╭──────────────────────────────╮
\u001b[1;31m             IP INFO
\u001b[1;31m╰──────────────────────────────╯

\u001b[1;36m> IP:\u001b[0m                \u001b[1;37m${data.query}\u001b[0m
\u001b[1;36m> Country:\u001b[0m           \u001b[1;37m${data.country}\u001b[0m
\u001b[1;36m> Region:\u001b[0m            \u001b[1;37m${data.regionName}\u001b[0m
\u001b[1;36m> City:\u001b[0m              \u001b[1;37m${data.city}\u001b[0m
\u001b[1;36m> ZIP:\u001b[0m               \u001b[1;37m${data.zip}\u001b[0m
\u001b[1;36m> ISP:\u001b[0m               \u001b[1;37m${data.isp}\u001b[0m
\u001b[1;36m> Organization:\u001b[0m      \u001b[1;37m${data.org}\u001b[0m
\u001b[1;36m> AS:\u001b[0m                \u001b[1;37m${data.as}\u001b[0m
\u001b[1;36m> Lat / Lon:\u001b[0m         \u001b[1;37m${data.lat}, ${data.lon}\u001b[0m
\u001b[1;36m> Timezone:\u001b[0m          \u001b[1;37m${data.timezone}\u001b[0m

\u001b[1;32mMADE BY FLAME\u001b[0m
\`\`\``

      message.channel.send(msg)
    } catch {
      message.channel.send(`\`\`\`ansi
\u001b[1;31m> Failed To Fetch IP Info
\`\`\``)
    }
  }
}
