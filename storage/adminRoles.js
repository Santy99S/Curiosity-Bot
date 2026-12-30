const fs = require('node:fs/promises');
const path = require('node:path');

const DATA_DIR = path.join(process.cwd(), 'data');
const DATA_FILE = path.join(DATA_DIR, 'adminRoles.json');

function normalizeGuildId(guildId) {
    return String(guildId);
}

function normalizeRoleIds(roleIds = []) {
    return [...new Set(
        roleIds
            .map(id => String(id).trim())
            .filter(id => id.length > 0)
    )];
}

async function ensureDataFile() {
    await fs.mkdir(DATA_DIR, { recursive: true });

    try {
        await fs.access(DATA_FILE);
    } catch {
        await fs.writeFile(DATA_FILE, JSON.stringify({}, null, 2), 'utf8');
    }
}

async function readAdminRoles() {
    await ensureDataFile();

    try {
        const raw = await fs.readFile(DATA_FILE, 'utf8');
        return JSON.parse(raw);
    } catch {
        return {};
    }
}

async function writeAdminRoles(data) {
    await ensureDataFile();
    await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
}

async function getAdminRoleIds(guildId) {
    const data = await readAdminRoles();
    const guild = data[normalizeGuildId(guildId)] || [];

    if (guild.length > 0) {
        return guild;
    }

    return normalizeRoleIds(
        (process.env.ADMIN_ROLE_IDS || '')
            .split(',')
            .map(id => id.trim())
            .filter(id => id.length > 0)
    );
}

async function addAdminRole(guildId, roleId) {
    const data = await readAdminRoles();
    const key = normalizeGuildId(guildId);

    const current = data[key] || [];
    const updated = normalizeRoleIds([...current, roleId]);

    data[key] = updated;
    await writeAdminRoles(data);

    return updated;
}

async function removeAdminRole(guildId, roleId) {
    const data = await readAdminRoles();
    const key = normalizeGuildId(guildId);

    const current = data[key] || [];
    const updated = normalizeRoleIds(
        current.filter(id => id !== String(roleId))
    );

    data[key] = updated;
    await writeAdminRoles(data);

    return updated;
}

async function setAdminRoles(guildId, roleIds) {
    const data = await readAdminRoles();
    const key = normalizeGuildId(guildId);

    const updated = normalizeRoleIds(roleIds);

    data[key] = updated;
    await writeAdminRoles(data);

    return updated;
}

module.exports = {
    getAdminRoleIds,
    addAdminRole,
    removeAdminRole,
    setAdminRoles,
};