//! moment.js locale configuration
//! locale : Kyrgyz [ky]
//! author : Chyngyz Arystan uulu : https://github.com/chyngyz

import moment from '../moment';

/** @type {Record<string, string>} */
const suffixes = {
    0: '-чү',
    1: '-чи',
    2: '-чи',
    3: '-чү',
    4: '-чү',
    5: '-чи',
    6: '-чы',
    7: '-чи',
    8: '-чи',
    9: '-чу',
    10: '-чу',
    20: '-чы',
    30: '-чу',
    40: '-чы',
    50: '-чү',
    60: '-чы',
    70: '-чи',
    80: '-чи',
    90: '-чу',
    100: '-чү',
};

/**
 * @param {int} number
 * @returns {string}
 * @requires 0 <= number
 * @requires number <= 100 || number % 10 !== 0 || number % 100 === 0
 * @ensures implies(number > 0 && number % 100 === 0, result === String(number) + '-чү')
 * @ensures implies(number > 0 && number % 100 === 10, result === String(number) + '-чу')
 * @ensures implies(number > 0 && number % 100 === 20, result === String(number) + '-чы')
 * @ensures implies(number > 0 && number % 100 === 30, result === String(number) + '-чу')
 * @ensures implies(number > 0 && number % 100 === 40, result === String(number) + '-чы')
 * @ensures implies(number > 0 && number % 100 === 50, result === String(number) + '-чү')
 * @ensures implies(number > 0 && number % 100 === 60, result === String(number) + '-чы')
 * @ensures implies(number > 0 && number % 100 === 70, result === String(number) + '-чи')
 * @ensures implies(number > 0 && number % 100 === 80, result === String(number) + '-чи')
 * @ensures implies(number > 0 && number % 100 === 90, result === String(number) + '-чу')
 * @ensures known: result === String(number) + '-чү' || result === String(number) + '-чү' || result === String(number) + '-чи' || result === String(number) + '-чы' || result === String(number) + '-чу'
 */
function ordinal(number) {
    var a = number % 10,
        b = number >= 100 ? 100 : -1;
    return number + (suffixes[number] || suffixes[a] || suffixes[b]);
}

export default moment.defineLocale('ky', {
    months: 'январь_февраль_март_апрель_май_июнь_июль_август_сентябрь_октябрь_ноябрь_декабрь'.split(
        '_'
    ),
    monthsShort: 'янв_фев_март_апр_май_июнь_июль_авг_сен_окт_ноя_дек'.split(
        '_'
    ),
    weekdays: 'Жекшемби_Дүйшөмбү_Шейшемби_Шаршемби_Бейшемби_Жума_Ишемби'.split(
        '_'
    ),
    weekdaysShort: 'Жек_Дүй_Шей_Шар_Бей_Жум_Ише'.split('_'),
    weekdaysMin: 'Жк_Дй_Шй_Шр_Бй_Жм_Иш'.split('_'),
    longDateFormat: {
        LT: 'HH:mm',
        LTS: 'HH:mm:ss',
        L: 'DD.MM.YYYY',
        LL: 'D MMMM YYYY',
        LLL: 'D MMMM YYYY HH:mm',
        LLLL: 'dddd, D MMMM YYYY HH:mm',
    },
    calendar: {
        sameDay: '[Бүгүн саат] LT',
        nextDay: '[Эртең саат] LT',
        nextWeek: 'dddd [саат] LT',
        lastDay: '[Кечээ саат] LT',
        lastWeek: '[Өткөн аптанын] dddd [күнү] [саат] LT',
        sameElse: 'L',
    },
    relativeTime: {
        future: '%s ичинде',
        past: '%s мурун',
        s: 'бирнече секунд',
        ss: '%d секунд',
        m: 'бир мүнөт',
        mm: '%d мүнөт',
        h: 'бир саат',
        hh: '%d саат',
        d: 'бир күн',
        dd: '%d күн',
        M: 'бир ай',
        MM: '%d ай',
        y: 'бир жыл',
        yy: '%d жыл',
    },
    dayOfMonthOrdinalParse: /\d{1,2}-(чи|чы|чү|чу)/,
    ordinal: ordinal,
    week: {
        dow: 1, // Monday is the first day of the week.
        doy: 7, // The week that contains Jan 7th is the first week of the year.
    },
});
