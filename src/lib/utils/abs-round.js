/**
 * @param {number} number
 * @returns {number}
 * @requires Number.isFinite(number)
 * @ensures whole: Number.isInteger(result)
 * @ensures small: implies(Math.abs(number) < 0.5, result === 0)
 * @ensures halves: implies(number === 2.5, result === 3) && implies(number === -2.5, result === -3)
 * @ensures sameSign: number >= 0 ? result >= 0 : result <= 0
 */
export default function absRound(number) {
    if (number < 0) {
        return Math.round(-1 * number) * -1;
    } else {
        return Math.round(number);
    }
}
