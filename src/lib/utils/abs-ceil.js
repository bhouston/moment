/**
 * @param {number} number
 * @returns {number}
 * @requires Number.isFinite(number)
 * @ensures whole: Number.isInteger(result)
 * @ensures awayFromZero: Math.abs(result) >= Math.abs(number)
 * @ensures unchanged: implies(Number.isInteger(number), result === number)
 */
export default function absCeil(number) {
    if (number < 0) {
        return Math.floor(number);
    } else {
        return Math.ceil(number);
    }
}
