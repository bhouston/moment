//! moment.js locale configuration
//! locale : Bengali (Bangladesh) [bn-bd]
//! author : Asraf Hossain Patoary : https://github.com/ashwoolford

import moment from '../moment';

/** @type {Record<string, string>} */
const symbolMap = {
        1: '১',
        2: '২',
        3: '৩',
        4: '৪',
        5: '৫',
        6: '৬',
        7: '৭',
        8: '৮',
        9: '৯',
        0: '০',
    },
    /** @type {Record<string, string>} */
    numberMap = {
        '১': '1',
        '২': '2',
        '৩': '3',
        '৪': '4',
        '৫': '5',
        '৬': '6',
        '৭': '7',
        '৮': '8',
        '৯': '9',
        '০': '0',
    };

/**
 * @param {int} hour
 * @param {int} minute
 * @param {boolean} isLower
 * @returns {string}
 * @requires 0 <= hour && hour <= 23 && 0 <= minute && minute <= 59
 * @ensures known: result === 'রাত' || result === 'ভোর' || result === 'সকাল' || result === 'দুপুর' || result === 'বিকাল' || result === 'সন্ধ্যা'
 * @ensures implies(result === 'রাত', (hour < 4 || hour >= 16))
 * @ensures implies(result === 'ভোর', hour < 12)
 * @ensures implies(result === 'সকাল', hour < 12)
 * @ensures implies(result === 'দুপুর', (hour >= 3 && hour < 15))
 * @ensures implies(result === 'বিকাল', hour >= 12)
 * @ensures implies(result === 'সন্ধ্যা', hour >= 12)
 */
function meridiem(hour, minute, isLower) {
    if (hour < 4) {
        return 'রাত';
    } else if (hour < 6) {
        return 'ভোর';
    } else if (hour < 12) {
        return 'সকাল';
    } else if (hour < 15) {
        return 'দুপুর';
    } else if (hour < 18) {
        return 'বিকাল';
    } else if (hour < 20) {
        return 'সন্ধ্যা';
    } else {
        return 'রাত';
    }
}

/**
 * @param {int} hour
 * @param {string} meridiem
 * @returns {int | undefined}
 * @requires 1 <= hour && hour <= 12
 * @requires meridiem === 'রাত' || meridiem === 'ভোর' || meridiem === 'সকাল' || meridiem === 'দুপুর' || meridiem === 'বিকাল' || meridiem === 'সন্ধ্যা'
 * @ensures sameHour: result !== undefined && 0 <= result && result <= 23 && result % 12 === hour % 12
 * @ensures implies(meridiem === 'রাত' && ((hour % 12 >= 0 && hour % 12 <= 3) || (hour % 12 >= 8 && hour % 12 <= 11)), result !== undefined && ((result >= 0 && result <= 3) || (result >= 20 && result <= 23)))
 * @ensures implies(meridiem === 'ভোর' && ((hour % 12 >= 4 && hour % 12 <= 5)), result !== undefined && ((result >= 4 && result <= 5)))
 * @ensures implies(meridiem === 'সকাল' && ((hour % 12 >= 6 && hour % 12 <= 11)), result !== undefined && ((result >= 6 && result <= 11)))
 * @ensures implies(meridiem === 'দুপুর' && ((hour % 12 >= 0 && hour % 12 <= 2)), result !== undefined && ((result >= 12 && result <= 14)))
 * @ensures implies(meridiem === 'বিকাল' && ((hour % 12 >= 3 && hour % 12 <= 5)), result !== undefined && ((result >= 15 && result <= 17)))
 * @ensures implies(meridiem === 'সন্ধ্যা' && ((hour % 12 >= 6 && hour % 12 <= 7)), result !== undefined && ((result >= 18 && result <= 19)))
 */
function meridiemHour(hour, meridiem) {
    if (hour === 12) {
        hour = 0;
    }
    if (meridiem === 'রাত') {
        return hour < 4 ? hour : hour + 12;
    } else if (meridiem === 'ভোর') {
        return hour;
    } else if (meridiem === 'সকাল') {
        return hour;
    } else if (meridiem === 'দুপুর') {
        return hour >= 3 ? hour : hour + 12;
    } else if (meridiem === 'বিকাল') {
        return hour + 12;
    } else if (meridiem === 'সন্ধ্যা') {
        return hour + 12;
    }
}

/**
 * @param {string} match
 * @returns {string}
 * @requires match === '০' || match === '১' || match === '২' || match === '৩' || match === '৪' || match === '৫' || match === '৬' || match === '৭' || match === '৮' || match === '৯'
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

export default moment.defineLocale('bn-bd', {
    months: 'জানুয়ারি_ফেব্রুয়ারি_মার্চ_এপ্রিল_মে_জুন_জুলাই_আগস্ট_সেপ্টেম্বর_অক্টোবর_নভেম্বর_ডিসেম্বর'.split(
        '_'
    ),
    monthsShort:
        'জানু_ফেব্রু_মার্চ_এপ্রিল_মে_জুন_জুলাই_আগস্ট_সেপ্ট_অক্টো_নভে_ডিসে'.split(
            '_'
        ),
    weekdays: 'রবিবার_সোমবার_মঙ্গলবার_বুধবার_বৃহস্পতিবার_শুক্রবার_শনিবার'.split(
        '_'
    ),
    weekdaysShort: 'রবি_সোম_মঙ্গল_বুধ_বৃহস্পতি_শুক্র_শনি'.split('_'),
    weekdaysMin: 'রবি_সোম_মঙ্গল_বুধ_বৃহ_শুক্র_শনি'.split('_'),
    longDateFormat: {
        LT: 'A h:mm সময়',
        LTS: 'A h:mm:ss সময়',
        L: 'DD/MM/YYYY',
        LL: 'D MMMM YYYY',
        LLL: 'D MMMM YYYY, A h:mm সময়',
        LLLL: 'dddd, D MMMM YYYY, A h:mm সময়',
    },
    calendar: {
        sameDay: '[আজ] LT',
        nextDay: '[আগামীকাল] LT',
        nextWeek: 'dddd, LT',
        lastDay: '[গতকাল] LT',
        lastWeek: '[গত] dddd, LT',
        sameElse: 'L',
    },
    relativeTime: {
        future: '%s পরে',
        past: '%s আগে',
        s: 'কয়েক সেকেন্ড',
        ss: '%d সেকেন্ড',
        m: 'এক মিনিট',
        mm: '%d মিনিট',
        h: 'এক ঘন্টা',
        hh: '%d ঘন্টা',
        d: 'এক দিন',
        dd: '%d দিন',
        M: 'এক মাস',
        MM: '%d মাস',
        y: 'এক বছর',
        yy: '%d বছর',
    },
    preparse: function (string) {
        return string.replace(/[১২৩৪৫৬৭৮৯০]/g, toAsciiDigit);
    },
    postformat: function (string) {
        return string.replace(/\d/g, toLocalDigit);
    },

    meridiemParse: /রাত|ভোর|সকাল|দুপুর|বিকাল|সন্ধ্যা|রাত/,
    meridiemHour: meridiemHour,

    meridiem: meridiem,
    week: {
        dow: 0, // Sunday is the first day of the week.
        doy: 6, // The week that contains Jan 6th is the first week of the year.
    },
});
