const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');


const mediocreAtajada = {
    title: "ひどい", // Este es el kanji/hiragana de "Horrible"
    description: `╭╯  ✧ ˖ ꒰  ੭´ ————————————  ‿ɞ╰╮
> [\`‗💢‗](https://tenor.com/cCSTadfBqHL.gif) __*"Mediocre." En pocas palabras, una atajada asquerosa, nada bien. Fallaste tanto en la técnica como en los reflejos y el timing... Es una estupidez, ¿cómo puedes desaprovechar una oportunidad así? Un arquero que no es capaz de cubrir un disparo tan sencillo no merece estar bajo los tres palos. Raro sería que no terminen llenándote la red de goles.*__
**╰˖ ࣪〉│ . ┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈**˖៵˖ ࣪⭑`,
    color: 0xED4245 // Rojo intenso para denotar "mal juego"
};

const normalAtajada = {
    title: " 通 常 普 通",

    description: `╭╯  ✧ ˖ ꒰  ੭´ ————————————  ‿ɞ╰╮
> [\`‗💢‗](https://c.tenor.com/bib_ty68K5IAAAAd/tenor.gif) __*"Normal." Una atajada regular, algo de todos los días. Reflejos normales, técnica normal, posicionamiento normal, ¿qué más puedes pedir? Tu intervención fue suficiente para detener el disparo, sin destacar demasiado ni cometer errores. Tu arco permanece a salvo gracias a esto..*__
**╰˖ ࣪〉│ . ┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈**˖៵˖ ࣪⭑`,
    color: 0xF5E727 // Amarillo para denotar "juego normal"
};

const buenoAtajada = {
    title: "面 白 い ",
    description: `╭╯  ✧ ˖ ꒰  ੭´ ————————————  ‿ɞ╰╮
> [\`‗💢‗](https://tenor.com/gBxNahqSrtH.gif) __*"Bueno." Gran atajada, aparentemente tienes unos reflejos increíbles, una técnica impecable y un excelente posicionamiento. Ya sea un disparo potente, colocado o inesperado, lograste responder con una intervención precisa y segura. . . Está genuinamente muy bien, felicidades.*__
**╰˖ ࣪〉│ . ┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈**˖៵˖ ࣪⭑`,
    color: 0x5865F2,
};

const excelenteAtajada = {
    title: "ひどい", // Este es el kanji/hiragana de "Horrible"
    description: `╭╯  ✧ ˖ ꒰  ੭´ ————————————  ‿ɞ╰╮
> [\`‗💢‗](https://tenor.com/b4lqN9g6wfC.gif) __*"Excelente." Simplemente sublime, una atajada con tal elegancia que ningún delantero debería atreverse a desafiarla. ¿Cómo es posible que hayas llegado a ese balón? Tus reflejos, tu técnica y tu lectura del disparo se combinaron en una intervención casi imposible. Es como una pincelada perfecta en medio de un lienzo caótico. . . Qué increíble de ver.*__
**╰˖ ࣪〉│ . ┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈**˖៵˖ ࣪⭑`,
    color: 0x27F531,
};

// Lista de mensajes preconstruidos
const atajada = [
    mediocreAtajada,
    normalAtajada,
    buenoAtajada,
    excelenteAtajada
];

module.exports = {
    data: new SlashCommandBuilder()
        .setName('atajada')
        .setDescription('Lánzate aatajar el balón'),
    
    async execute(interaction) {
        // Elegir un mensaje al azar
        const randomIndex = Math.floor(Math.random() * atajada.length);
        const mensajeRandom = atajada[randomIndex];

        await interaction.reply({ embeds: [mensajeRandom] });
    }
};