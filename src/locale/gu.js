//! moment.js locale configuration
//! locale : Gujarati [gu]
//! author : Kaushik Thanki : https://github.com/Kaushik1987

import moment from '../moment';

/** @type {Record<string, string>} */
const symbolMap = {
        1: '૧',
        2: '૨',
        3: '૩',
        4: '૪',
        5: '૫',
        6: '૬',
        7: '૭',
        8: '૮',
        9: '૯',
        0: '૦',
    },
    /** @type {Record<string, string>} */
    numberMap = {
        '૧': '1',
        '૨': '2',
        '૩': '3',
        '૪': '4',
        '૫': '5',
        '૬': '6',
        '૭': '7',
        '૮': '8',
        '૯': '9',
        '૦': '0',
    };

/**
 * @param {int} hour
 * @param {int} minute
 * @param {boolean} isLower
 * @returns {string}
 * @requires 0 <= hour && hour <= 23 && 0 <= minute && minute <= 59
 * @ensures known: result === 'રાત' || result === 'સવાર' || result === 'બપોર' || result === 'સાંજ'
 * @ensures implies(result === 'રાત', (hour < 4 || hour >= 16))
 * @ensures implies(result === 'સવાર', hour < 12)
 * @ensures implies(result === 'બપોર', (hour >= 10 && hour < 22))
 * @ensures implies(result === 'સાંજ', hour >= 12)
 */
function meridiem(hour, minute, isLower) {
    if (hour < 4) {
        return 'રાત';
    } else if (hour < 10) {
        return 'સવાર';
    } else if (hour < 17) {
        return 'બપોર';
    } else if (hour < 20) {
        return 'સાંજ';
    } else {
        return 'રાત';
    }
}

/**
 * @param {int} hour
 * @param {string} meridiem
 * @returns {int | undefined}
 * @requires 1 <= hour && hour <= 12
 * @requires meridiem === 'રાત' || meridiem === 'સવાર' || meridiem === 'બપોર' || meridiem === 'સાંજ'
 * @ensures sameHour: result !== undefined && 0 <= result && result <= 23 && result % 12 === hour % 12
 * @ensures implies(meridiem === 'રાત' && ((hour % 12 >= 0 && hour % 12 <= 3) || (hour % 12 >= 8 && hour % 12 <= 11)), result !== undefined && ((result >= 0 && result <= 3) || (result >= 20 && result <= 23)))
 * @ensures implies(meridiem === 'સવાર' && ((hour % 12 >= 4 && hour % 12 <= 9)), result !== undefined && ((result >= 4 && result <= 9)))
 * @ensures implies(meridiem === 'બપોર' && ((hour % 12 >= 0 && hour % 12 <= 4) || (hour % 12 >= 10 && hour % 12 <= 11)), result !== undefined && ((result >= 10 && result <= 16)))
 * @ensures implies(meridiem === 'સાંજ' && ((hour % 12 >= 5 && hour % 12 <= 7)), result !== undefined && ((result >= 17 && result <= 19)))
 */
function meridiemHour(hour, meridiem) {
    if (hour === 12) {
        hour = 0;
    }
    if (meridiem === 'રાત') {
        return hour < 4 ? hour : hour + 12;
    } else if (meridiem === 'સવાર') {
        return hour;
    } else if (meridiem === 'બપોર') {
        return hour >= 10 ? hour : hour + 12;
    } else if (meridiem === 'સાંજ') {
        return hour + 12;
    }
}

/**
 * @param {string} match
 * @returns {string}
 * @requires match === '૦' || match === '૧' || match === '૨' || match === '૩' || match === '૪' || match === '૫' || match === '૬' || match === '૭' || match === '૮' || match === '૯'
 * @ensures roundTrip: symbolMap[result] === match
 */
function toAsciiDigit(match) {
    return numberMap[match];
}

/**
 * @param {string} match
 * @returns {string}
 * @requires match === '0' || match === '1' || match === '2' || match === '3' || match === '4' || match === '5' || match === '6' || match === '7' || match === '8' || match === '9'
 * @ensures roundTrip: numberMap[result] === match
 */
function toLocalDigit(match) {
    return symbolMap[match];
}

export default moment.defineLocale('gu', {
    months: 'જાન્યુઆરી_ફેબ્રુઆરી_માર્ચ_એપ્રિલ_મે_જૂન_જુલાઈ_ઑગસ્ટ_સપ્ટેમ્બર_ઑક્ટ્બર_નવેમ્બર_ડિસેમ્બર'.split(
        '_'
    ),
    monthsShort:
        'જાન્યુ._ફેબ્રુ._માર્ચ_એપ્રિ._મે_જૂન_જુલા._ઑગ._સપ્ટે._ઑક્ટ્._નવે._ડિસે.'.split(
            '_'
        ),
    monthsParseExact: true,
    weekdays: 'રવિવાર_સોમવાર_મંગળવાર_બુધ્વાર_ગુરુવાર_શુક્રવાર_શનિવાર'.split(
        '_'
    ),
    weekdaysShort: 'રવિ_સોમ_મંગળ_બુધ્_ગુરુ_શુક્ર_શનિ'.split('_'),
    weekdaysMin: 'ર_સો_મં_બુ_ગુ_શુ_શ'.split('_'),
    longDateFormat: {
        LT: 'A h:mm વાગ્યે',
        LTS: 'A h:mm:ss વાગ્યે',
        L: 'DD/MM/YYYY',
        LL: 'D MMMM YYYY',
        LLL: 'D MMMM YYYY, A h:mm વાગ્યે',
        LLLL: 'dddd, D MMMM YYYY, A h:mm વાગ્યે',
    },
    calendar: {
        sameDay: '[આજ] LT',
        nextDay: '[કાલે] LT',
        nextWeek: 'dddd, LT',
        lastDay: '[ગઇકાલે] LT',
        lastWeek: '[પાછલા] dddd, LT',
        sameElse: 'L',
    },
    relativeTime: {
        future: '%s મા',
        past: '%s પહેલા',
        s: 'અમુક પળો',
        ss: '%d સેકંડ',
        m: 'એક મિનિટ',
        mm: '%d મિનિટ',
        h: 'એક કલાક',
        hh: '%d કલાક',
        d: 'એક દિવસ',
        dd: '%d દિવસ',
        M: 'એક મહિનો',
        MM: '%d મહિનો',
        y: 'એક વર્ષ',
        yy: '%d વર્ષ',
    },
    preparse: function (string) {
        return string.replace(/[૧૨૩૪૫૬૭૮૯૦]/g, toAsciiDigit);
    },
    postformat: function (string) {
        return string.replace(/\d/g, toLocalDigit);
    },
    // Gujarati notation for meridiems are quite fuzzy in practice. While there exists
    // a rigid notion of a 'Pahar' it is not used as rigidly in modern Gujarati.
    meridiemParse: /રાત|બપોર|સવાર|સાંજ/,
    meridiemHour: meridiemHour,
    meridiem: meridiem,
    week: {
        dow: 0, // Sunday is the first day of the week.
        doy: 6, // The week that contains Jan 6th is the first week of the year.
    },
});
