const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

const clinicalVision = {
    title: "﹒ 🧠 °₊୨ ❝𝑪𝒍𝒊𝒏𝒊𝒄𝒂𝒍 𝑨𝒏𝒂𝒍𝒚𝒔𝒊𝒔.❞ ﹑",
    description: `[\`‗🧠‗] __*[Haz click aquí para ver la información completa.](https://discord.com/channels/1562651581340582039/1572727751205584916)*__
**╰˖ ࣪〉│ . ┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈**˖៵˖ ࣪⭑`,
    color: 0x75D1E6,
    gif: "https://media.discordapp.net/attachments/1572727751205584916/1572727751339810877/7665d83e6d60d00b62af4e8379b2d3fa.jpg?ex=6b1a731b&is=6b19219b&hm=138afa3fd905d12d1445e4a2c26fcf7f2884cce2f90b0b7756ecda97e6d81f3d&format=webp"
};

const sharkEyes = {
    title: "﹒ 🦈 °₊୨ ❝𝖲𝗁𝖺𝗋𝗄 𝖤𝗒𝖾𝗌.❞ ﹑",
    description: `[\`‗🪐‗] __*[Haz click aquí para ver la información completa.](https://discord.com/channels/1562651581340582039/1572720523123625994)*__
**╰˖ ࣪〉│ . ┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈**˖៵˖ ࣪⭑`,
    color: 0xAD47A4,
    gif: "https://media.discordapp.net/attachments/1572720523123625994/1572720523652366357/3aa19fd23ccc6f5920e10b523edd9dad.jpg?ex=6b1a6c60&is=6b191ae0&hm=3440b4e755b4ce9d1cd5e76a8e22691702becfc84777140ad17d3f6f395ad8e9&format=webp"
};

const extremeSpatialAwareness = {
    title: "﹕₊˚👿﹒𝐄𝐱𝐭𝐫𝐞𝐦𝐞 𝐒𝐩𝐚𝐭𝐢𝐚𝐥 𝐀𝐰𝐚𝐫𝐞𝐧𝐞𝐬𝐬︰๑˚₊",
    description: `[\`‗👿‗] __*[Haz click aquí para ver la información completa.](https://discord.com/channels/1562651581340582039/1568562377023037492)*__
**╰˖ ࣪〉│ . ┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈**˖៵˖ ࣪⭑`,
    color: 0xBD087A,
    gif: "https://media.discordapp.net/attachments/1568562377023037492/1568562697484894229/2c3038f7d4cf66e1f7aca157d7b902fd.webp?ex=6b1a7559&is=6b1923d9&hm=3df0a6a1ec1b3127e2408494afa3844db8efe3cedadb69c8485dd6e0131db92a&format=webp"
};

const olfatoGol = {
    title: "₊˚👁️﹒𝐎𝐥𝐟𝐚𝐭𝐨 𝐃𝐞 𝐆𝐨𝐥︰๑˚₊",
    description: `[\`‗⚽‗] __*[Haz click aquí para ver la información completa.](https://discord.com/channels/1562651581340582039/1568521988509802628)*__
**╰˖ ࣪〉│ . ┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈**˖៵˖ ࣪⭑`,
    color: 0x27F531,
    gif: "https://media.discordapp.net/attachments/1568521988509802628/1568524671610126396/IMG_20261107_004309.jpg?ex=6b1a51ef&is=6b19006f&hm=4fc706547434ef0ff55911d310fa1e708221af30313bccf8335637676a3931e3&format=webp"
};

const weakspots = {
    title: "﹕₊˚👁️﹒𝐖𝐞𝐚𝐤𝐬𝐩𝐨𝐭𝐬︰๑˚₊",
    description: `[\`‗🔪‗] __*[Haz click aquí para ver la información completa.](https://discord.com/channels/1562651581340582039/1568541782243938385)*__
**╰˖ ࣪〉│ . ┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈**˖៵˖ ࣪⭑`,
    color: 0x622F80,
    gif: "https://media.discordapp.net/attachments/1568541782243938385/1568541967179317248/IMG_20261107_032531.jpg?ex=6b1a620b&is=6b19108b&hm=fba2079804042d96f8bf7e8b581382ad982215dfb3985e4456d2125690c8a4e4&format=webp"
};

const oportunismo = {
    title: "﹕₊˚💯﹒𝐎𝐩𝐨𝐫𝐭𝐮𝐧𝐢𝐬𝐦𝐨︰๑˚₊",
    description: `[\`‗🎯‗] __*[Haz click aquí para ver la información completa.](https://discord.com/channels/1562651581340582039/1568522364214452276)*__
**╰˖ ࣪〉│ . ┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈**˖៵˖ ࣪⭑`,
    color: 0xF78307,
    gif: "https://media.discordapp.net/attachments/1568522364214452276/1568522775394652252/IMG_20261107_025034.jpg?ex=6b1a502b&is=6b18feab&hm=9b2ac0f6292749ffd3b0c37c9fe99694ac5e6ae68a5214eac702650ca0d7e9b0&format=webp"
};

const posibleVision = [
    clinicalVision,
    sharkEyes,
    extremeSpatialAwareness,
    olfatoGol,
    weakspots,
    oportunismo
];

module.exports = {
    name: 'type-vision',
    data: new SlashCommandBuilder()
        .setName('type-vision')
        .setDescription('Descubre cuál es tu visión de juego'),
    
    async execute(interaction, args) {
        // Obtener el usuario correctamente
        const user = interaction.user || interaction.author;
        
        const randomIndex = Math.floor(Math.random() * posibleVision.length);
        const mensajeRandom = posibleVision[randomIndex];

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