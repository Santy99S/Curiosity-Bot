const {
    SlashCommandBuilder,
    EmbedBuilder,
    ActionRowBuilder,
    ButtonBuilder,
    ButtonStyle,
    MessageFlags,
    StringSelectMenuBuilder,
} = require('discord.js');
const { getAdminRoleIds } = require('../storage/adminRoles');
const { loadChallenges, saveChallenges } = require('../storage/challenges');
const { loadTeams, saveTeams } = require('../storage/teams');
const { loadResults, saveResults } = require('../storage/results');

module.exports = {
    name: 'challenge',

    data: new SlashCommandBuilder()
        .setName('challenge')
        .setDescription('Gestiona enfrentamientos entre equipos de diferentes servidores')

        .addSubcommand(subcommand =>
            subcommand
                .setName('open')
                .setDescription('Abre un nuevo enfrentamiento entre equipos de distintos servidores')
                .addStringOption(option =>
                    option.setName('team1')
                        .setDescription('Nombre del primer equipo')
                        .setRequired(true)
                        .setAutocomplete(true)
                )
                .addStringOption(option =>
                    option.setName('team2')
                        .setDescription('Nombre del segundo equipo')
                        .setRequired(true)
                        .setAutocomplete(true)
                )
                .addStringOption(option =>
                    option.setName('guild2')
                        .setDescription('ID del servidor del segundo equipo')
                        .setRequired(true)
                )
        )

        .addSubcommand(subcommand =>
            subcommand
                .setName('close')
                .setDescription('Cierra un enfrentamiento y registra el resultado')
                .addStringOption(option =>
                    option.setName('team1_score')
                        .setDescription('Puntaje del Equipo 1')
                        .setRequired(true)
                )
                .addStringOption(option =>
                    option.setName('team2_score')
                        .setDescription('Puntaje del Equipo 2')
                        .setRequired(true)
                )
                .addStringOption(option =>
                    option.setName('winner')
                        .setDescription('Nombre del equipo ganador')
                        .setRequired(true)
                        .setAutocomplete(true)
                )
        )

        .addSubcommand(subcommand =>
            subcommand
                .setName('list')
                .setDescription('Muestra los enfrentamientos activos')
        ),

    async autocomplete(interaction) {
        const focusedValue = interaction.options.getFocused();
        const commandName = interaction.commandName;
        const optionName = interaction.options.getFocused(true).name;
        const userId = interaction.user.id;
        const guildId = interaction.guildId;

        const teams = loadTeams();
        const guildTeams = teams.teams[guildId] || {};
        const teamKeys = Object.keys(guildTeams);

        let choices = [];

        if (commandName === 'challenge' && (optionName === 'team1' || optionName === 'team2')) {
            for (const tid of teamKeys) {
                const team = guildTeams[tid];
                const members = teams.members[tid] || {};
                if (members[userId]) {
                    if (team.name.toLowerCase().includes(focusedValue.toLowerCase())) {
                        choices.push({ name: team.name, value: team.name });
                    }
                }
            }
        }

        choices = choices.slice(0, 25);
        await interaction.respond(choices).catch(() => {});
    },

    async execute(interaction) {
        if (!interaction.guild) {
            return interaction.reply({
                content: '❌ Este comando solo se puede usar en un servidor.',
                flags: MessageFlags.Ephemeral,
            });
        }

        const subcommand = interaction.options.getSubcommand();
        const guildId = interaction.guildId;
        const userId = interaction.user.id;

        // === open ===
        if (subcommand === 'open') {
            const team1Name = interaction.options.getString('team1');
            const team2Name = interaction.options.getString('team2');
            const guild2Id = interaction.options.getString('guild2');

            const teams = loadTeams();
            const guildTeams = teams.teams[guildId] || {};

            const team1 = Object.values(guildTeams).find(t =>
                t.name.toLowerCase() === team1Name.toLowerCase()
            );

            if (!team1) {
                return interaction.reply({
                    content: `❌ No se encontró el equipo **${team1Name}** en este servidor.`,
                    flags: MessageFlags.Ephemeral,
                });
            }

            // Verificar que el usuario pertenezca al equipo 1
            const team1Members = teams.members[team1.id] || {};
            if (!team1Members[userId]) {
                return interaction.reply({
                    content: `❌ No perteneces al equipo **${team1.name}**.`,
                    flags: MessageFlags.Ephemeral,
                });
            }

            const teamsInGuild2 = teams.teams[guild2Id] || {};
            const team2 = Object.values(teamsInGuild2).find(t =>
                t.name.toLowerCase() === team2Name.toLowerCase()
            );

            if (!team2) {
                return interaction.reply({
                    content: `❌ No se encontró el equipo **${team2Name}** en el servidor **${guild2Id}**.`,
                    flags: MessageFlags.Ephemeral,
                });
            }

            // Verificar que el usuario pertenezca al equipo 2
            const team2Members = teams.members[team2.id] || {};
            if (!team2Members[userId]) {
                return interaction.reply({
                    content: `❌ No perteneces al equipo **${team2.name}**.`,
                    flags: MessageFlags.Ephemeral,
                });
            }

            // Verificar que no haya desafíos activos para estos equipos
            const challenges = loadChallenges();
            for (const gId of Object.keys(challenges.challenges)) {
                for (const cId of Object.keys(challenges.challenges[gId])) {
                    const challenge = challenges.challenges[gId][cId];
                    if (challenge.status === 'active') {
                        if (challenge.team1 === team1.id || challenge.team2 === team1.id) {
                            return interaction.reply({
                                content: `❌ El equipo **${team1.name}** ya está en un enfrentamiento activo.`,
                                flags: MessageFlags.Ephemeral,
                            });
                        }
                        if (challenge.team1 === team2.id || challenge.team2 === team2.id) {
                            return interaction.reply({
                                content: `❌ El equipo **${team2.name}** ya está en un enfrentamiento activo.`,
                                flags: MessageFlags.Ephemeral,
                            });
                        }
                    }
                }
            }

            // Crear el desafío
            const challengeId = `challenge_${Date.now()}`;
            challenges.challenges[guildId] = challenges.challenges[guildId] || {};
            challenges.challenges[guildId][challengeId] = {
                id: challengeId,
                team1: team1.id,
                team1Name: team1.name,
                team1GuildId: guildId,
                team2: team2.id,
                team2Name: team2.name,
                team2GuildId: guild2Id,
                status: 'active',
                createdAt: Date.now(),
            };
            saveChallenges(challenges);

            const embed = new EmbedBuilder()
                .setTitle('⚔️ Nuevo Enfrentamiento Interestadual')
                .setColor('#e67e22')
                .setDescription(
                    `**${team1.name}** (${interaction.guild.name}) vs **${team2.name}** (${guild2Id})\n\n` +
                    `Un enfrentamiento ha sido abierto entre servidores. ¡Que gane el mejor equipo!`
                )
                .addFields(
                    { name: 'Equipo 1', value: `**${team1.name}**`, inline: true },
                    { name: 'Equipo 2', value: `**${team2.name}**`, inline: true }
                )
                .setTimestamp();

            return interaction.reply({ embeds: [embed] });
        }

        // === close ===
        if (subcommand === 'close') {
            try {
                const adminRoleIds = await getAdminRoleIds(guildId);
                const isOwner = interaction.guild.ownerId === userId;
                const isServerAdmin = adminRoleIds.some(roleId =>
                    interaction.member?.roles?.cache?.has(roleId)
                );

                if (!isOwner && !isServerAdmin) {
                    return interaction.reply({
                        content: '❌ Solo el dueño del servidor o admins configurados pueden cerrar enfrentamientos.',
                        flags: MessageFlags.Ephemeral,
                    });
                }
            } catch (error) {
                console.error('Error checking admin permissions:', error);
                return interaction.reply({
                    content: '❌ Error al verificar permisos de administrador.',
                    flags: MessageFlags.Ephemeral,
                });
            }

            const team1Score = parseInt(interaction.options.getString('team1_score'));
            const team2Score = parseInt(interaction.options.getString('team2_score'));
            const winnerName = interaction.options.getString('winner');

            if (isNaN(team1Score) || isNaN(team2Score)) {
                return interaction.reply({
                    content: '❌ Los puntajes deben ser números.',
                    flags: MessageFlags.Ephemeral,
                });
            }

            const challenges = loadChallenges();
            const activeChallenges = challenges.challenges[guildId] || {};

            let challenge = null;
            let challengeId = null;

            for (const cid of Object.keys(activeChallenges)) {
                const c = activeChallenges[cid];
                if (c.status === 'active') {
                    if ((c.team1Name === winnerName || c.team2Name === winnerName)) {
                        challenge = c;
                        challengeId = cid;
                        break;
                    }
                }
            }

            if (!challenge) {
                return interaction.reply({
                    content: '❌ No se encontró un enfrentamiento activo con el equipo ganador especificado.',
                    flags: MessageFlags.Ephemeral,
                });
            }

            let winnerNameStr, loserNameStr, winnerId, loserId;
            if (challenge.team1Name === winnerName) {
                winnerNameStr = challenge.team1Name;
                winnerId = challenge.team1;
                loserNameStr = challenge.team2Name;
                loserId = challenge.team2;
            } else {
                winnerNameStr = challenge.team2Name;
                winnerId = challenge.team2;
                loserNameStr = challenge.team1Name;
                loserId = challenge.team1;
            }

            // Registrar resultado
            const results = loadResults();
            results.results.push({
                id: `result_${Date.now()}`,
                challengeId: challengeId,
                team1: challenge.team1Name,
                team1GuildId: challenge.team1GuildId,
                team2: challenge.team2Name,
                team2GuildId: challenge.team2GuildId,
                score1: team1Score,
                score2: team2Score,
                winner: winnerNameStr,
                winnerId: winnerId,
                loserId: loserId,
                createdAt: Date.now(),
            });
            saveResults(results);

            // Actualizar estado del desafío
            challenge.status = 'completed';
            challenge.winner = winnerNameStr;
            challenge.completedAt = Date.now();
            saveChallenges(challenges);

            const embed = new EmbedBuilder()
                .setTitle('🏁 Enfrentamiento Finalizado')
                .setColor('#2ecc71')
                .setDescription(
                    `**${winnerNameStr}** ganó con un marcador de **${challenge.team1Name === winnerNameStr ? team1Score : team2Score} - ${challenge.team1Name === winnerNameStr ? team2Score : team1Score}** contra **${loserNameStr}**. 🎉\n\n` +
                    `🏆 ¡El equipo ganador puede robar un integrante!`
                )
                .setTimestamp();

            // Notificar al creador del equipo ganador
            await this._notifyRobber(interaction.client, winnerId, loserId, winnerNameStr, loserNameStr);

            return interaction.reply({ embeds: [embed] });
        }

        // === list ===
        if (subcommand === 'list') {
            const challenges = loadChallenges();
            const activeChallenges = challenges.challenges[guildId] || {};

            if (Object.keys(activeChallenges).length === 0) {
                return interaction.reply({
                    content: '📭 No hay enfrentamientos activos en este servidor.',
                    flags: MessageFlags.Ephemeral,
                });
            }

            const embed = new EmbedBuilder()
                .setTitle('⚔️ Enfrentamientos Activos')
                .setColor('#e67e22')
                .setTimestamp();

            for (const cid of Object.keys(activeChallenges)) {
                const challenge = activeChallenges[cid];
                embed.addFields({
                    name: `🆔 ${cid}`,
                    value: `**${challenge.team1Name}** (${challenge.team1GuildId}) vs **${challenge.team2Name}** (${challenge.team2GuildId})`,
                    inline: false,
                });
            }

            return interaction.reply({ embeds: [embed] });
        }
    },

    async _notifyRobber(client, winnerTeamId, loserTeamId, winnerName, loserName) {
        const teams = loadTeams();
        
        // Buscar el equipo ganador para obtener al creador
        let winnerTeamData = null;
        for (const guildId in teams.teams) {
            for (const teamId in teams.teams[guildId]) {
                if (teams.teams[guildId][teamId].id === winnerTeamId) {
                    winnerTeamData = teams.teams[guildId][teamId];
                    break;
                }
            }
        }

        if (!winnerTeamData || !winnerTeamData.createdBy) {
            console.error('No se pudo encontrar al creador del equipo ganador.');
            return;
        }

        const creatorId = winnerTeamData.createdBy;

        try {
            const user = await client.users.fetch(creatorId);
            
            // Obtener miembros del equipo perdedor
            const loserMembers = teams.members[loserTeamId] || {};
            const loserMemberIds = Object.keys(loserMembers);

            if (loserMemberIds.length === 0) {
                console.error('El equipo perdedor no tiene miembros para robar.');
                return;
            }

            // Crear opciones para el menú
            const options = loserMemberIds.map((id, index) => ({
                label: `Miembro ${index + 1}`,
                value: id,
                description: `ID: ${id.substring(0, 8)}...`,
            }));

            const selectMenu = new StringSelectMenuBuilder()
                .setCustomId(`rob_member|${winnerTeamId}|${loserTeamId}|${creatorId}`)
                .setPlaceholder('Selecciona un miembro para robar...')
                .addOptions(options);

            const row = new ActionRowBuilder().addComponents(selectMenu);

            const embed = new EmbedBuilder()
                .setTitle('🕵️ ¡Has ganado un enfrentamiento!')
                .setColor('#2ecc71')
                .setDescription(
                    `¡Felicidades! Tu equipo **${winnerName}** ha ganado.\n\n` +
                    `Puedes robar un integrante del equipo perdedor **${loserName}**. Selecciona uno a continuación.`
                )
                .setTimestamp();

            await user.send({ embeds: [embed], components: [row] });
            
        } catch (error) {
            console.error('No se pudo enviar DM al creador del equipo ganador:', error);
        }
    },
};