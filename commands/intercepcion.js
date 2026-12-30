const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

const mediocreIntercepcion = {
    title: "ひどい",
    description: `╭╯  ✧ ˖ ꒰  ੭´ ————————————  ‿ɞ╰╮
> [\`‗💢‗] __*"Mediocre." En pocas palabras, una intercepción desastrosa, nada bien. Fallaste tanto en el posicionamiento como en la lectura del juego y el timing... Es una estupidez, ¿cómo puedes dejar pasar un balón tan predecible? Un defensor que no es capaz de anticipar un pase tan sencillo no merece estar en la línea defensiva. Raro sería que no terminen atravesando tu zona una y otra vez.*__
**╰˖ ࣪〉│ . ┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈**˖៵˖ ࣪⭑`,
    color: 0xED4245,
    gif: "https://c.tenor.com/Vt-pNw6lvdkAAAAd/tenor.gif"
};

const normalIntercepcion = {
    title: "平 常 普 通",
    description: `╭╯  ✧ ˖ ꒰  ੭´ ————————————  ‿ɞ╰╮
> [\`‗🌀‗] __* "Normal." Una intercepción regular, algo de todos los días. Anticipación normal, posicionamiento normal, timing normal, ¿qué más puedes pedir? Tu intervención fue suficiente para cortar el avance rival, sin destacar demasiado ni cometer errores. El balón quedó bajo tu control y la jugada ofensiva del adversario terminó gracias a esto.*__
**╰˖ ࣪〉│ . ┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈**˖៵˖ ࣪⭑`,
    color: 0xF5E727,
    gif: "https://c.tenor.com/XfHVVmDaOlYAAAAd/tenor.gif"
};

const buenoIntercepcion = {
    title: "面 白 い",
    description: `╭╯  ✧ ˖ ꒰  ੭´ ————————————  ‿ɞ╰╮
> [\`‗🎯‗] __*"Bueno." Gran intercepción, aparentemente tienes una increíble capacidad de anticipación, una lectura de juego excepcional y un posicionamiento impecable. Ya sea un pase filtrado, una combinación rápida o un balón inesperado, lograste intervenir con precisión y cortar la jugada rival en el momento justo. . . Está genuinamente muy bien, felicidades.*__
**╰˖ ࣪〉│ . ┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈**˖៵˖ ࣪⭑`,
    color: 0x5865F2,
    gif: "https://c.tenor.com/3y-fie2BzewAAAAd/tenor.gif"
};

const excelenteIntercepcion = {
    title: "凄 い",
    description: `╭╯  ✧ ˖ ꒰  ੭´ ————————————  ‿ɞ╰╮
> [\`‗💎‗] __*"Excelente." Simplemente sublime, una intercepción con tal elegancia que ningún delantero debería atreverse a intentar superar tu defensa. ¿Cómo es posible que hayas leído la jugada con tanta precisión? Tu anticipación, tu posicionamiento y tu lectura del juego se combinaron en una intervención casi imposible. Es como una pincelada perfecta en medio de un lienzo caótico. . . Qué increíble de ver.*__
**╰˖ ࣪〉│ . ┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈**˖៵˖ ࣪⭑`,
    color: 0x27F531,
    gif: "https://c.tenor.com/3ioY4Ezu0YAAAAAd/tenor.gif"
};

const intercepcion = [
    mediocreIntercepcion,
    normalIntercepcion,
    buenoIntercepcion,
    excelenteIntercepcion
];

module.exports = {
    name: 'intercepcion',
    data: new SlashCommandBuilder()
        .setName('intercepcion')
        .setDescription('Intenta interceptar el balón'),
    
    async execute(interaction, args) {
        // Obtener el usuario correctamente
        const user = interaction.user || interaction.author;
        
        const randomIndex = Math.floor(Math.random() * intercepcion.length);
        const mensajeRandom = intercepcion[randomIndex];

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