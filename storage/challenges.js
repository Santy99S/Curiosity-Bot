const fs = require('fs');

const DATA_PATH = '/data/challenges.json';

function loadChallenges() {
    if (!fs.existsSync(DATA_PATH)) {
        fs.writeFileSync(DATA_PATH, JSON.stringify({ challenges: {} }, null, 2));
    }
    return JSON.parse(fs.readFileSync(DATA_PATH, 'utf-8'));
};

function saveChallenges(data) {
    fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2));
};

module.exports = {
    loadChallenges,
    saveChallenges,
};