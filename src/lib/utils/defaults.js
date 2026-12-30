// Pick the first defined of two or three arguments.
/**
 * @param {number | null | undefined} a
 * @param {number | null | undefined} b
 * @param {number | null | undefined} c
 * @returns {number | null | undefined}
 * @ensures first: implies(a !== null && a !== undefined, Object.is(result, a))
 * @ensures second: implies((a === null || a === undefined) && b !== null && b !== undefined, Object.is(result, b))
 * @ensures last: implies((a === null || a === undefined) && (b === null || b === undefined), Object.is(result, c))
 */
export default function defaults(a, b, c) {
    if (a != null) {
        return a;
    }
    if (b != null) {
        return b;
    }
    return c;
}
