const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

const fisicoExplosivo = {
    title: "﹕₊˚🫀﹒𝗙𝗶𝘀𝗶𝗰𝗼 𝗘𝘅𝗽𝗹𝗼𝘀𝗶𝘃𝗼︰๑˚₊",
    description: `´¨•.¸¸.•¨•.¸¸.•¨•.¸¸.•¨•.¸¸.•

        ┌─────────────────┐
        → ___Este fisico esta pensado para personas con nula fuerza fisica ya que es uno pensado para ir acelerando conforme pasen los turnos pasen, no es demasiado completo y en cierta parte es bastante mediocre si no se te deja acelerar con propiedad, ¡Pero hey! Mira el lado bueno, una vez alcances tu velocidad pico, osea 2 turnos corriendo sin que nadie pueda detenerte o tengas que hacer un giro o cambio de dirección brusco obtienes ciertas recompensas.___
        └─────────────────┘
        
        ➤ ___Una vez pasen los 2 turnos obtienes un +1 en pase y tiro. Este físico es el único que tiene el derecho de contar con armas enfocadas específicamente en la velocidad, ya sea instante slash, o Breakthrough. Este físico solo puede tener un tipo de ritmo igualmente, es decir, solo puedes tener 1 arma de velocidad en el personaje de forma inicial, aunque, si asimilas Instant Slash, puedes tomar parte de esta velocidad explosiva corta que tiene el arma, cosa que, es mucho menor, pero sigue ayudando en los cambios de ritmo.___ 
        
        ︿︿︿︿︿•°((💪)) °•︿︿︿︿︿`,
    color: 0xFF7A99,
    gif: "https://images-ext-1.discordapp.net/external/h0Ron6qb9FczT56zLCVpoj-JZvNqnlS7cPJQbo_xJRY/https/i.pinimg.com/736x/2c/c9/44/2cc94490490578d9fd20dfbb8d86b35d.jpg?format=webp"
};

const fisicoPotente = {
    title: "﹕₊˚❤️‍🔥﹒𝗙𝗶𝘀𝗶𝗰𝗼 𝗣𝗼𝘁𝗲𝗻𝘁𝗲︰๑˚₊",
    description: `┌─────────────────┐
        → ___Este es un físico más enfocado en la fuerza y resistencia al desgaste, tienes una potencia fisica bruta que puede llegar a superar a cualquiera si es que lo intentas, ya que a diferencia de un entrenamiento riguroso tu sumaste eso con una genetica espectacular, te dota de un buen juego de brazos para alejar a los defensores de ti y una muy buena altura para rematar balones aereos, como se dice el fuerte de este fisico es la resistencia y fuerza, pero no le exigas cosas como la agilidad o la flexibilidad ya que en estos puntos flaquea bastante. Es bastante rápido, cabe agregar.___
        └─────────────────┘
        
        ➤ ___Este fisico tiene +2 en fisico natural y +1 en disparo, una potenciación narrativa para armas relacionadas al fisico, te otorga desde el inicio una muy buena distancia para poder disparar desde lejos con cualquier arma de tiro (+2mts de Rango Efectivo).___

 ︿︿︿︿︿•°((💪)) °•︿︿︿︿︿`,
    color: 0xED8D39,
    gif: "https://images-ext-1.discordapp.net/external/eRRwdeu-Kw5I6IwJ9Q2lGy8t09gwnjs0O5O9rXZSPWk/https/i.pinimg.com/736x/b8/63/c5/b863c5d9909055282f8945f84e9c62d5.jpg?format=webp"
};

const fisicoAgil = {
    title: "﹕₊˚⚽﹒𝗙𝗶𝘀𝗶𝗰𝗼 𝗔𝗴𝗶𝗹︰๑˚₊",
    description: `┌─────────────────┐
        → ___Este físico esta hecho para los regates, los cambios rapidos de direccion y el control del balon, porque no siempre tendrás que ser un delantero, o si?. Con este tipo de estructura física eres alguien letal si decides irte por el mundo de los regates este físico es uno de tus mejores aliados con un control de balon bueno, pases y disparos impredecibles. Agilidad que te permita volver loco a tu contrincante con cada uno de tus regates. Sin embargo eso no te hace menos vulnerable a jugadores tanque o jugadores que se especializan en el contacto fisico. Haciéndote ligeramente vulnerable, porque todo regate depende de su centro de gravedad___
        └─────────────────┘
        
        ➤ ___Si tienes armas que tengan que ver con regates complejos, técnicos o versátiles (Básicamente todo tipo de regate) obtendrás una ventaja narrativa al momento de usarlos, algo así como una potenciación de armas. Ademas de +1 en físico base a la hora de regatear. Si en un caso especifico realizas alguna jugada puramente solitaria podras reducir las probabilidades del portero en taparte el disparo. Es un físico que destaca por la capacidad de esquivar duelos de fuerza, lo que te pone al nivel de grandes físicos, aunque claro, nunca serás igual en potencia.___

         ︿︿︿︿︿•°((💪)) °•︿︿︿︿︿`,
    color: 0xEAED39,
    gif: "https://media.discordapp.net/attachments/1324580180957593714/1533377247388504246/997b001ddb80a81bdf2ddf211810aff5.jpg?ex=6b1a55d8&is=6b190458&hm=58f99484745a686682e70957e5a57e904c782bdb74f4c36a48cac53811266c9b&format=webp"
};

const fisicoFlexible = {
    title: "﹕₊˚🐻﹒𝗙𝗶𝘀𝗶𝗰𝗼 𝗙𝗹𝗲𝘅𝗶𝗯𝗹𝗲︰๑˚₊",
    description: `┌─────────────────┐
        → ___Un físico ideal para aquel que desea ser un arquetipo, tipo portero. Este es uno de los pocos físicos con un gran cuerpo permitiéndole una de las flexibilidades mas impresionantes. Una gran coordinación y reflejos extraordinarios. Es un físico perfecto para cubrir grandes espacios y realizar atajadas difíciles o incluso atajadas que muchos considerarían imposibles. Llegando a que quien sea capaz de obtener este físico llega a ser una gran amenaza si es que decide tomar el físico para ser portero. Sin embargo, aunque es un físico que te da mas ventajas en el arco. ¿Porque simplemente limitarnos a eso?, también es un físico excelente para meter goles, de una forma mas exótica, simplemente.___
        └─────────────────┘
        
        ➤ ___Al ser un físico flexible y enfocado para una reacción mucho mas rapida y enormes capacidades de durabilidad durante partidos para detener el esferico prácticamente la velocidad al correr o etc, no es un factor tan distintivo o importante al centrarse mayormente en la movilidad dentro del arco y area. No obstante las intercepciónes y tiros acrobaticos ganan un +1 en tiro. Ademas de una clara potenciación en armas enfocadas en tiros acrobaticos o en movimientos espectaculares.___ 

        ︿︿︿︿︿•°((💪)) °•︿︿︿︿︿`,
    color: 0x878774,
    gif: "https://images-ext-1.discordapp.net/external/VUuGd4R_Vlr9tCVXBE8XJriYu_DjrsIZfc8Vz8PDnmE/https/i.pinimg.com/1200x/25/e2/5c/25e25c73c4847edcb0dff59d5672ef3f.jpg?format=webp"
};

const fisicoBalanceado = {
    title: "﹕₊˚🧘‍♂️﹒𝗙𝗶𝘀𝗶𝗰𝗼 𝗕𝗮𝗹𝗮𝗻𝗰𝗲𝗮𝗱𝗼︰๑˚₊",
    description: `┌─────────────────┐
        → ___Este es uno de los físicos probablemente mas completo dentro de todo Blue Lock es delgado pero musculado, con un excelente equilibrio y una velocidad buena para cualquier punto. Ademas de contar con una buena potencia a la hora de tirar y una resistencia mucho más generosa que los demás fisicos. Este físico no solo sobresale únicamente en un atributo, si no que es sobresaliente en casi todos. Sin embargo tener este estilo de físico es difícil de mantener así que nunca te saltes tus comidas ni tus sueños inrol.___ 
        └─────────────────┘

        ➤ ___Este físico es probablemente uno de los físicos mas versátil y flexible, que te puede otorgar ventajas con tus armas siempre y cuando sepas usarlo a tu favor para crear tiros hermosos o mantenerte con energia incluso para poder durar un partido completo. Tienes una potenciación narrativa en todas las armas que esten relacionadas a un estilo de juego calculado, pausado y sobre todo preciso, de todas formas es un fisico por excelencia para mediocampistas o delanteros técnicos, ya que te da un +1 en fisico y pase.___

        ︿︿︿︿︿•°((💪)) °•︿︿︿︿︿`,
    color: 0x15C274,
    gif: "https://images-ext-1.discordapp.net/external/qyD4-mdsqnZmIrB-i3WQCDJ307lfr2d8Y3efHxJ1B2I/https/i.pinimg.com/736x/f8/35/0b/f8350b8d83f24905cc312c7171c6ee1e.jpg?format=webp"
};

const fisicos = [
    fisicoExplosivo,
    fisicoPotente,
    fisicoAgil,
    fisicoFlexible,
    fisicoBalanceado
];

module.exports = {
    name: 'fisico',  // ← AGREGAR ESTA LÍNEA
    data: new SlashCommandBuilder()
        .setName('fisico')
        .setDescription('Descubre cuál es tu fisico'),  
    async execute(interaction, args) {
        // Obtener el usuario correctamente
        const user = interaction.user || interaction.author;
        
        const randomIndex = Math.floor(Math.random() * fisicos.length);
        const mensajeRandom = fisicos[randomIndex];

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