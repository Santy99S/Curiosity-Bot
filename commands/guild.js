const {
    SlashCommandBuilder,
    PermissionFlagsBits,
    EmbedBuilder,
    ActionRowBuilder,
    ButtonBuilder,
    ButtonStyle,
    MessageFlags,
} = require('discord.js');
const fs = require('fs');

const { getAdminRoleIds } = require('../storage/adminRoles');

const DATA_PATH = '/data/teams.json';

function loadTeams() {
    if (!fs.existsSync(DATA_PATH)) {
        fs.writeFileSync(DATA_PATH, JSON.stringify({ teams: {}, members: {} }, null, 2));
    }
    return JSON.parse(fs.readFileSync(DATA_PATH, 'utf-8'));
}

function saveTeams(data) {
    fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2));
}

module.exports = {
    name: 'guild',

    data: new SlashCommandBuilder()
        .setName('guild')
        .setDescription('Gestiona equipos en este servidor')

        .addSubcommand(subcommand =>
            subcommand
                .setName('create')
                .setDescription('Crea un nuevo equipo')
                .addStringOption(option =>
                    option.setName('name')
                        .setDescription('Nombre del equipo')
                        .setMinLength(2)
                        .setMaxLength(30)
                        .setRequired(true)
                        .addStringOption(option =>
                    option.setName('color')
                        .setDescription('Color del rol (rojo o blanco)')
                        .setRequired(true)
                        .addChoices(
                            { name: '🔴 Rojo', value: 'ff0000' },
                            { name: '⚪ Blanco', value: 'ffffff' }
                        )
                
                    )
                )
            )

        .addSubcommand(subcommand =>
            subcommand
            .setName('list')
            .setDescription('Muestra tus equipos o todos los equipos')
            .addStringOption(option =>
                option.setName('view')
                    .setDescription('Ver tus equipos o todos')
                    .addChoices(
                        { name: 'Mis equipos', value: 'mine' },
                        { name: 'Todos los equipos', value: 'all' }
                    )
                .setRequired(false)
            )
        )

        .addSubcommand(subcommand =>
            subcommand
                .setName('leave')
                .setDescription('Deja un equipo al que perteneces')
                .addStringOption(option =>
                    option.setName('team')
                        .setDescription('Nombre del equipo (o selecciona una sugerencia)')
                        .setRequired(true)
                        .setAutocomplete(true)
                )
        )

        .addSubcommand(subcommand =>
            subcommand
                .setName('invite')
                .setDescription('Invita a un usuario a un equipo')
                .addUserOption(option =>
                    option.setName('user')
                        .setDescription('Usuario a invitar')
                        .setRequired(true)
                )
                .addStringOption(option =>
                    option.setName('team')
                        .setDescription('Nombre del equipo (o selecciona una sugerencia)')
                        .setRequired(true)
                        .setAutocomplete(true)
                )
        )

        .addSubcommand(subcommand =>
            subcommand
                .setName('delete')
                .setDescription('Elimina un equipo completo')
                .addStringOption(option =>
                    option.setName('team')
                        .setDescription('Nombre del equipo (o selecciona una sugerencia)')
                        .setRequired(true)
                        .setAutocomplete(true)
                )
        )

        .addSubcommand(subcommand =>
            subcommand
                .setName('forceleave')
                .setDescription('Saca forzosamente a un usuario de un equipo')
                .addUserOption(option =>
                    option.setName('user')
                        .setDescription('Usuario a sacar')
                        .setRequired(true)
                )
                .addStringOption(option =>
                    option.setName('team')
                        .setDescription('Nombre del equipo (o selecciona una sugerencia)')
                        .setRequired(true)
                        .setAutocomplete(true)
                )
        )

        .addSubcommand(subcommand =>
            subcommand
                .setName('forceadd')
                .setDescription('Añade forzosamente a un usuario a un equipo')
                .addUserOption(option =>
                    option.setName('user')
                        .setDescription('Usuario a añadir')
                        .setRequired(true)
                )
                .addStringOption(option =>
                    option.setName('team')
                        .setDescription('Nombre del equipo (o selecciona una sugerencia)')
                        .setRequired(true)
                        .setAutocomplete(true)
                )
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

        if (commandName === 'guild' && optionName === 'team') {
            const subcommand = interaction.options.getSubcommand();

            if (subcommand === 'leave' || subcommand === 'invite') {
                // Solo sugerir equipos donde el usuario ES miembro
                for (const tid of teamKeys) {
                    const team = guildTeams[tid];
                    const members = teams.members[tid] || {};

                    if (members[userId]) {
                        if (team.name.toLowerCase().includes(focusedValue.toLowerCase())) {
                            choices.push({ name: team.name, value: team.name });
                        }
                    }
                }
            } else if (subcommand === 'delete' || subcommand === 'forceadd' || subcommand === 'forceleave') {
                // Sugerir TODOS los equipos del servidor
                for (const tid of teamKeys) {
                    const team = guildTeams[tid];
                    if (team.name.toLowerCase().includes(focusedValue.toLowerCase())) {
                        choices.push({ name: team.name, value: team.name });
                    }
                }
            }
        }

        // Limitar a 25 opciones (máximo de Discord)
        choices = choices.slice(0, 25);
        await interaction.respond(choices).catch(() => {});
    },

    async execute(interaction, args) {
        if (!interaction.guild) {
            if (interaction.isChatInputCommand?.() ?? false) {
                return interaction.reply({
                    content: '❌ Este comando solo se puede usar en un servidor.',
                    flags: MessageFlags.Ephemeral,
                });
            }
            return interaction.reply({
                content: '❌ Este comando solo se puede usar en un servidor.',
            });
        }

        const isSlash = interaction.isChatInputCommand?.() ?? false;
        let subcommand, subArgs;

        if (isSlash) {
            subcommand = interaction.options.getSubcommand();
        } else {
            subcommand = args[0]?.toLowerCase();
            subArgs = args.slice(1);
        }

        if (!subcommand) {
            if (isSlash) {
                return interaction.reply({
                    content: '❌ Usa: `/guild create`, `/guild list`, `/guild leave`, `/guild invite`, `/guild delete`, `/guild forceleave`, `/guild forceadd`',
                    flags: MessageFlags.Ephemeral,
                });
            }
            return interaction.reply({
                content: '❌ Usa: `!guild create <nombre> <color>`\n\nEjemplo: `!guild create Los papas FF03FF`',
            });
        }

        const guildId = interaction.guildId || interaction.guild.id;
        const userId = (interaction.user || interaction.author).id;

        const isAdminOnly = ['delete', 'forceleave', 'forceadd'].includes(subcommand);
        if (isAdminOnly) {
            try {
                const adminRoleIds = await getAdminRoleIds(guildId);
                const isOwner = interaction.guild.ownerId === userId;

                if (!Array.isArray(adminRoleIds) || adminRoleIds.length === 0) {
                    return _errorReply(isSlash, interaction, '❌ Error de configuración: No hay roles administrativos configurados para este servidor.', true);
                }

                const isServerAdmin = adminRoleIds.some(roleId => {
                    if (!roleId) return false;
                    return interaction.member?.roles?.cache?.has(roleId) || false;
                });

                if (!isOwner && !isServerAdmin) {
                    return _errorReply(isSlash, interaction, '❌ Solo el dueño del servidor o admins configurados pueden usar este comando.', true);
                }
            } catch (error) {
                console.error('Error checking admin permissions:', error);
                return _errorReply(isSlash, interaction, '❌ Error al verificar permisos de administrador.', true);
            }
        }

        // === create ===
        if (subcommand === 'create') {
            let teamName, rawColor;

            if (isSlash) {
                teamName = interaction.options.getString('name');
                rawColor = interaction.options.getString('color');
            } else {
                teamName = subArgs[0];
                rawColor = subArgs[1];

                if (!teamName || !rawColor) {
                    return interaction.reply({
                        content: '❌ Uso: `!guild create <nombre> <color>` o `/guild create`\n\nEjemplo: `!guild create Los papas FF03FF`',
                    });
                }
            }

            const teams = loadTeams();
            const existingTeam = Object.values(teams.teams).some(teamObj =>
                Object.values(teamObj).some(t => t.name.toLowerCase() === teamName.toLowerCase())
            );

            if (existingTeam) {
                return _errorReply(isSlash, interaction, `❌ Ya existe un equipo llamado **${teamName}** en algún servidor.`);
            }

            const teamId = `team_${Date.now()}`;

            try {
                const newRole = await interaction.guild.roles.create({
                    name: `[${teamName}]`,
                    color: parseInt(rawColor, 16),
                    reason: `Equipo creado por ${interaction.user || interaction.author.tag}`,
                    mentionable: false,
                });

                await interaction.member.roles.add(newRole);

                teams.teams[guildId] = teams.teams[guildId] || {};
                teams.teams[guildId][teamId] = {
                    id: teamId,
                    name: teamName,
                    roleId: newRole.id,
                    color: rawColor,
                    createdAt: Date.now(),
                };

                teams.members = teams.members || {};
                if (!teams.members[teamId]) {
                    teams.members[teamId] = {};
                }
                teams.members[teamId][userId] = {
                    joinedAt: Date.now(),
                    guildId: guildId,
                };

                saveTeams(teams);

                return _successReply(isSlash, interaction, `✅ Equipo **${teamName}** creado con éxito.\n\n- **ID:** \`${teamId}\`\n- **Rol:** ${newRole}\n- **Color:** \`${rawColor}\`\n\n🎉 Ya tienes el rol asignado.`);

            } catch (error) {
                console.error(error);
                return _errorReply(isSlash, interaction, '❌ No se pudo crear el equipo. Asegúrate de que el bot tiene permisos de **Manage Roles** y que su rol está por encima en la jerarquía.');
            }
        }

        // === list ===
        if (subcommand === 'list') {
            let viewMode = 'mine';

            if (isSlash) {
                viewMode = interaction.options.getString('view') || 'mine';
            } else {
                const viewArg = subArgs[0];
                if (viewArg === 'all') {
                    viewMode = 'all';
                } else if (viewArg !== 'mine') {
                    return interaction.reply({
                        content: '❌ Uso: `!guild list` o `!guild list all`',
                    });
                }
            }

            const teams = loadTeams();
            const guildTeams = teams.teams[guildId] || {};
            const isOwnerOrAdmin = interaction.member?.permissions?.has(PermissionFlagsBits.Administrator) || false;

            const embed = new EmbedBuilder()
                .setTitle('📋 Equipos en este servidor')
                .setColor('#5865F2')
                .setTimestamp();

            const teamKeys = Object.keys(guildTeams);

            if (teamKeys.length === 0) {
                embed.setDescription('📭 No hay equipos creados en este servidor.');
                return interaction.reply({ embeds: [embed] });
            }

            if (viewMode === 'all' || isOwnerOrAdmin) {
                for (const tid of teamKeys) {
                    const team = guildTeams[tid];
                    const members = teams.members[tid] || {};
                    const memberList = Object.keys(members).map(id => {
                        const member = interaction.guild.members.cache.get(id);
                        return member ? member.toString() : `<@${id}>`;
                    }).join(', ');

                    embed.addFields({
                        name: `🏷️ ${team.name}`,
                        value: `Rol: ${team.roleId}\nMiembros: ${Object.keys(members).length}\nColor: \`${team.color}\`\nMiembros: ${memberList || 'Ninguno'}`,
                        inline: false,
                    });
                }
            } else {
                let userTeams = [];
                for (const tid of teamKeys) {
                    const team = guildTeams[tid];
                    const members = teams.members[tid] || {};
                    if (members[userId]) {
                        userTeams.push({ team, members });
                    }
                }

                if (userTeams.length === 0) {
                    embed.setDescription('📭 No perteneces a ningún equipo.');
                } else {
                    for (const { team, members } of userTeams) {
                        const memberList = Object.keys(members).map(id => {
                            const member = interaction.guild.members.cache.get(id);
                            return member ? member.toString() : `<@${id}>`;
                        }).join(', ');

                        embed.addFields({
                            name: `🏷️ ${team.name}`,
                            value: `Rol: ${team.roleId}\nMiembros: ${Object.keys(members).length}\nColor: \`${team.color}\`\nMiembros: ${memberList}`,
                            inline: false,
                        });
                    }
                }
            }

            return interaction.reply({ embeds: [embed] });
        }

        // === leave ===
        if (subcommand === 'leave') {
            let teamNameInput;

            if (isSlash) {
                teamNameInput = interaction.options.getString('team');
            } else {
                teamNameInput = subArgs.join(' ');

                if (!teamNameInput) {
                    return interaction.reply({
                        content: '❌ Uso: `!guild leave <nombre>` o `/guild leave`',
                    });
                }
            }

            const teams = loadTeams();
            const guildTeams = teams.teams[guildId] || {};

            const team = Object.values(guildTeams).find(t =>
                t.name.toLowerCase() === teamNameInput.toLowerCase()
            );

            if (!team) {
                return _errorReply(isSlash, interaction, `❌ No se encontró ningún equipo llamado **${teamNameInput}** en este servidor.`);
            }

            const teamMembers = teams.members[team.id] || {};
            if (!teamMembers[userId]) {
                return _errorReply(isSlash, interaction, `❌ No perteneces al equipo **${team.name}**.`, true);
            }

            const embed = new EmbedBuilder()
                .setColor('#e74c3c')
                .setTitle('¿Estás seguro?')
                .setDescription(`<@${userId}> ¿Quieres dejar el equipo **${team.name}**?\n\nPerderás el rol del equipo y serás eliminado de la lista interna.`)
                .setTimestamp();

            const row = new ActionRowBuilder()
                .addComponents(
                    new ButtonBuilder()
                        .setCustomId(`confirm_leave|${team.id}|${userId}|${guildId}`)
                        .setLabel('🚪 Sí, dejar')
                        .setStyle(ButtonStyle.Danger),
                    new ButtonBuilder()
                        .setCustomId(`cancel_leave|${team.id}|${userId}|${guildId}`)
                        .setLabel('↩ Cancelar')
                        .setStyle(ButtonStyle.Secondary)
                );

            return interaction.reply({
                embeds: [embed],
                components: [row],
            });
        }

        // === invite ===
        if (subcommand === 'invite') {
            let targetUser, teamNameInput;

            if (isSlash) {
                targetUser = interaction.options.getUser('user');
                teamNameInput = interaction.options.getString('team');

                if (!targetUser) {
                    return _errorReply(isSlash, interaction, '❌ Debes mencionar al usuario a invitar.');
                }
                if (!teamNameInput) {
                    return _errorReply(isSlash, interaction, '❌ Debes indicar el nombre del equipo.');
                }
            } else {
                const mentionedUser = interaction.mentions?.users?.first();
                if (!mentionedUser) {
                    return interaction.reply({
                        content: '❌ Debes mencionar al usuario con @ para invitarlo.\n\nEjemplo: `!guild invite @Seiya HG`',
                    });
                }
                targetUser = mentionedUser;
                
                const fullContent = interaction.content.replace(/^!guild invite\s+/i, '').replace(/<@!?(\d+)>/g, '').trim();
                teamNameInput = fullContent;

                if (!teamNameInput) {
                    return interaction.reply({
                        content: '❌ Debes indicar el nombre del equipo después de mencionar al usuario.\n\nEjemplo: `!guild invite @Seiya HG`',
                    });
                }
            }

            const teams = loadTeams();
            const guildTeams = teams.teams[guildId] || {};

            const team = Object.values(guildTeams).find(t =>
                t.name.toLowerCase() === teamNameInput.toLowerCase()
            );

            if (!team) {
                return _errorReply(isSlash, interaction, `❌ No se encontró ningún equipo llamado **${teamNameInput}** en este servidor.`);
            }

            const teamMembers = teams.members[team.id] || {};
            if (teamMembers[targetUser.id]) {
                return _errorReply(isSlash, interaction, `❌ ${targetUser} ya es miembro del equipo **${team.name}**.`, true);
            }

            const embed = new EmbedBuilder()
                .setColor(parseInt(team.color.replace(/^#/, ''), 16))
                .setTitle(`📩 Invitación al equipo **${team.name}**`)
                .setDescription(`<@${targetUser.id}> ha sido invitado a unirse al equipo **${team.name}** en ${interaction.guild.name}.`)
                .addFields(
                    { name: 'Equipo', value: `**${team.name}**`, inline: true },
                    { name: 'Invitado por', value: (interaction.user || interaction.author).toString(), inline: true },
                    { name: 'Servidor', value: interaction.guild.name, inline: true }
                )
                .setTimestamp();

            const row = new ActionRowBuilder()
                .addComponents(
                    new ButtonBuilder()
                        .setCustomId(`team_accept|${team.id}|${targetUser.id}|${guildId}`)
                        .setLabel('✅ Aceptar')
                        .setStyle(ButtonStyle.Success),
                    new ButtonBuilder()
                        .setCustomId(`team_reject|${team.id}|${targetUser.id}|${guildId}`)
                        .setLabel('❌ Rechazar')
                        .setStyle(ButtonStyle.Danger)
                );

            return interaction.reply({
                embeds: [embed],
                components: [row],
            });
        }

        // === delete ===
        if (subcommand === 'delete') {
            let teamNameInput;

            if (isSlash) {
                teamNameInput = interaction.options.getString('team');
            } else {
                teamNameInput = subArgs.join(' ');

                if (!teamNameInput) {
                    return interaction.reply({
                        content: '❌ Uso: `!guild delete <nombre>` o `/guild delete`',
                    });
                }
            }

            const teams = loadTeams();
            const guildTeams = teams.teams[guildId] || {};

            const team = Object.values(guildTeams).find(t =>
                t.name.toLowerCase() === teamNameInput.toLowerCase()
            );

            if (!team) {
                return _errorReply(isSlash, interaction, `❌ No se encontró ningún equipo llamado **${teamNameInput}** en este servidor.`);
            }

            const memberCount = Object.keys(teams.members[team.id] || {}).length;

            const embed = new EmbedBuilder()
                .setColor('#e74c3c')
                .setTitle('⚠️ ¿Eliminar equipo?')
                .setDescription(`¿Estás seguro de que deseas eliminar el equipo **${team.name}**?\n\n**Miembros:** ${memberCount}\n**Rol:** <@&${team.roleId}>\n\n⚠️ Esta acción eliminará el equipo y a **todos** sus miembros de la lista.`)
                .setTimestamp();

            const row = new ActionRowBuilder()
                .addComponents(
                    new ButtonBuilder()
                        .setCustomId(`confirm_delete|${team.id}|${guildId}`)
                        .setLabel('🗑️ Sí, eliminar')
                        .setStyle(ButtonStyle.Danger),
                    new ButtonBuilder()
                        .setCustomId(`cancel_delete|${team.id}|${guildId}`)
                        .setLabel('↩ Cancelar')
                        .setStyle(ButtonStyle.Secondary)
                );

            return interaction.reply({
                embeds: [embed],
                components: [row],
            });
        }

        // === forceleave ===
        if (subcommand === 'forceleave') {
            let targetUser, teamNameInput;

            if (isSlash) {
                targetUser = interaction.options.getUser('user');
                teamNameInput = interaction.options.getString('team');

                if (!targetUser) {
                    return _errorReply(isSlash, interaction, '❌ Debes mencionar al usuario a sacar.');
                }
                if (!teamNameInput) {
                    return _errorReply(isSlash, interaction, '❌ Debes indicar el nombre del equipo.');
                }
            } else {
                const mentionedUser = interaction.mentions?.users?.first();
                if (!mentionedUser) {
                    return interaction.reply({
                        content: '❌ Debes mencionar al usuario que quieres sacar.\n\nEjemplo: `!guild forceleave @Seiya Los papas`',
                    });
                }
                targetUser = mentionedUser;
                
                const fullContent = interaction.content.replace(/^!guild forceleave\s+/i, '').replace(/<@!?(\d+)>/g, '').trim();
                teamNameInput = fullContent;

                if (!teamNameInput) {
                    return interaction.reply({
                        content: '❌ Debes indicar el nombre del equipo después de mencionar al usuario.\n\nEjemplo: `!guild forceleave @Seiya Los papas`',
                    });
                }
            }

            const teams = loadTeams();
            const guildTeams = teams.teams[guildId] || {};

            const team = Object.values(guildTeams).find(t =>
                t.name.toLowerCase() === teamNameInput.toLowerCase()
            );

            if (!team) {
                return _errorReply(isSlash, interaction, `❌ No se encontró ningún equipo llamado **${teamNameInput}** en este servidor.`);
            }

            const teamMembers = teams.members[team.id] || {};
            if (!teamMembers[targetUser.id]) {
                return _errorReply(isSlash, interaction, `❌ ${targetUser} no es miembro del equipo **${team.name}**.`, true);
            }

            delete teams.members[team.id][targetUser.id];
            saveTeams(teams);

            try {
                const role = await interaction.guild.roles.fetch(team.roleId);
                if (role) {
                    const member = await interaction.guild.members.fetch(targetUser.id);
                    if (member) {
                        await member.roles.remove(role);
                    }
                }
            } catch (e) {
                console.error('Error al remover rol:', e);
            }

            return _successReply(isSlash, interaction, `✅ ${targetUser} ha sido sacado forzosamente del equipo **${team.name}**.`, true);
        }

        // === forceadd ===
        if (subcommand === 'forceadd') {
            let targetUser, teamNameInput;

            if (isSlash) {
                targetUser = interaction.options.getUser('user');
                teamNameInput = interaction.options.getString('team');

                if (!targetUser) {
                    return _errorReply(isSlash, interaction, '❌ Debes mencionar al usuario a añadir.');
                }
                if (!teamNameInput) {
                    return _errorReply(isSlash, interaction, '❌ Debes indicar el nombre del equipo.');
                }
            } else {
                const mentionedUser = interaction.mentions?.users?.first();
                if (!mentionedUser) {
                    return interaction.reply({
                        content: '❌ Debes mencionar al usuario que quieres añadir.\n\nEjemplo: `!guild forceadd @Seiya Los papas`',
                    });
                }
                targetUser = mentionedUser;
                
                const fullContent = interaction.content.replace(/^!guild forceadd\s+/i, '').replace(/<@!?(\d+)>/g, '').trim();
                teamNameInput = fullContent;

                if (!teamNameInput) {
                    return interaction.reply({
                        content: '❌ Debes indicar el nombre del equipo después de mencionar al usuario.\n\nEjemplo: `!guild forceadd @Seiya Los papas`',
                    });
                }
            }

            const teams = loadTeams();
            const guildTeams = teams.teams[guildId] || {};

            const team = Object.values(guildTeams).find(t =>
                t.name.toLowerCase() === teamNameInput.toLowerCase()
            );

            if (!team) {
                return _errorReply(isSlash, interaction, `❌ No se encontró ningún equipo llamado **${teamNameInput}** en este servidor.`);
            }

            const teamMembers = teams.members[team.id] || {};
            if (teamMembers[targetUser.id]) {
                return _errorReply(isSlash, interaction, `❌ ${targetUser} ya es miembro del equipo **${team.name}**.`, true);
            }

            if (!teams.members[team.id]) {
                teams.members[team.id] = {};
            }
            teams.members[team.id][targetUser.id] = {
                joinedAt: Date.now(),
                guildId: guildId,
            };
            saveTeams(teams);

            try {
                const role = await interaction.guild.roles.fetch(team.roleId);
                if (role) {
                    const member = await interaction.guild.members.fetch(targetUser.id);
                    if (member) {
                        await member.roles.add(role);
                    }
                }
            } catch (e) {
                console.error('Error al asignar rol:', e);
            }

            return _successReply(isSlash, interaction, `✅ ${targetUser} ha sido añadido forzosamente al equipo **${team.name}**.`, true);
        }

        // === Subcomando no encontrado ===
        return _errorReply(isSlash, interaction, '❌ Subcomando no válido. Usa: `create`, `list`, `leave`, `invite`, `delete`, `forceleave`, `forceadd`');
    },
};

// === HELPERS ===
function _errorReply(isSlash, interaction, content, ephemeral = false) {
    if (isSlash) {
        return interaction.reply({
            content,
            flags: ephemeral ? MessageFlags.Ephemeral : undefined,
        });
    }
    return interaction.reply({ content });
}

function _successReply(isSlash, interaction, content, ephemeral = false) {
    if (isSlash) {
        return interaction.reply({
            content,
            flags: ephemeral ? MessageFlags.Ephemeral : undefined,
        });
    }
    return interaction.reply({ content });
}