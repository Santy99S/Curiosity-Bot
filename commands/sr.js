const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

const srGifs = [
    {
        texto: "¡Súper Resonancia!",
        gif: "https://images-ext-1.discordapp.net/external/sdL-tkFZmlShi93BT_fh4ySFzaWs1Brh5VpqK0ZVunE/https/gif.fxtwitter.com/tweet_video/HJmxAMCW4AM9swU.webp?animated=true"
    }
];

module.exports = {
    name: 'sr',
    data: new SlashCommandBuilder()
        .setName('sr')
        .setDescription('Comando secreto')
        .addUserOption(option =>
            option.setName('objetivo')
                .setDescription('Menciona a un usuario')
                .setRequired(true)
        ),
    
    async execute(interaction) {
        let objetivo;

        // Slash command: usa options.getUser
        if (interaction.options?.getUser) {
            objetivo = interaction.options.getUser('objetivo');
        } 
        // Mensaje con prefijo: usa el primer usuario mensionado
        else {
            objetivo = interaction.mentions.users.first();
            if (!objetivo) {
                return await interaction.reply({
                    content: 'Menciona a un usuario como objetivo.',
                    ephemeral: true
                });
            }
        }

        // ✅ Corrección: Usar la mención correcta <@ID>
        const autorMention = `<@${interaction.user.id}>`;
        const objetivoMention = `<@${objetivo.id}>`;

        const embed = new EmbedBuilder()
            .setTitle(`¡En público, y con todos viendo!`)
            .setDescription(`${autorMention} se está follando a ${objetivoMention}`)
            .setImage(srGifs[0].gif)
            .setColor(0xFF4500)
            // ✅ Corrección: Usar .tag para el texto plano en el footer
            .setFooter({ text: `Usado por ${interaction.user.tag}` })
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });
    }
};