//! moment.js locale configuration
//! locale : Armenian [hy-am]
//! author : Armendarabyan : https://github.com/armendarabyan

import moment from '../moment';

/**
 * @param {int} hour
 * @returns {string}
 * @requires 0 <= hour && hour <= 23
 * @ensures beforeNoon: implies(hour < 12, result === 'գիշերվա' || result === 'առավոտվա')
 * @ensures fromNoon: implies(hour >= 12, result === 'ցերեկվա' || result === 'երեկոյան')
 */
function meridiem(hour) {
    if (hour < 4) {
        return 'գիշերվա';
    } else if (hour < 12) {
        return 'առավոտվա';
    } else if (hour < 17) {
        return 'ցերեկվա';
    } else {
        return 'երեկոյան';
    }
}

/**
 * @param {string} input
 * @returns {boolean}
 * @ensures implies(input === 'գիշերվա', !result)
 * @ensures implies(input === 'առավոտվա', !result)
 * @ensures implies(input === 'ցերեկվա', result)
 * @ensures implies(input === 'երեկոյան', result)
 */
function isPM(input) {
    return /^(ցերեկվա|երեկոյան)$/.test(input);
}

/**
 * @param {int} number
 * @param {string} period
 * @returns {string | number}
 * @requires 0 <= number
 * @ensures day: implies(period === 'DDD' || period === 'w' || period === 'W', result === String(number) + (number === 1 ? '-ին' : '-րդ'))
 * @ensures date: implies(period === 'D', result === number)
 */
function ordinal(number, period) {
    switch (period) {
        case 'DDD':
        case 'w':
        case 'W':
        case 'DDDo':
            if (number === 1) {
                return number + '-ին';
            }
            return number + '-րդ';
        default:
            return number;
    }
}

/**
 * @returns {string}
 * @ensures time: result.includes('dddd') && result.endsWith('LT')
 * @ensures past: result.includes('անցած') === false
 */
function nextWeek() {
    return 'dddd [օրը ժամը] LT';
}

/**
 * @returns {string}
 * @ensures time: result.includes('dddd') && result.endsWith('LT')
 * @ensures past: result.includes('անցած') === true
 */
function lastWeek() {
    return '[անցած] dddd [օրը ժամը] LT';
}

export default moment.defineLocale('hy-am', {
    months: {
        format: 'հունվարի_փետրվարի_մարտի_ապրիլի_մայիսի_հունիսի_հուլիսի_օգոստոսի_սեպտեմբերի_հոկտեմբերի_նոյեմբերի_դեկտեմբերի'.split(
            '_'
        ),
        standalone:
            'հունվար_փետրվար_մարտ_ապրիլ_մայիս_հունիս_հուլիս_օգոստոս_սեպտեմբեր_հոկտեմբեր_նոյեմբեր_դեկտեմբեր'.split(
                '_'
            ),
    },
    monthsShort: 'հնվ_փտր_մրտ_ապր_մյս_հնս_հլս_օգս_սպտ_հկտ_նմբ_դկտ'.split('_'),
    weekdays:
        'կիրակի_երկուշաբթի_երեքշաբթի_չորեքշաբթի_հինգշաբթի_ուրբաթ_շաբաթ'.split(
            '_'
        ),
    weekdaysShort: 'կրկ_երկ_երք_չրք_հնգ_ուրբ_շբթ'.split('_'),
    weekdaysMin: 'կրկ_երկ_երք_չրք_հնգ_ուրբ_շբթ'.split('_'),
    longDateFormat: {
        LT: 'HH:mm',
        LTS: 'HH:mm:ss',
        L: 'DD.MM.YYYY',
        LL: 'D MMMM YYYY թ.',
        LLL: 'D MMMM YYYY թ., HH:mm',
        LLLL: 'dddd, D MMMM YYYY թ., HH:mm',
    },
    calendar: {
        sameDay: '[այսօր] LT',
        nextDay: '[վաղը] LT',
        lastDay: '[երեկ] LT',
        nextWeek: nextWeek,
        lastWeek: lastWeek,
        sameElse: 'L',
    },
    relativeTime: {
        future: '%s հետո',
        past: '%s առաջ',
        s: 'մի քանի վայրկյան',
        ss: '%d վայրկյան',
        m: 'րոպե',
        mm: '%d րոպե',
        h: 'ժամ',
        hh: '%d ժամ',
        d: 'օր',
        dd: '%d օր',
        M: 'ամիս',
        MM: '%d ամիս',
        y: 'տարի',
        yy: '%d տարի',
    },
    meridiemParse: /գիշերվա|առավոտվա|ցերեկվա|երեկոյան/,
    isPM: isPM,
    meridiem: meridiem,
    dayOfMonthOrdinalParse: /\d{1,2}|\d{1,2}-(ին|րդ)/,
    ordinal: ordinal,
    week: {
        dow: 1, // Monday is the first day of the week.
        doy: 7, // The week that contains Jan 7th is the first week of the year.
    },
});
