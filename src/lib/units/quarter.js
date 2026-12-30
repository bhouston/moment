import { addFormatToken } from '../format/format';
import { addRegexToken, match1 } from '../parse/regex';
import { addParseToken } from '../parse/token';
import { MONTH } from './constants';
import toInt from '../utils/to-int';

// FORMATTING

addFormatToken('Q', 0, 'Qo', 'quarter');

// PARSING

addRegexToken('Q', match1);
addParseToken('Q', function (input, array) {
    array[MONTH] = (toInt(input) - 1) * 3;
});

// MOMENTS

/**
 * @param {int} month
 * @returns {int}
 * @requires 0 <= month && month <= 11
 * @ensures range: 1 <= result && result <= 4
 * @ensures contains: 3 * (result - 1) <= month && month < 3 * result
 */
function quarterOfMonth(month) {
    return Math.ceil((month + 1) / 3);
}

/**
 * @param {int} month
 * @param {int} quarter
 * @returns {int}
 * @requires 0 <= month && month <= 11 && 1 <= quarter && quarter <= 4
 * @ensures inQuarter: 3 * (quarter - 1) <= result && result < 3 * quarter
 * @ensures samePosition: result % 3 === month % 3
 */
function monthInQuarter(month, quarter) {
    return (quarter - 1) * 3 + (month % 3);
}

export function getSetQuarter(input) {
    return input == null
        ? quarterOfMonth(this.month())
        : this.month(monthInQuarter(this.month(), input));
}
