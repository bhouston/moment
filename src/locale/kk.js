//! moment.js locale configuration
//! locale : Kazakh [kk]
//! authors : Nurlan Rakhimzhanov : https://github.com/nurlan

import moment from '../moment';

/** @type {Record<string, string>} */
const suffixes = {
    0: '-ші',
    1: '-ші',
    2: '-ші',
    3: '-ші',
    4: '-ші',
    5: '-ші',
    6: '-шы',
    7: '-ші',
    8: '-ші',
    9: '-шы',
    10: '-шы',
    20: '-шы',
    30: '-шы',
    40: '-шы',
    50: '-ші',
    60: '-шы',
    70: '-ші',
    80: '-ші',
    90: '-шы',
    100: '-ші',
};

/**
 * @param {int} number
 * @returns {string}
 * @requires 0 <= number
 * @requires number <= 100 || number % 10 !== 0 || number % 100 === 0
 * @ensures implies(number > 0 && number % 100 === 0, result === String(number) + '-ші')
 * @ensures implies(number > 0 && number % 100 === 10, result === String(number) + '-шы')
 * @ensures implies(number > 0 && number % 100 === 20, result === String(number) + '-шы')
 * @ensures implies(number > 0 && number % 100 === 30, result === String(number) + '-шы')
 * @ensures implies(number > 0 && number % 100 === 40, result === String(number) + '-шы')
 * @ensures implies(number > 0 && number % 100 === 50, result === String(number) + '-ші')
 * @ensures implies(number > 0 && number % 100 === 60, result === String(number) + '-шы')
 * @ensures implies(number > 0 && number % 100 === 70, result === String(number) + '-ші')
 * @ensures implies(number > 0 && number % 100 === 80, result === String(number) + '-ші')
 * @ensures implies(number > 0 && number % 100 === 90, result === String(number) + '-шы')
 * @ensures known: result === String(number) + '-ші' || result === String(number) + '-ші' || result === String(number) + '-шы'
 */
function ordinal(number) {
    var a = number % 10,
        b = number >= 100 ? 100 : -1;
    return number + (suffixes[number] || suffixes[a] || suffixes[b]);
}

export default moment.defineLocale('kk', {
    months: 'қаңтар_ақпан_наурыз_сәуір_мамыр_маусым_шілде_тамыз_қыркүйек_қазан_қараша_желтоқсан'.split(
        '_'
    ),
    monthsShort: 'қаң_ақп_нау_сәу_мам_мау_шіл_там_қыр_қаз_қар_жел'.split('_'),
    weekdays: 'жексенбі_дүйсенбі_сейсенбі_сәрсенбі_бейсенбі_жұма_сенбі'.split(
        '_'
    ),
    weekdaysShort: 'жек_дүй_сей_сәр_бей_жұм_сен'.split('_'),
    weekdaysMin: 'жк_дй_сй_ср_бй_жм_сн'.split('_'),
    longDateFormat: {
        LT: 'HH:mm',
        LTS: 'HH:mm:ss',
        L: 'DD.MM.YYYY',
        LL: 'D MMMM YYYY',
        LLL: 'D MMMM YYYY HH:mm',
        LLLL: 'dddd, D MMMM YYYY HH:mm',
    },
    calendar: {
        sameDay: '[Бүгін сағат] LT',
        nextDay: '[Ертең сағат] LT',
        nextWeek: 'dddd [сағат] LT',
        lastDay: '[Кеше сағат] LT',
        lastWeek: '[Өткен аптаның] dddd [сағат] LT',
        sameElse: 'L',
    },
    relativeTime: {
        future: '%s ішінде',
        past: '%s бұрын',
        s: 'бірнеше секунд',
        ss: '%d секунд',
        m: 'бір минут',
        mm: '%d минут',
        h: 'бір сағат',
        hh: '%d сағат',
        d: 'бір күн',
        dd: '%d күн',
        M: 'бір ай',
        MM: '%d ай',
        y: 'бір жыл',
        yy: '%d жыл',
    },
    dayOfMonthOrdinalParse: /\d{1,2}-(ші|шы)/,
    ordinal: ordinal,
    week: {
        dow: 1, // Monday is the first day of the week.
        doy: 7, // The week that contains Jan 7th is the first week of the year.
    },
});
