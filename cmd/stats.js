const os = require('os')

module.exports = {
  name: 'stats',
  description: 'Show System Stats',
  async execute(message, args) {
    await message.delete().catch(() => {})

    const memory = process.memoryUsage().rss
    const totalMem = os.totalmem()
    const freeMem = os.freemem()
    const usedMem = totalMem - freeMem

    const usedMB = (memory / 1024 / 1024).toFixed(1)
    const usedGB = (usedMem / 1024 / 1024 / 1024).toFixed(1)
    const totalGB = (totalMem / 1024 / 1024 / 1024).toFixed(1)
    const cpuUsage = await getCpuUsage()
    const cpuModel = os.cpus()[0].model
    const cpuCores = os.cpus().length
    const uptime = formatTime(os.uptime())

    const msg = `\`\`\`ansi
\u001b[1;31m╭──────────────────────────────╮
\u001b[1;31m           SYSTEM STATS
\u001b[1;31m╰──────────────────────────────╯

\u001b[1;36m> Memory Usage:\u001b[0m     \u001b[1;37m${usedGB}GB / ${totalGB}GB\u001b[0m
\u001b[1;36m> Process Memory:\u001b[0m   \u001b[1;37m${usedMB}MB\u001b[0m
\u001b[1;36m> CPU Usage:\u001b[0m        \u001b[1;37m${cpuUsage}%\u001b[0m
\u001b[1;36m> CPU Cores:\u001b[0m        \u001b[1;37m${cpuCores}\u001b[0m
\u001b[1;36m> CPU Model:\u001b[0m        \u001b[1;37m${cpuModel}\u001b[0m
\u001b[1;36m> Uptime:\u001b[0m            \u001b[1;37m${uptime}\u001b[0m

\u001b[1;32mMADE BY FLAME\u001b[0m
\`\`\``

    message.channel.send(msg)
  }
}

function getCpuUsage() {
  return new Promise(resolve => {
    const start = os.cpus()
    setTimeout(() => {
      const end = os.cpus()
      let idle = 0
      let total = 0

      for (let i = 0; i < start.length; i++) {
        const startIdle = start[i].times.idle
        const endIdle = end[i].times.idle
        const startTotal = Object.values(start[i].times).reduce((a, b) => a + b, 0)
        const endTotal = Object.values(end[i].times).reduce((a, b) => a + b, 0)
        idle += endIdle - startIdle
        total += endTotal - startTotal
      }

      const usage = (100 - idle / total * 100).toFixed(1)
      resolve(usage)
    }, 100)
  })
}

function formatTime(sec) {
  const h = Math.floor(sec / 3600)
  const m = Math.floor((sec % 3600) / 60)
  const s = Math.floor(sec % 60)
  return `${h}h ${m}m ${s}s`
}
