const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

const mediocreAtajada = {
    title: "ひどい",
    description: `╭╯  ✧ ˖ ꒰  ੭´ ————————————  ‿ɞ╰╮
> [\`‗💢‗] __*"Mediocre." En pocas palabras, una atajada asquerosa, nada bien. Fallaste tanto en la técnica como en los reflejos y el timing... Es una estupidez, ¿cómo puedes desaprovechar una oportunidad así? Un arquero que no es capaz de cubrir un disparo tan sencillo no merece estar bajo los tres palos. Raro sería que no terminen llenándote la red de goles.*__
**╰˖ ࣪〉│ . ┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈**˖៵˖ ࣪⭑`,
    color: 0xED4245,
    gif: "https://c.tenor.com/HLDjtOx2UfsAAAAd/tenor.gif"
};

const normalAtajada = {
    title: "平 常 普 通",
    description: `╭╯  ✧ ˖ ꒰  ੭´ ————————————  ‿ɞ╰╮
> [\`‗🌀‗] __*"Normal." Una atajada regular, algo de todos los días. Reflejos normales, técnica normal, posicionamiento normal, ¿qué más puedes pedir? Tu intervención fue suficiente para detener el disparo, sin destacar demasiado ni cometer errores. Tu arco permanece a salvo gracias a esto.*__
**╰˖ ࣪〉│ . ┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈**˖៵˖ ࣪⭑`,
    color: 0xF5E727,
    gif: "https://c.tenor.com/bib_ty68K5IAAAAd/tenor.gif"
};

const buenoAtajada = {
    title: "面 白 い",
    description: `╭╯  ✧ ˖ ꒰  ੭´ ————————————  ‿ɞ╰╮
> [\`‗🎯‗] __*"Bueno." Gran atajada, aparentemente tienes unos reflejos increíbles, una técnica impecable y un excelente posicionamiento. Ya sea un disparo potente, colocado o inesperado, lograste responder con una intervención precisa y segura... Está genuinamente muy bien, felicidades.*__
**╰˖ ࣪〉│ . ┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈**˖៵˖ ࣪⭑`,
    color: 0x5865F2,
    gif: "https://c.tenor.com/SweXukh4yD8AAAAd/tenor.gif"
};

const excelenteAtajada = {
    title: "凄 い",
    description: `╭╯  ✧ ˖ ꒰  ੭´ ————————————  ‿ɞ╰╮
> [\`‗💎‗] __*"Excelente." Simplemente sublime, una atajada con tal elegancia que ningún delantero debería atreverse a desafiarla. ¿Cómo es posible que hayas llegado a ese balón? Tus reflejos, tu técnica y tu lectura del disparo se combinaron en una intervención casi imposible. Es como una pincelada perfecta en medio de un lienzo caótico... Qué increíble de ver.*__
**╰˖ ࣪〉│ . ┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈**˖៵˖ ࣪⭑`,
    color: 0x27F531,
    gif: "https://c.tenor.com/FjPC4nxHFVoAAAAd/tenor.gif"
};

const atajada = [
    mediocreAtajada,
    normalAtajada,
    buenoAtajada,
    excelenteAtajada
];

module.exports = {
    name: 'atajada',
    data: new SlashCommandBuilder()
        .setName('atajada')
        .setDescription('Intenta atajar el balón'),
    
    async execute(interaction, args) {
        // Obtener el usuario correctamente
        const user = interaction.user || interaction.author;
        
        const randomIndex = Math.floor(Math.random() * atajada.length);
        const mensajeRandom = atajada[randomIndex];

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