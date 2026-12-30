/**
 * @param {number} number
 * @returns {number}
 * @requires Number.isFinite(number)
 * @ensures Number.isInteger(result)
 * @ensures Math.abs(result) <= Math.abs(number)
 * @ensures number >= 0 ? result >= 0 : result <= 0
 * @ensures Math.abs(number) < Math.abs(result) + 1 || Math.abs(number) > 4503599627370496
 * @ensures implies(number < 0, !Object.is(result, -0))
 */
export default function absFloor(number) {
    if (number < 0) {
        // -0 -> 0
        return Math.ceil(number) || 0;
    } else {
        return Math.floor(number);
    }
}
