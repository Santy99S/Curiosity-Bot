const fs = require('fs');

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

async function removeTeamMember(teamId, userId) {
    const teams = loadTeams();
    if (teams.members[teamId]?.[userId]) {
        delete teams.members[teamId][userId];
        saveTeams(teams);
        return true;
    }
    return false;
}

async function addTeamMember(teamId, userId, guildId) {
    const teams = loadTeams();
    if (!teams.members[teamId]) {
        teams.members[teamId] = {};
    }
    if (!teams.members[teamId][userId]) {
        teams.members[teamId][userId] = {
            joinedAt: Date.now(),
            guildId: guildId,
        };
        saveTeams(teams);
        return true;
    }
    return false;
}

module.exports = { loadTeams, saveTeams, removeTeamMember, addTeamMember };