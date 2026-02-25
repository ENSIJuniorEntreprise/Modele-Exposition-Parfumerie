const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, 'data.json');

const readData = () => {
    try {
        const data = fs.readFileSync(dataPath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        return { products: [], reservations: [] };
    }
};

const writeData = (data) => {
    try {
        fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
        return true;
    } catch (error) {
        console.error("Error writing data", error);
        return false;
    }
};

module.exports = { readData, writeData };
