//! moment.js locale configuration
//! locale : Bulgarian [bg]
//! author : Krasen Borisov : https://github.com/kraz

import moment from '../moment';

/**
 * @param {int} number
 * @returns {string}
 * @requires 0 <= number
 * @ensures teens: implies(number % 100 > 10 && number % 100 < 20, result === String(number) + '-ти')
 * @ensures first: implies(number % 10 === 1 && number % 100 !== 11, result === String(number) + '-ви')
 * @ensures second: implies(number % 10 === 2 && number % 100 !== 12, result === String(number) + '-ри')
 * @ensures seventh: implies((number % 10 === 7 || number % 10 === 8) && number % 100 !== 17 && number % 100 !== 18, result === String(number) + '-ми')
 * @ensures hundredth: implies(number > 0 && number % 100 === 0, result === String(number) + '-ен')
 */
function ordinal(number) {
    var lastDigit = number % 10,
        last2Digits = number % 100;
    if (number === 0) {
        return number + '-ев';
    } else if (last2Digits === 0) {
        return number + '-ен';
    } else if (last2Digits > 10 && last2Digits < 20) {
        return number + '-ти';
    } else if (lastDigit === 1) {
        return number + '-ви';
    } else if (lastDigit === 2) {
        return number + '-ри';
    } else if (lastDigit === 7 || lastDigit === 8) {
        return number + '-ми';
    } else {
        return number + '-ти';
    }
}

/**
 * @param {int} day
 * @returns {string | undefined}
 * @requires 0 <= day && day <= 6
 * @ensures feminine: (day === 0 || day === 3 || day === 6) === (result !== undefined && result.includes('Миналата'))
 * @ensures masculine: (day === 1 || day === 2 || day === 4 || day === 5) === (result !== undefined && result.includes('Миналия'))
 * @ensures time: result !== undefined && result.endsWith('LT')
 */
function lastWeekFormat(day) {
    switch (day) {
        case 0:
        case 3:
        case 6:
            return '[Миналата] dddd [в] LT';
        case 1:
        case 2:
        case 4:
        case 5:
            return '[Миналия] dddd [в] LT';
    }
}

export default moment.defineLocale('bg', {
    months: 'януари_февруари_март_април_май_юни_юли_август_септември_октомври_ноември_декември'.split(
        '_'
    ),
    monthsShort: 'яну_фев_мар_апр_май_юни_юли_авг_сеп_окт_ное_дек'.split('_'),
    weekdays: 'неделя_понеделник_вторник_сряда_четвъртък_петък_събота'.split(
        '_'
    ),
    weekdaysShort: 'нед_пон_вто_сря_чет_пет_съб'.split('_'),
    weekdaysMin: 'нд_пн_вт_ср_чт_пт_сб'.split('_'),
    longDateFormat: {
        LT: 'H:mm',
        LTS: 'H:mm:ss',
        L: 'D.MM.YYYY',
        LL: 'D MMMM YYYY',
        LLL: 'D MMMM YYYY H:mm',
        LLLL: 'dddd, D MMMM YYYY H:mm',
    },
    calendar: {
        sameDay: '[Днес в] LT',
        nextDay: '[Утре в] LT',
        nextWeek: 'dddd [в] LT',
        lastDay: '[Вчера в] LT',
        lastWeek: function () {
            return lastWeekFormat(this.day());
        },
        sameElse: 'L',
    },
    relativeTime: {
        future: 'след %s',
        past: 'преди %s',
        s: 'няколко секунди',
        ss: '%d секунди',
        m: 'минута',
        mm: '%d минути',
        h: 'час',
        hh: '%d часа',
        d: 'ден',
        dd: '%d дена',
        w: 'седмица',
        ww: '%d седмици',
        M: 'месец',
        MM: '%d месеца',
        y: 'година',
        yy: '%d години',
    },
    dayOfMonthOrdinalParse: /\d{1,2}-(ев|ен|ти|ви|ри|ми)/,
    ordinal: ordinal,
    week: {
        dow: 1, // Monday is the first day of the week.
        doy: 7, // The week that contains Jan 7th is the first week of the year.
    },
});
