//! moment.js locale configuration
//! locale : Luxembourgish [lb]
//! author : mweimerskirch : https://github.com/mweimerskirch
//! author : David Raison : https://github.com/kwisatz

import moment from '../moment';

/** @type {Record<string, string>} */
const relativeForms = {
        m: 'eng Minutt',
        h: 'eng Stonn',
        d: 'een Dag',
        M: 'ee Mount',
        y: 'ee Joer',
    },
    /** @type {Record<string, string>} */
    caseForms = {
        m: 'enger Minutt',
        h: 'enger Stonn',
        d: 'engem Dag',
        M: 'engem Mount',
        y: 'engem Joer',
    };

/**
 * @param {int} number
 * @param {boolean} withoutSuffix
 * @param {string} key
 * @param {boolean} isFuture
 * @returns {string}
 * @requires 0 <= number
 * @requires key === 'm' || key === 'h' || key === 'd' || key === 'M' || key === 'y'
 * @ensures d: implies(key === 'd', result === (withoutSuffix ? 'een Dag' : 'engem Dag'))
 * @ensures h: implies(key === 'h', result === (withoutSuffix ? 'eng Stonn' : 'enger Stonn'))
 */
function processRelativeTime(number, withoutSuffix, key, isFuture) {
    var format = withoutSuffix ? relativeForms[key] : caseForms[key];

    return format.replace('%d', String(number));
}
function processFutureTime(string) {
    var number = string.substr(0, string.indexOf(' '));
    if (eifelerRegelAppliesToNumber(number)) {
        return 'a ' + string;
    }
    return 'an ' + string;
}
function processPastTime(string) {
    var number = string.substr(0, string.indexOf(' '));
    if (eifelerRegelAppliesToNumber(number)) {
        return 'viru ' + string;
    }
    return 'virun ' + string;
}
/**
 * Returns true if the word before the given number loses the '-n' ending.
 * e.g. 'an 10 Deeg' but 'a 5 Deeg'
 *
 * @param number {integer}
 * @returns {boolean}
 */
function eifelerRegelAppliesToNumber(number) {
    number = parseInt(number, 10);
    if (isNaN(number)) {
        return false;
    }
    if (number < 0) {
        // Negative Number --> always true
        return true;
    } else if (number < 10) {
        // Only 1 digit
        if (4 <= number && number <= 7) {
            return true;
        }
        return false;
    } else if (number < 100) {
        // 2 digits
        var lastDigit = number % 10,
            firstDigit = number / 10;
        if (lastDigit === 0) {
            return eifelerRegelAppliesToNumber(firstDigit);
        }
        return eifelerRegelAppliesToNumber(lastDigit);
    } else if (number < 10000) {
        // 3 or 4 digits --> recursively check first digit
        while (number >= 10) {
            number = number / 10;
        }
        return eifelerRegelAppliesToNumber(number);
    } else {
        // Anything larger than 4 digits: recursively check first n-3 digits
        number = number / 1000;
        return eifelerRegelAppliesToNumber(number);
    }
}

/**
 * @param {int} day
 * @returns {string}
 * @requires 0 <= day && day <= 6
 * @ensures keepsN: (day === 2 || day === 4) === result.includes('Leschten')
 * @ensures dropsN: (day === 0 || day === 1 || day === 3 || day === 5 || day === 6) === result.includes('Leschte]')
 * @ensures time: result.endsWith('LT')
 */
function lastWeekFormat(day) {
    // Different date string for 'Dënschdeg' (Tuesday) and 'Donneschdeg' (Thursday) due to phonological rule
    switch (day) {
        case 2:
        case 4:
            return '[Leschten] dddd [um] LT';
        default:
            return '[Leschte] dddd [um] LT';
    }
}

export default moment.defineLocale('lb', {
    months: 'Januar_Februar_Mäerz_Abrëll_Mee_Juni_Juli_August_September_Oktober_November_Dezember'.split(
        '_'
    ),
    monthsShort:
        'Jan._Febr._Mrz._Abr._Mee_Jun._Jul._Aug._Sept._Okt._Nov._Dez.'.split(
            '_'
        ),
    monthsParseExact: true,
    weekdays:
        'Sonndeg_Méindeg_Dënschdeg_Mëttwoch_Donneschdeg_Freideg_Samschdeg'.split(
            '_'
        ),
    weekdaysShort: 'So._Mé._Dë._Më._Do._Fr._Sa.'.split('_'),
    weekdaysMin: 'So_Mé_Dë_Më_Do_Fr_Sa'.split('_'),
    weekdaysParseExact: true,
    longDateFormat: {
        LT: 'H:mm [Auer]',
        LTS: 'H:mm:ss [Auer]',
        L: 'DD.MM.YYYY',
        LL: 'D. MMMM YYYY',
        LLL: 'D. MMMM YYYY H:mm [Auer]',
        LLLL: 'dddd, D. MMMM YYYY H:mm [Auer]',
    },
    calendar: {
        sameDay: '[Haut um] LT',
        sameElse: 'L',
        nextDay: '[Muer um] LT',
        nextWeek: 'dddd [um] LT',
        lastDay: '[Gëschter um] LT',
        lastWeek: function () {
            return lastWeekFormat(this.day());
        },
    },
    relativeTime: {
        future: processFutureTime,
        past: processPastTime,
        s: 'e puer Sekonnen',
        ss: '%d Sekonnen',
        m: processRelativeTime,
        mm: '%d Minutten',
        h: processRelativeTime,
        hh: '%d Stonnen',
        d: processRelativeTime,
        dd: '%d Deeg',
        M: processRelativeTime,
        MM: '%d Méint',
        y: processRelativeTime,
        yy: '%d Joer',
    },
    dayOfMonthOrdinalParse: /\d{1,2}\./,
    ordinal: '%d.',
    week: {
        dow: 1, // Monday is the first day of the week.
        doy: 4, // The week that contains Jan 4th is the first week of the year.
    },
});
