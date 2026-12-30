/**
 * @param {readonly number[]} arr
 * @param {(value: number, index: number) => number} fn
 * @pure fn
 * @returns {number[]}
 * @ensures sameLength: result.length === arr.length
 */
export default function map(arr, fn) {
    var arrLen = arr.length;
    /** @type {number[]} */
    const res = [];
    for (let i = 0; i < arrLen; ++i) {
        res.push(fn(arr[i], i));
    }
    return res;
}
