const POINTS_PER_EGP = 2;
const MAX_GAME_POINTS_PER_CONVERSION = 1000;

function getWalletAmountForGamePoints(points) {
    if (typeof points === 'string' && !/^\d+$/.test(points.trim())) return null;
    if (typeof points !== 'number' && typeof points !== 'string') return null;
    const value = Number(points);
    if (!Number.isSafeInteger(value) || value < POINTS_PER_EGP ||
        value > MAX_GAME_POINTS_PER_CONVERSION || value % POINTS_PER_EGP !== 0) {
        return null;
    }
    return value / POINTS_PER_EGP;
}

module.exports = { getWalletAmountForGamePoints, MAX_GAME_POINTS_PER_CONVERSION };
