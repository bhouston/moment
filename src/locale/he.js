//! moment.js locale configuration
//! locale : Hebrew [he]
//! author : Tomer Cohen : https://github.com/tomer
//! author : Moshe Simantov : https://github.com/DevelopmentIL
//! author : Tal Ater : https://github.com/TalAter

import moment from '../moment';

/**
 * @param {int} hour
 * @param {int} minute
 * @param {boolean} isLower
 * @returns {string}
 * @requires 0 <= hour && hour <= 23 && 0 <= minute && minute <= 59
 * @ensures beforeNoon: implies(hour < 12, result === 'לפנות בוקר' || result === 'בבוקר' || result === 'לפנה"צ' || result === 'לפני הצהריים')
 * @ensures fromNoon: implies(hour >= 12, result === 'אחה"צ' || result === 'אחרי הצהריים' || result === 'בערב')
 */
function meridiem(hour, minute, isLower) {
    if (hour < 5) {
        return 'לפנות בוקר';
    } else if (hour < 10) {
        return 'בבוקר';
    } else if (hour < 12) {
        return isLower ? 'לפנה"צ' : 'לפני הצהריים';
    } else if (hour < 18) {
        return isLower ? 'אחה"צ' : 'אחרי הצהריים';
    } else {
        return 'בערב';
    }
}

/**
 * @param {string} input
 * @returns {boolean}
 * @ensures implies(input === 'לפנות בוקר', !result)
 * @ensures implies(input === 'בבוקר', !result)
 * @ensures implies(input === 'לפנה"צ', !result)
 * @ensures implies(input === 'לפני הצהריים', !result)
 * @ensures implies(input === 'אחה"צ', result)
 * @ensures implies(input === 'אחרי הצהריים', result)
 * @ensures implies(input === 'בערב', result)
 */
function isPM(input) {
    return /^(אחה"צ|אחרי הצהריים|בערב)$/.test(input);
}

/**
 * @param {int} number
 * @returns {string}
 * @requires 0 <= number
 * @ensures dual: (result === 'שעתיים') === (number === 2)
 * @ensures counted: implies(number !== 2, result.startsWith(String(number) + ' '))
 */
function hoursInWords(number) {
    if (number === 2) {
        return 'שעתיים';
    }
    return number + ' שעות';
}

/**
 * @param {int} number
 * @returns {string}
 * @requires 0 <= number
 * @ensures dual: (result === 'יומיים') === (number === 2)
 * @ensures counted: implies(number !== 2, result.startsWith(String(number) + ' '))
 */
function daysInWords(number) {
    if (number === 2) {
        return 'יומיים';
    }
    return number + ' ימים';
}

/**
 * @param {int} number
 * @returns {string}
 * @requires 0 <= number
 * @ensures dual: (result === 'חודשיים') === (number === 2)
 * @ensures counted: implies(number !== 2, result.startsWith(String(number) + ' '))
 */
function monthsInWords(number) {
    if (number === 2) {
        return 'חודשיים';
    }
    return number + ' חודשים';
}

/**
 * @param {int} number
 * @returns {string}
 * @requires 0 <= number
 * @ensures dual: (result === 'שנתיים') === (number === 2)
 * @ensures counted: implies(number !== 2, result.startsWith(String(number) + ' '))
 * @ensures tens: implies(number % 10 === 0 && number > 10, result === String(number) + ' שנה')
 */
function yearsInWords(number) {
    if (number === 2) {
        return 'שנתיים';
    } else if (number % 10 === 0 && number !== 10) {
        return number + ' שנה';
    }
    return number + ' שנים';
}

export default moment.defineLocale('he', {
    months: 'ינואר_פברואר_מרץ_אפריל_מאי_יוני_יולי_אוגוסט_ספטמבר_אוקטובר_נובמבר_דצמבר'.split(
        '_'
    ),
    monthsShort:
        'ינו׳_פבר׳_מרץ_אפר׳_מאי_יוני_יולי_אוג׳_ספט׳_אוק׳_נוב׳_דצמ׳'.split('_'),
    weekdays: 'ראשון_שני_שלישי_רביעי_חמישי_שישי_שבת'.split('_'),
    weekdaysShort: 'א׳_ב׳_ג׳_ד׳_ה׳_ו׳_ש׳'.split('_'),
    weekdaysMin: 'א_ב_ג_ד_ה_ו_ש'.split('_'),
    longDateFormat: {
        LT: 'HH:mm',
        LTS: 'HH:mm:ss',
        L: 'DD/MM/YYYY',
        LL: 'D [ב]MMMM YYYY',
        LLL: 'D [ב]MMMM YYYY HH:mm',
        LLLL: 'dddd, D [ב]MMMM YYYY HH:mm',
        l: 'D/M/YYYY',
        ll: 'D MMM YYYY',
        lll: 'D MMM YYYY HH:mm',
        llll: 'ddd, D MMM YYYY HH:mm',
    },
    calendar: {
        sameDay: '[היום ב־]LT',
        nextDay: '[מחר ב־]LT',
        nextWeek: 'dddd [בשעה] LT',
        lastDay: '[אתמול ב־]LT',
        lastWeek: '[ביום] dddd [האחרון בשעה] LT',
        sameElse: 'L',
    },
    relativeTime: {
        future: 'בעוד %s',
        past: 'לפני %s',
        s: 'מספר שניות',
        ss: '%d שניות',
        m: 'דקה',
        mm: '%d דקות',
        h: 'שעה',
        hh: hoursInWords,
        d: 'יום',
        dd: daysInWords,
        M: 'חודש',
        MM: monthsInWords,
        y: 'שנה',
        yy: yearsInWords,
    },
    meridiemParse:
        /אחה"צ|לפנה"צ|אחרי הצהריים|לפני הצהריים|לפנות בוקר|בבוקר|בערב/i,
    isPM: isPM,
    meridiem: meridiem,
});
