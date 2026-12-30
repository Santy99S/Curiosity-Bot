const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    name: 'ping',
    data: new SlashCommandBuilder()
        .setName('ping')
        .setDescription('Muestra el ping del bot y la información del servidor'),
    
    async execute(interaction) {
        const wsPing = interaction.client.ws.ping;
        const roundTrip = Date.now() - interaction.createdTimestamp;

        const embed = new EmbedBuilder()
            .setTitle('🏓 ¡Pong!')
            .setColor(wsPing < 150 ? 0x57F287 : wsPing < 300 ? 0xFEE75C : 0xED4245)
            .addFields(
                { name: '🟢 Estado', value: 'En línea', inline: true },
                { name: '🌐 Gateway', value: `\`${wsPing} ms\``, inline: true },
                { name: '⚡ Respuesta', value: `\`${roundTrip} ms\``, inline: true }
            )
            .addFields({ name: '🖥️ Servidor', value: interaction.guild?.name ?? 'DM', inline: true })
            .addFields({ name: '📅 Usuarios', value: `\`${interaction.guild?.memberCount ?? 'N/A'}\``, inline: true })
            .addFields({ name: '🤖 Versiones', value: `Discord.js v${require('discord.js').version}\nNode.js v${process.version.slice(1)}`, inline: true })
            .setFooter({ text: `Usado por ${(interaction.user || interaction.author).tag}` })
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });
    }
};