const fs = require('fs');

const DATA_PATH = '/data/results.json';

function loadResults() {
    if (!fs.existsSync(DATA_PATH)) {
        fs.writeFileSync(DATA_PATH, JSON.stringify({ results: [] }, null, 2));
    }
    return JSON.parse(fs.readFileSync(DATA_PATH, 'utf-8'));
};

function saveResults(data) {
    fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2));
};

module.exports = {
    loadResults,
    saveResults,
};