const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

const visiones = [
    {
        rango: "No te ha salido nada",
        texto: `¿¡ALGUNA VEZ HAS TIRADO SPINS CON TU SLOT EN LA LINEA!?`,
        imagen: "https://c.tenor.com/fXag5w6QSUoAAAAd/tenor.gif",
        peso: 65,
        color: 0xED4245
    },
    {
        rango: "Usa !type-vision para sacar tu visión",
        texto: `¡DAME LA VISIÓN CON TU SLOT EN RIESGO!`,
        imagen: "https://c.tenor.com/KJy4kz-qu0cAAAAd/tenor.gif",
        peso: 35,
        color: 0x27F531
    },
];

module.exports = {
    name: 'vision',
    data: new SlashCommandBuilder()
        .setName('vision')
        .setDescription('Muestra si tienes lo necesario para portar una vision'),
    
    async execute(interaction) {
        // Selección ponderada por peso
        const totalPeso = visiones.reduce((sum, t) => sum + t.peso, 0);
        let random = Math.random() * totalPeso;
        let resultado = visiones[visiones.length - 1];

        for (const v of visiones) {
            random -= v.peso;
            if (random <= 0) {
                resultado = v;
                break;
            }
        }

        const embed = new EmbedBuilder()
            .setTitle(`**__${resultado.rango}__**`)
            .setDescription(resultado.texto)
            .setImage(resultado.imagen)
            .setColor(resultado.color)
            .setFooter({ text: `Usado por ${(interaction.user || interaction.author).tag}` })
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });
    }
};