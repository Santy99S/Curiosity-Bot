const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

const talentos = [
    {
        rango: "Mediocre",
        texto: `Es un poco triste, aparentemente tu estilo de juego no parece ser el mejor, más bien es uno bastante *promedio*, no tienes algo especial o característico, no pareces ser específicamente *bueno* en algo.. ¡Pero hey! Mínimamente puedes aprender sobre futbol, ver a los otros con mas talento y tratar de superarlos de alguna forma, aprovechándose de sus estilos de juego para pillar rebotes y marcar, tal vez rebajar tu posición a una no tan relevante o en el peor de los casos volviendote un entrenador de primaria... ¿Pero tu no vas a decidir ese destino cierto? Tu vienes a hacerte el mejor.

        ~~9— 才能と努力は表裏一体である ......~~

        ☘ Ventajas ; Solo tienes un arma... Pero esa arma sera mucho mejor que la del resto, pues como cuentas con tan solo un arma en tu repertorio, aprendiste a sacarle el provecho al máximo, haciendo que sea bastante superior a la de cualquiera en cuanto a uso práctico en los partidos y conocimientos como para reformularla y adaptar otras armas a esta, por lo que procura elegir bien cual sera tu principal arsenal durante bastante tiempo`,
        imagen: "https://media.discordapp.net/attachments/1563015921109569738/1563277454036959464/27ce28af30a869d1fd2819e7f3c5f684.jpg?ex=6b19b015&is=6b185e95&hm=646a2ec4ef1e8c40e7f5b502082254ebf7f9a7d2f5c2fd8dba959052ecb2a325&format=webp",
        peso: 40,
        color: 0xED4245
    },
    {
        rango: "Prodigio",
        texto: `A lo mejor si, puedes empezar como un buen jugador y destacado en Japón, un buen disparo y una buena lectura del juego, un estilo de libro que los entrenadores suelen admirar bastante, uno lógico que no busca principalmente individualismo o en innovar en cosas nuevas, si no ganar a toda costa, utilizando conceptos de gente que ya creo para adaptarlos a su estilo de juego, por lo que esta bien, aun si todo parece triste ya que hay personas que no puedas superar, que importa, crea estrategias, arma equipos enteros, lee el campo y predicelo a la perfección, devora a todos esos genios y sobrepasarlos con logica pero manteniendo tu propia chispa, adaptate a las circunstancias y vuelvete el numero uno del planeta entero. 
        
        ﹀﹀୨⎯  才能と努力は表裏一体である  . . . . . .  
        
        *𓏲 ๋࣭ 交 ۰⸼ ۫𓂅 **Ventajas**  ;   2 Armas con Potenciación en armas logicas/cognitivas, ¿Que significa? Que una cognición sera un poco mejor que el promedio, pues un prodigio basa por completo su estilo en el análisis preciso de los rivales, una mente analítica que busca los porcentajes y probabilidades antes que las opciones irreales, que piensa antes de actuar, y al pensar lo suficiente, desarma equipos enteros. . . Aunque muchas veces, pensar de más puede pasarles factura. Potenciación narrativa en futuras armas o características que puedas ir consiguiendo a futuro, mayor facilidad a la hora de asimilar armas.*`,
        imagen: "https://media.discordapp.net/attachments/1563015921109569738/1563277454251003924/49505c082361060ac6c5de4ff2b75fb2.jpg?ex=6b1a58d5&is=6b190755&hm=2fe1eeafe75440e08975d8927a538a5148190c4099c0c8014b6d181be224592d&format=webp",
        peso: 35,
        color: 0x5865F2
    },
    {
        rango: "Genio",
        texto:  `Eres un tipo de persona que desde el inicio ha sido privilegiada por una capacidad unica, podria decirse que tu cuerpo nació para el futbol, puede ser por un impulso de la infancia, por una capacidad unica que tengas para jugar, pero sobre todo lo demas que mas te caracteriza es la creatividad y originalidad que tiendes al moverte, sin basarte en conceptos ya creados, si no en pertenecer a un grupo selecto de personas que vienen a hacer este deporte hermoso y brillante. . . Devora al mundo futbolístico y obliga a que equipos enteros tengan que cambiar su formación para pararte.

         ﹀﹀୨⎯  才能と努力は表裏一体である  . . . . . .
        
        𓏲 ๋࣭ 交 ۰⸼ ۫𓂅 Ventajas  ;   2 Armas. Los Genios cuentan con un nivel cognitivo naturalmente mayor cuando se trata de los aspectos más primitivos del fútbol, sease el instinto, los reflejos, tanto como las reacciones innatas que toma el cuerpo una vez se encuentra en una situación desfavorable al momento de ejecutar un regate, una jugada, un tiro o algún tipo de off-ball, quien sabe. Mayor facilidad para sacar "Predator Eye.", tanto como tienes una cognición innata a la hora de jugar al fútbol gracias a tus instintos y reflejos tan agudos.`,
        imagen: "https://media.discordapp.net/attachments/1563015921109569738/1563277454481825833/290fd452643287fb555ba541c377925f.jpg?ex=6b1a58d5&is=6b190755&hm=1820f95f1e8ff85965c0441ce18e2668d2ba299f0dca4a6ec9aec450254f5c07&format=webp",
        peso: 25,
        color: 0x27F531
    }
];

module.exports = {
    name: 'talento',
    data: new SlashCommandBuilder()
        .setName('talento')
        .setDescription('Revela tu nivel de talento'),
    
    async execute(interaction) {
        // Selección ponderada por peso
        const totalPeso = talentos.reduce((sum, t) => sum + t.peso, 0);
        let random = Math.random() * totalPeso;
        let resultado = talentos[talentos.length - 1];

        for (const talento of talentos) {
            random -= talento.peso;
            if (random <= 0) {
                resultado = talento;
                break;
            }
        }

        const embed = new EmbedBuilder()
            .setTitle(`🎯 Tu talento es: **${resultado.rango}**`)
            .setDescription(resultado.texto)
            .setImage(resultado.imagen)
            .setColor(resultado.color)
            .setFooter({ text: `Usado por ${(interaction.user || interaction.author).tag}` })
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });
    }
};