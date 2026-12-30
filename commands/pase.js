const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

const mediocrePase = {
    title: "ひどい",
    description: `╭╯  ✧ ˖ ꒰  ੭´ ————————————  ‿ɞ╰╮
> [\`‗💢‗] __*"Mediocre." Un pase terrible, o bueno, depende del contexto. No es algo fuera de lo común, es más, es genuinamente asqueroso el ver la técnica tan imprecisa que hiciste en este pase, pero bueno, al final depende de la jugada y del receptor. . . ¿No?*__
**╰˖ ࣪〉│ . ┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈**˖៵˖ ࣪⭑`,
    color: 0xED4245,
    gif: "https://static2.klipy.com/ii/4493325008d34b7bf8cd6813cd5c1619/86/15/gOWT2R4RRLOH0yc1vHO.gif"
};

const normalPase = {
    title: "平 常 普 通",
    description: `╭╯  ✧ ˖ ꒰  ੭´ ————————————  ‿ɞ╰╮
> [\`‗🌀‗] __*"Normal." Un pase regular, algo de todos los días. Técnica normal, potencia normal, precisión normal, ¿Que más puedes pedir? Tu jugada está casi completa gracias a esto.*__
**╰˖ ࣪〉│ . ┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈**˖៵˖ ࣪⭑`,
    color: 0xF5E727,
    gif: "https://static2.klipy.com/ii/d7aec6f6f171607374b2065c836f92f4/9f/83/a3dQgo7f.gif"
};

const buenoPase = {
    title: "面 白 い",
    description: `╭╯  ✧ ˖ ꒰  ੭´ ————————————  ‿ɞ╰╮
> [\`‗🎯‗] __*"Bueno." Gran pase, aparentemente tienes una increíble visión, buena técnica y buena salida del pase, sea bombeado, potente o en busca de una jugada rápida. . . Está genuinamente muy bien, felicidades.*__
**╰˖ ࣪〉│ . ┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈**˖៵˖ ࣪⭑`,
    color: 0x5865F2,
    gif: "https://media.discordapp.net/attachments/1577518073727029428/1580122500270923776/undefined-Imgur-ezgif.com-video-to-gif-converter.gif?ex=6b1a5341&is=6b1901c1&hm=7e964596dfa9bc7686fef2c5e52f00ae3e3f810d29831c35b2adc6ebe0aee036"
};

const excelentePase = {
    title: "凄 い",
    description: `╭╯  ✧ ˖ ꒰  ੭´ ————————————  ‿ɞ╰╮
> [\`‗💎‗] __*"Excelente." Simplemente bello, un pase con tal elegancia que ningun defensa debería atreverse a intentar interceptarlo, ¿Como es que eso salió de tus pies? Es como una pinzelada negra en un lienzo desordenado. . . Que increíble de ver.*__
**╰˖ ࣪〉│ . ┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈**˖៵˖ ࣪⭑`,
    color: 0x27F531,
    gif: "https://static2.klipy.com/ii/4e7bea9f7a3371424e6c16ebc93252fe/f3/ec/guzBamDGBlgVXko.gif"
};

const pase = [
    mediocrePase,
    normalPase,
    buenoPase,
    excelentePase
];

module.exports = {
    data: new SlashCommandBuilder()
        .setName('pase')
        .setDescription('Intenta hacer un pase'),
    
    async execute(interaction, args) {
        // Obtener el usuario correctamente
        const user = interaction.user || interaction.author;
        
        const randomIndex = Math.floor(Math.random() * pase.length);
        const mensajeRandom = pase[randomIndex];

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
    name: 'pase',
    data: new SlashCommandBuilder()
        .setName('pase')
        .setDescription('Intenta pasar el balón'),
    
    async execute(interaction, args) {
        // Obtener el usuario correctamente
        const user = interaction.user || interaction.author;
        
        const randomIndex = Math.floor(Math.random() * pase.length);
        const mensajeRandom = pase[randomIndex];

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