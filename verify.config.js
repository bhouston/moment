const { globSync, readFileSync } = require('node:fs');

module.exports = {
    files: globSync('src/**/*.js')
        .filter((file) => readFileSync(file, 'utf8').includes('@ensures'))
        .sort(),
    isolated: true,
};
