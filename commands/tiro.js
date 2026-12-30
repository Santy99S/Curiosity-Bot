const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

const mediocreTiro = {
    title: "ひどい",
    description: `╭╯  ✧ ˖ ꒰  ੭´ ————————————  ‿ɞ╰╮
> [\`‗💢‗] __*"Mediocre." En pocas palabras, un tiro asqueroso, nada bien, flaqueaste tanto en la técnica, como en el timing. . . Es una estupidez, ¿Como puedes desaprovechar una oportunidad asi? Raro sería que no te terminen matando.*__
**╰˖ ࣪〉│ . ┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈**˖៵˖ ࣪⭑`,
    color: 0xED4245,
    gif: "https://static2.klipy.com/ii/4493325008d34b7bf8cd6813cd5c1619/1f/47/TfNqMthNYrk2vOKC05U.gif"
};

const normalTiro = {
    title: "平 常 普 通",
    description: `╭╯  ✧ ˖ ꒰  ੭´ ————————————  ‿ɞ╰╮
> [\`‗🌀‗] __*"Normal." Un tiro regular, sin más. Técnica consistente en una situación que naturalmente te favorece, potencia normal y bueno, básicamente, lo más normal del mundo.*__
**╰˖ ࣪〉│ . ┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈**˖៵˖ ࣪⭑`,
    color: 0xF5E727,
    gif: "https://static2.klipy.com/ii/c3a19a0b747a76e98651f2b9a3cca5ff/2a/55/iiurjYs5.gif"
};

const buenoTiro = {
    title: "面 白 い",
    description: `╭╯  ✧ ˖ ꒰  ੭´ ————————————  ‿ɞ╰╮
> [\`‗🎯‗] __*"Bueno." Vaya, está vez si que aprovechaste la oportunidad. Es un tiro raro de ver, es consistente pero a la vez sale de lo regular de tus propias capacidades, quizás la situación encajo muy bien, o quizás dependa de otros factores, pero lo que importa es obvio. . . Es un tirazo.*__
**╰˖ ࣪〉│ . ┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈**˖៵˖ ࣪⭑`,
    color: 0x5865F2,
    gif: "https://static2.klipy.com/ii/e293a233a303a98e471f78d04e13a1b0/65/0f/yC5Ub3CS.gif"
};

const excelenteTiro = {
    title: "凄 い",
    description: `╭╯  ✧ ˖ ꒰  ੭´ ————————————  ‿ɞ╰╮
> [\`‗💎‗] __*"Excelente." ¡Que sorprendente! Es casi como si la jugada se hubiera alineado a tu ritmo, tan solo para que la situación se defina a tu modo. Un tiro completamente fuera de lo común en tu repertorio, casi parece pura suerte, pues la fuerza y técnica se equipararon hasta el punto de llevarse inclusive un poco más allá de tus limites.*__
**╰˖ ࣪〉│ . ┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈**˖៵˖ ࣪⭑`,
    color: 0x27F531,
    gif: "https://static2.klipy.com/ii/4493325008d34b7bf8cd6813cd5c1619/a1/01/4FidZMWZSjbDvn2ONNn.gif"
};

const tiro = [
    mediocreTiro,
    normalTiro,
    buenoTiro,
    excelenteTiro
];

module.exports = {
    data: new SlashCommandBuilder()
        .setName('tiro')
        .setDescription('Intenta disparar al arco'),
    
    async execute(interaction, args) {
        // Obtener el usuario correctamente
        const user = interaction.user || interaction.author;
        
        const randomIndex = Math.floor(Math.random() * tiro.length);
        const mensajeRandom = tiro[randomIndex];

        const embed = new EmbedBuilder()
            .setTitle(mensajeRandom.title)
            .setDescription(mensajeRandom.description)
            .setColor(mensajeRandom.color)
            .setImage(mensajeRandom.gif)
            .setFooter({ text: `Usado por ${user.tag}` })
            .setTimestamp();

        // Usar el método de reply correcto
        if (interaction.reply) {
            await interaction.reply({ embeds: [embed] });
        } else if (interaction.replyMessage) {
            await interaction.replyMessage({ embeds: [embed] });
        } else {
            await interaction.channel.send({ embeds: [embed] });
        }
    }
};

module.exports = {
    name: 'tiro',
    data: new SlashCommandBuilder()
        .setName('tiro')
        .setDescription('Intenta disparar al arco'),
    
    async execute(interaction, args) {
        // Obtener el usuario correctamente
        const user = interaction.user || interaction.author;
        
        const randomIndex = Math.floor(Math.random() * tiro.length);
        const mensajeRandom = tiro[randomIndex];

        const embed = new EmbedBuilder()
            .setTitle(mensajeRandom.title)
            .setDescription(mensajeRandom.description)
            .setColor(mensajeRandom.color)
            .setImage(mensajeRandom.gif)
            .setFooter({ text: `Usado por ${user.tag}` })
            .setTimestamp();

        // Usar el método de reply correcto
        if (interaction.reply) {
            await interaction.reply({ embeds: [embed] });
        } else if (interaction.replyMessage) {
            await interaction.replyMessage({ embeds: [embed] });
        } else {
            await interaction.channel.send({ embeds: [embed] });
        }
    }
};