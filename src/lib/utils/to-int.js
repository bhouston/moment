import { default as absFloor } from './abs-floor';

/**
 * @param {number} argumentForCoercion
 * @returns {number}
 * @ensures Number.isInteger(result)
 * @ensures implies(Number.isInteger(argumentForCoercion), result === argumentForCoercion)
 */
export default function toInt(argumentForCoercion) {
    var coercedNumber = +argumentForCoercion,
        value = 0;

    if (coercedNumber !== 0 && isFinite(coercedNumber)) {
        value = absFloor(coercedNumber);
    }

    return value;
}
