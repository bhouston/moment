import './prototype';
import { getSetGlobalLocale } from './locales';

/**
 * @param {int} number
 * @returns {string}
 * @requires 0 <= number
 * @ensures english: result === String(number) + (number % 100 >= 11 && number % 100 <= 13 ? 'th' : number % 10 === 1 ? 'st' : number % 10 === 2 ? 'nd' : number % 10 === 3 ? 'rd' : 'th')
 */
function ordinal(number) {
    var b = number % 10,
        output =
            Math.floor((number % 100) / 10) === 1
                ? 'th'
                : b === 1
                  ? 'st'
                  : b === 2
                    ? 'nd'
                    : b === 3
                      ? 'rd'
                      : 'th';
    return number + output;
}

getSetGlobalLocale('en', {
    eras: [
        {
            since: '0001-01-01',
            until: +Infinity,
            offset: 1,
            name: 'Anno Domini',
            narrow: 'AD',
            abbr: 'AD',
        },
        {
            since: '0000-12-31',
            until: -Infinity,
            offset: 1,
            name: 'Before Christ',
            narrow: 'BC',
            abbr: 'BC',
        },
    ],
    dayOfMonthOrdinalParse: /\d{1,2}(th|st|nd|rd)/,
    ordinal: ordinal,
});
