import { default as toInt } from './to-int';

// compare two arrays, return the number of differences
/**
 * @param {readonly number[]} array1
 * @param {readonly number[]} array2
 * @param {boolean} dontConvert
 * @returns {int}
 * @ensures bounded: 0 <= result && result <= Math.max(array1.length, array2.length)
 * @ensures lengths: result >= Math.abs(array1.length - array2.length)
 */
export default function compareArrays(array1, array2, dontConvert) {
    var len = Math.min(array1.length, array2.length),
        lengthDiff = Math.abs(array1.length - array2.length),
        diffs = 0;
    for (let i = 0; i < len; i++) {
        if (
            (dontConvert && array1[i] !== array2[i]) ||
            (!dontConvert && toInt(array1[i]) !== toInt(array2[i]))
        ) {
            diffs++;
        }
    }
    return diffs + lengthDiff;
}
