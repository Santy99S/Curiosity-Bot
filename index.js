require('dotenv').config();
const { Client, GatewayIntentBits, EmbedBuilder } = require('discord.js');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

client.once('ready', () => {
    console.log(`¡Bot conectado como ${client.user.tag}!`);
});

client.on('messageCreate', async message => {
    if (message.author.bot) return;

    if (message.content === '!ping') {
        // Ping del gateway en ms (discord.js ya lo calcula)
        const wsPing = client.ws.ping;

        // Latencia real del comando (round-trip)
        const roundTrip = Date.now() - message.createdTimestamp;

        const embed = new EmbedBuilder()
            .setColor(wsPing < 150 ? 0x57F287 : wsPing < 300 ? 0xFEE75C : 0xED4245)
            .setTitle('🏓 ¡Pong!')
            .addFields(
                { name: 'Estado', value: '🟢 En línea', inline: true },
                { name: 'Gateway', value: `\`${wsPing} ms\``, inline: true },
                { name: 'Respuesta', value: `\`${roundTrip} ms\``, inline: true }
            )
            .setFooter({ text: `Servidor: ${message.guild?.name ?? 'MD'}` })
            .setTimestamp();

        await message.reply({ embeds: [embed] });
    }
});

client.login(process.env.DISCORD_TOKEN);