/**
 * @param {int} n
 * @param {int} x
 * @returns {int}
 * @requires 0 < x && x <= 1000000 && Math.abs(n) <= 1000000000000
 * @ensures 0 <= result && result < x
 * @ensures (n - result) % x === 0
 */
export default function mod(n, x) {
    return ((n % x) + x) % x;
}
