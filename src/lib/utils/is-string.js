/**
 * @param {unknown} input
 * @returns {boolean}
 * @ensures primitive: implies(typeof input === 'string', result)
 * @ensures other: implies(typeof input === 'number' || input === undefined || input === null, !result)
 */
export default function isString(input) {
    return typeof input === 'string' || input instanceof String;
}
