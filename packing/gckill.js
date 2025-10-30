const fs = require('fs');

module.exports = {
  name: 'gckill',
  run: async (client, message, args) => {
    if (message.channel.type !== 'GROUP_DM') return;

    let lines;
    try {
      lines = fs.readFileSync('chatpack.txt', 'utf8')
        .split('\n')
        .map(l => l.trim())
        .filter(Boolean);
    } catch {
      return;
    }
    if (!lines.length) return;

    let count = parseInt(args[0]) || 1;
    if (count > 30) count = 30;

    for (let i = 0; i < count; i++) {
      const name = lines[Math.floor(Math.random() * lines.length)].slice(0, 100);
      try {
        await client.api.channels(message.channel.id).patch({ data: { name } });
      } catch {}
      await new Promise(r => setTimeout(r, 150
      ));
    }
  }
};
