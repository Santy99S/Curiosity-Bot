const {
    PermissionFlagsBits,
    SlashCommandBuilder,
    MessageFlags,
} = require('discord.js');

const {
    getAdminRoleIds,
    addAdminRole,
    removeAdminRole,
    setAdminRoles,
} = require('../storage/adminRoles');

module.exports = {
    name: 'set-admin-role',

    data: new SlashCommandBuilder()
        .setName('set-admin-role')
        .setDescription('Gestiona los roles administradores')
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
        .addSubcommand(subcommand =>
            subcommand
                .setName('add')
                .setDescription('Agrega un rol administrador')
                .addRoleOption(option =>
                    option
                        .setName('role')
                        .setDescription('Rol a agregar como admin')
                        .setRequired(true)
                )
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('remove')
                .setDescription('Elimina un rol administrador')
                .addRoleOption(option =>
                    option
                        .setName('role')
                        .setDescription('Rol a eliminar de admins')
                        .setRequired(true)
                )
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('set')
                .setDescription('Reemplaza TODOS los roles administradores')
                .addRoleOption(option =>
                    option
                        .setName('role1')
                        .setDescription('Rol administrador 1')
                        .setRequired(true)
                )
                .addRoleOption(option =>
                    option
                        .setName('role2')
                        .setDescription('Rol administrador 2 (opcional)')
                        .setRequired(false)
                )
                .addRoleOption(option =>
                    option
                        .setName('role3')
                        .setDescription('Rol administrador 3 (opcional)')
                        .setRequired(false)
                )
        )
        .addSubcommand(subcommand =>
            subcommand
                .setName('list')
                .setDescription('Muestra los roles administradores actuales')
        ),

    async execute(interaction, args) {
        // === DETECTAR CONTEXTO (SLASH VS PREFIJO) ===
        const isSlashCommand = interaction.isChatInputCommand?.() ?? false;

        let guildId, member, user;

        if (isSlashCommand) {
            guildId = interaction.guildId;
            member = interaction.member;
            user = interaction.user;
        } else {
            guildId = interaction.guild.id;
            member = interaction.member;
            user = interaction.author || interaction.user;
        }

        // === VERIFICAR PERMISOS DE ADMIN ===
        const adminRoleIds = await getAdminRoleIds(guildId);
        const isOwner = interaction.guild.ownerId === user.id;
        const isServerAdmin = adminRoleIds.some(roleId =>
            member.roles.cache.has(roleId)
        );

        if (!isOwner && !isServerAdmin) {
            const replyContent = '❌ Solo el dueño del servidor o los admins configurados pueden usar este comando.';

            if (isSlashCommand) {
                return interaction.reply({
                    content: replyContent,
                    flags: MessageFlags.Ephemeral,
                });
            } else {
                return interaction.reply({
                    content: replyContent,
                });
            }
        }

        // === SLASH COMMAND ===
        if (isSlashCommand) {
            const subcommand = interaction.options.getSubcommand();

            if (subcommand === 'add') {
                const role = interaction.options.getRole('role', true);

                if (role.managed) {
                    return interaction.reply({
                        content: '❌ No puedes usar un rol de integración como rol admin.',
                        flags: MessageFlags.Ephemeral,
                    });
                }

                const updated = await addAdminRole(guildId, role.id);

                return interaction.reply({
                    content: `✅ Rol agregado: <@&${role.id}>\n\nRoles admin actuales:\n${updated.map(id => `- <@&${id}>`).join('\n')}`,
                    flags: MessageFlags.Ephemeral,
                });
            }

            if (subcommand === 'remove') {
                const role = interaction.options.getRole('role', true);

                const updated = await removeAdminRole(guildId, role.id);

                if (updated.length === 0) {
                    return interaction.reply({
                        content: `✅ Rol eliminado: <@&${role.id}>\n\nNo quedan roles administradores guardados.`,
                        flags: MessageFlags.Ephemeral,
                    });
                }

                return interaction.reply({
                    content: `✅ Rol eliminado: <@&${role.id}>\n\nRoles admin actuales:\n${updated.map(id => `- <@&${id}>`).join('\n')}`,
                    flags: MessageFlags.Ephemeral,
                });
            }

            if (subcommand === 'set') {
                const roleIds = [
                    interaction.options.getRole('role1')?.id,
                    interaction.options.getRole('role2')?.id,
                    interaction.options.getRole('role3')?.id,
                ].filter(Boolean);

                const updated = await setAdminRoles(guildId, roleIds);

                if (updated.length === 0) {
                    return interaction.reply({
                        content: '✅ No hay roles administradores configurados.',
                        flags: MessageFlags.Ephemeral,
                    });
                }

                return interaction.reply({
                    content: `✅ Roles administradores actualizados:\n${updated.map(id => `- <@&${id}>`).join('\n')}`,
                    flags: MessageFlags.Ephemeral,
                });
            }

            if (subcommand === 'list') {
                const roleIds = await getAdminRoleIds(guildId);

                if (roleIds.length === 0) {
                    return interaction.reply({
                        content: 'No hay roles administradores configurados.',
                        flags: MessageFlags.Ephemeral,
                    });
                }

                return interaction.reply({
                    content: `Roles administradores actuales:\n${roleIds.map(id => `- <@&${id}>`).join('\n')}`,
                    flags: MessageFlags.Ephemeral,
                });
            }
        }

        // === COMANDO POR PREFIJO ===
        const subcommand = args[0]?.toLowerCase();
        const mention = interaction.mentions.roles.first();

        if (!subcommand) {
            return interaction.reply({
                content: `❌ Usa: \`!set-admin-role add\`, \`!set-admin-role remove\`, \`!set-admin-role list\`
                
                O usa el slash command: \`/set-admin-role\``,
            });
        }

        if (subcommand === 'add') {
            if (!mention) {
                return interaction.reply({
                    content: '❌ Menciona un rol para agregar como admin. Ejemplo: `!set-admin-role add @Admin`',
                });
            }

            if (mention.managed) {
                return interaction.reply({
                    content: '❌ No puedes usar un rol de integración como rol admin.',
                });
            }

            const updated = await addAdminRole(guildId, mention.id);

            return interaction.reply({
                content: `✅ Rol agregado: <@&${mention.id}>\n\nRoles admin actuales:\n${updated.map(id => `- <@&${id}>`).join('\n')}`,
            });
        }

        if (subcommand === 'remove') {
            if (!mention) {
                return interaction.reply({
                    content: '❌ Menciona un rol para eliminar de admins. Ejemplo: `!set-admin-role remove @Admin`',
                });
            }

            const updated = await removeAdminRole(guildId, mention.id);

            if (updated.length === 0) {
                return interaction.reply({
                    content: `✅ Rol eliminado: <@&${mention.id}>\n\nNo quedan roles administradores guardados.`,
                });
            }

            return interaction.reply({
                content: `✅ Rol eliminado: <@&${mention.id}>\n\nRoles admin actuales:\n${updated.map(id => `- <@&${id}>`).join('\n')}`,
            });
        }

        if (subcommand === 'list') {
            const roleIds = await getAdminRoleIds(guildId);

            if (roleIds.length === 0) {
                return interaction.reply({
                    content: 'No hay roles administradores configurados.',
                });
            }

            return interaction.reply({
                content: `Roles administradores actuales:\n${roleIds.map(id => `- <@&${id}>`).join('\n')}`,
            });
        }

        return interaction.reply({
            content: `❌ Subcomando no válido. Usa: \`add\`, \`remove\`, \`list\``,
        });
    },
};