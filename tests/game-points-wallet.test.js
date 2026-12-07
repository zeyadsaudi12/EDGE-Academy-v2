const test = require('node:test');
const assert = require('node:assert/strict');
const { getWalletAmountForGamePoints } = require('../utils/gamePointsConversion');

test('game points convert to wallet cash at two points per EGP', () => {
    assert.equal(getWalletAmountForGamePoints(2), 1);
    assert.equal(getWalletAmountForGamePoints(198), 99);
    assert.equal(getWalletAmountForGamePoints(200), 100);
});

test('game point conversion rejects values that cannot be converted exactly', () => {
    assert.equal(getWalletAmountForGamePoints(1000), 500);
    for (const points of [0, 1, 3, 1001, 1002, 200.5, Number.MAX_SAFE_INTEGER + 1, NaN, Infinity, '0x10', '2e1']) {
        assert.equal(getWalletAmountForGamePoints(points), null);
    }
});
