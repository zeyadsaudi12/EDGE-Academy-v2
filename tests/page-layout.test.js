const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const registry = require('../config/page-registry.json');

const root = path.resolve(__dirname, '..');

test('every registered page exists in its feature folder', () => {
    assert.equal(new Set(Object.values(registry)).size, Object.keys(registry).length);
    for (const [name, relative] of Object.entries(registry)) {
        assert.match(relative, /^[a-z-]+\/[a-z-]+\.html$/);
        assert.equal(path.basename(relative), name + '.html');
        assert.ok(fs.existsSync(path.join(root, 'public/pages', relative)), name);
    }
});

test('page styles and scripts have source and built files', () => {
    for (const relative of Object.values(registry)) {
        const html = fs.readFileSync(path.join(root, 'public/pages', relative), 'utf8');
        for (const match of html.matchAll(/\/(css|js)\/(pages\/[^"'?]+)\?v=[^"']+/g)) {
            for (const base of ['public/assets', 'public/assets/dist']) {
                assert.ok(fs.existsSync(path.join(root, base, match[1], match[2])), relative + ': ' + match[2]);
            }
        }
    }
});

test('feature modules resolve their local imports', () => {
    function walk(directory) {
        return fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
            const file = path.join(directory, entry.name);
            return entry.isDirectory() ? walk(file) : [file];
        });
    }
    for (const file of walk(path.join(root, 'features')).filter(file => file.endsWith('.js'))) {
        const source = fs.readFileSync(file, 'utf8');
        for (const match of source.matchAll(/\brequire\(\s*['"](\.[^'"]+)['"]\s*\)/g)) {
            assert.doesNotThrow(() => require.resolve(path.resolve(path.dirname(file), match[1])), file + ': ' + match[1]);
        }
    }
});
