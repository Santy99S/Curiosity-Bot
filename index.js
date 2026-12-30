const {
    Client,
    GatewayIntentBits,
    Collection,
    PermissionFlagsBits,
    Events,
    MessageFlags,
} = require('discord.js');

const fs = require('node:fs');
const path = require('node:path');

const { getAdminRoleIds } = require('./storage/adminRoles');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMembers,
    ],
});

// Cargar comandos
client.commands = new Collection();

const commandsPath = path.join(__dirname, 'commands');
const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));

for (const file of commandFiles) {
    const command = require(path.join(commandsPath, file));
    if (command.name) {
        client.commands.set(command.name, command);
        console.log(`✅ Cargado comando: ${command.name}`);
    } else {
        console.warn(`⚠️ Comando sin nombre: ${file}`);
    }
}

// Prefijo del bot
const PREFIX = '!';

// === MANEJADOR DE MENSAJES (comandos por prefijo) ===
client.on(Events.MessageCreate, async message => {
    if (message.author.bot) return;
    if (!message.guild) return;

    if (!message.content.startsWith(PREFIX)) return;

    const args = message.content.slice(PREFIX.length).trim().split(/ +/);
    const commandName = args.shift().toLowerCase();

    const command = client.commands.get(commandName);
    if (!command) return;

    try {
        await command.execute(message, args, client);
    } catch (error) {
        console.error(`\n❌ Error en comando ${commandName}:`);
        console.error(error);

        try {
            await message.reply({
                content: '❌ Hubo un error ejecutando este comando.',
            });
        } catch (e) {
            console.error('Error al enviar respuesta:', e);
        }
    }
});

// === MANEJADOR DE INTERACCIONES ===
client.on(Events.InteractionCreate, async interaction => {
    // === AUTOCOMPLETE ===
    if (interaction.isAutocomplete()) {
        const command = client.commands.get(interaction.commandName);
        if (command && command.autocomplete) {
            try {
                await command.autocomplete(interaction);
            } catch (error) {
                console.error(`Error en autocomplete de ${interaction.commandName}:`, error);
            }
        }
        return;
    }

    // === SLASH COMMANDS ===
    if (interaction.isChatInputCommand()) {
        const command = client.commands.get(interaction.commandName);
        if (!command) {
            console.warn(`Comando no encontrado: ${interaction.commandName}`);
            return;
        }

        try {
            await command.execute(interaction);
        } catch (error) {
            console.error(`\n❌ Error en comando ${interaction.commandName}:`);
            console.error(error);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({
                    content: '❌ Hubo un error ejecutando este comando.',
                    flags: MessageFlags.Ephemeral,
                });
            } else {
                await interaction.reply({
                    content: '❌ Hubo un error ejecutando este comando.',
                    flags: MessageFlags.Ephemeral,
                });
            }
        }
        return;
    }

    // === BOTONES ===
    if (interaction.isButton()) {
        const customId = interaction.customId;

        // === confirm_leave ===
        if (customId.startsWith('confirm_leave|')) {
            const parts = customId.split('|');
            const teamId = parts[1];
            const userId = parts[2];
            const guildId = parts[3];

            if (interaction.user.id !== userId) {
                return interaction.reply({
                    content: '❌ Este botón no es para ti.',
                    flags: MessageFlags.Ephemeral,
                });
            }

            if (!interaction.guild) {
                return interaction.update({
                    content: '❌ No se puede procesar esta acción fuera de un servidor.',
                    components: [],
                });
            }

            const { removeTeamMember } = require('./storage/teams');
            const removed = await removeTeamMember(teamId, userId);

            if (removed) {
                try {
                    const teamsData = JSON.parse(fs.readFileSync('/data/teams.json', 'utf-8'));
                    const team = Object.values(teamsData.teams[guildId] || {})
                        .find(t => t.id === teamId);
                    
                    if (team) {
                        const role = await interaction.guild.roles.fetch(team.roleId);
                        if (role) {
                            await interaction.member.roles.remove(role);
                        }
                    }
                } catch (e) {
                    console.error('Error al remover rol:', e);
                }

                await interaction.update({
                    content: '✅ Has dejado el equipo exitosamente.',
                    components: [],
                });
            } else {
                await interaction.update({
                    content: '❌ No se pudo procesar tu salida del equipo.',
                    components: [],
                });
            }
            return;
        }

        if (customId.startsWith('cancel_leave|')) {
            await interaction.update({
                content: '↩ Salida cancelada.',
                components: [],
            });
            return;
        }

        // === team_accept / team_reject ===
        if (customId.startsWith('team_accept|')) {
            const parts = customId.split('|');
            const teamId = parts[1];
            const targetUserId = parts[2];
            const guildId = parts[3];

            if (interaction.user.id !== targetUserId) {
                return interaction.reply({
                    content: '❌ Este botón no es para ti.',
                    flags: MessageFlags.Ephemeral,
                });
            }

            if (!interaction.guild) {
                return interaction.update({
                    content: '❌ No se puede procesar esta acción fuera de un servidor.',
                    components: [],
                });
            }

            const { addTeamMember } = require('./storage/teams');
            const added = await addTeamMember(teamId, targetUserId, guildId);

            if (added) {
                try {
                    const teamsData = JSON.parse(fs.readFileSync('/data/teams.json', 'utf-8'));
                    const team = Object.values(teamsData.teams[guildId] || {})
                        .find(t => t.id === teamId);
                    if (team) {
                        const role = await interaction.guild.roles.fetch(team.roleId);
                        if (role) {
                            await interaction.member.roles.add(role);
                        }
                    }
                } catch (e) {
                    console.error('Error al asignar rol:', e);
                }

                await interaction.update({
                    content: '✅ ¡Te has unido al equipo exitosamente!',
                    components: [],
                });
            } else {
                await interaction.update({
                    content: '❌ No se pudo procesar tu invitación.',
                    components: [],
                });
            }
            return;
        }

        if (customId.startsWith('team_reject|')) {
            await interaction.update({
                content: '❌ Has rechazado la invitación.',
                components: [],
            });
            return;
        }

        // === confirm_delete ===
        if (customId.startsWith('confirm_delete|')) {
            const parts = customId.split('|');
            const teamId = parts[1];
            const guildId = parts[2];

            if (!interaction.guild) {
                return interaction.update({
                    content: '❌ No se puede procesar esta acción fuera de un servidor.',
                    components: [],
                });
            }

            // Cargar equipos directamente desde el JSON
            const DATA_PATH = '/data/teams.json';
            const teams = JSON.parse(fs.readFileSync(DATA_PATH, 'utf-8'));
            const guildTeams = teams.teams[guildId] || {};

            const team = guildTeams[teamId];

            if (!team) {
                return interaction.update({
                    content: '❌ Equipo no encontrado o ya eliminado.',
                    components: [],
                });
            }

            // Verificar permisos: dueño del servidor o admin
            const isOwner = interaction.guild.ownerId === interaction.user.id;
            const adminRoleIds = await getAdminRoleIds(guildId);
            const isAdmin = adminRoleIds.some(rid => interaction.member?.roles?.cache?.has(rid));

            if (!isOwner && !isAdmin) {
                return interaction.update({
                    content: '❌ No tienes permiso para eliminar este equipo.',
                    components: [],
                });
            }

            // Eliminar rol del servidor
            try {
                const role = await interaction.guild.roles.fetch(team.roleId);
                if (role) {
                    await role.delete(`Equipo "${team.name}" eliminado`);
                }
            } catch (e) {
                console.error('Error eliminando rol:', e);
            }

            // Eliminar datos del equipo
            delete teams.teams[guildId][teamId];
            delete teams.members[teamId];

            fs.writeFileSync(DATA_PATH, JSON.stringify(teams, null, 2));

            return interaction.update({
                content: `✅ Equipo **${team.name}** eliminado exitosamente.\n\nSe eliminaron todos los miembros y el rol del servidor.`,
                embeds: [],
                components: [],
            });
        }

        // === cancel_delete ===
        if (customId.startsWith('cancel_delete|')) {
            return interaction.update({
                content: '↩ Eliminación cancelada.',
                embeds: [],
                components: [],
            });
        }

            // === MENÚS SELECT (para robo de miembros) ===
        if (interaction.isStringSelectMenu()) {
            const customId = interaction.customId;

            if (customId.startsWith('rob_member|')) {
                const parts = customId.split('|');
                const winnerTeamId = parts[1];
                const loserTeamId = parts[2];
                const creatorId = parts[3];
                const selectedUserId = interaction.values[0];

                if (interaction.user.id !== creatorId) {
                    return interaction.reply({
                        content: '❌ Este menú no es para ti.',
                        flags: MessageFlags.Ephemeral,
                    });
                }

                // Validar que el usuario seleccionado existe en el equipo perdedor
                const teams = JSON.parse(fs.readFileSync('/data/teams.json', 'utf-8'));
                const loserMembers = teams.members[loserTeamId] || {};

                if (!loserMembers[selectedUserId]) {
                    return interaction.reply({
                        content: '❌ El usuario seleccionado no pertenece al equipo perdedor.',
                        flags: MessageFlags.Ephemeral,
                    });
                }

                // 1. Remover al usuario del equipo perdedor
                delete teams.members[loserTeamId][selectedUserId];

                // 2. Añadir al usuario al equipo ganador
                if (!teams.members[winnerTeamId]) {
                    teams.members[winnerTeamId] = {};
                }
                teams.members[winnerTeamId][selectedUserId] = {
                    joinedAt: Date.now(),
                    guildId: interaction.guildId, // Asumimos que el robo ocurre en el guild actual
                };

                fs.writeFileSync('/data/teams.json', JSON.stringify(teams, null, 2));

                // 3. Manejo de roles (simulado, necesitas ajustar según tu lógica de roles)
                try {
                    const winnerTeam = Object.values(teams.teams[interaction.guildId] || {})
                        .find(t => t.id === winnerTeamId);
                    const loserTeam = Object.values(teams.teams[interaction.guildId] || {})
                        .find(t => t.id === loserTeamId);

                    if (winnerTeam && loserTeam) {
                        const winnerRole = await interaction.guild.roles.fetch(winnerTeam.roleId);
                        const loserRole = await interaction.guild.roles.fetch(loserTeam.roleId);
                        const member = await interaction.guild.members.fetch(selectedUserId);

                        if (member) {
                            if (loserRole) await member.roles.remove(loserRole);
                            if (winnerRole) await member.roles.add(winnerRole);
                        }
                    }
                } catch (e) {
                    console.error('Error al actualizar roles:', e);
                }

                // Confirmar al usuario
                await interaction.reply({
                    content: `✅ Has robado al miembro y se ha unido a tu equipo.`,
                    flags: MessageFlags.Ephemeral,
                });
            }
        }
    }
});

// === MENSAJES: menciones de rol admin ===
client.on('messageCreate', async message => {
    if (message.author.bot) return;
    if (!message.guild) return;

    try {
        const adminRoleIds = await getAdminRoleIds(message.guild.id);

        const mentionedAdminRole = message.mentions.roles.find(role =>
            adminRoleIds.includes(role.id)
        );

        if (!mentionedAdminRole) return;

        if (!message.member.permissions.has(PermissionFlagsBits.Administrator)) {
            return;
        }

        await message.reply({
            content: `✅ Rol administrador detectado: <@&${mentionedAdminRole.id}>`,
        });

    } catch (error) {
        console.error('Error en messageCreate:', error);
    }
});

client.once(Events.ClientReady, () => {
    console.log(`✅ ${client.user.tag} está conectado!`);
});

client.login(process.env.TOKEN);