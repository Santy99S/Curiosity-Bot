const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    name: 'help',
    data: new SlashCommandBuilder()
        .setName('help')
        .setDescription('Muestra todos los comandos disponibles'),
    
    async execute(interaction) {
        const commandsPath = path.join(__dirname);
        const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));

        const embed = new EmbedBuilder()
            .setTitle('📋 Comandos Disponibles')
            .setColor(0x5865F2)
            .setFooter({ text: `Usado por ${(interaction.user || interaction.author).tag}` })
            .setTimestamp();

        const commandList = [];

        for (const file of commandFiles) {
            try {
                const command = require(`./${file}`);
                
                if (command.data && command.data.name) {
                    const name = command.data.name;
                    const desc = command.data.description || 'Sin descripción';
                    commandList.push(`\`/${name}\` — ${desc}`);
                }
            } catch (error) {
                console.error(`Error cargando ${file}:`, error);
            }
        }

        // Ordenar alfabéticamente
        commandList.sort();

        // Dividir en campos si hay muchos comandos (máximo 25 campos por embed)
        if (commandList.length > 25) {
            for (let i = 0; i < commandList.length; i += 25) {
                const chunk = commandList.slice(i, i + 25);
                embed.addFields({
                    name: i === 0 ? '📌 Comandos' : `📌 Comandos (página ${Math.floor(i / 25) + 2})`,
                    value: chunk.join('\n'),
                    valueLength: 1024
                });
            }
        } else {
            embed.addFields({
                name: '📌 Comandos',
                value: commandList.join('\n')
            });
        }

        await interaction.reply({ embeds: [embed] });
    }
};