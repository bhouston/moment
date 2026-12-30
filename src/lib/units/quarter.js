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

function quarterOfMonth(month) {
    return Math.ceil((month + 1) / 3);
}

function monthInQuarter(month, quarter) {
    return (quarter - 1) * 3 + (month % 3);
}

export function getSetQuarter(input) {
    return input == null
        ? quarterOfMonth(this.month())
        : this.month(monthInQuarter(this.month(), input));
}
