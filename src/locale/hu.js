//! moment.js locale configuration
//! locale : Hungarian [hu]
//! author : Adam Brunner : https://github.com/adambrunner
//! author : Peter Viszt  : https://github.com/passatgt

import moment from '../moment';

const weekEndings = [
    'vasárnap',
    'hétfőn',
    'kedden',
    'szerdán',
    'csütörtökön',
    'pénteken',
    'szombaton',
];
/**
 * @param {int} number
 * @param {boolean} withoutSuffix
 * @param {string} key
 * @param {boolean} isFuture
 * @returns {string}
 * @requires 0 <= number
 * @ensures ss: implies(key === 'ss', result === String(number) + (isFuture || withoutSuffix ? ' másodperc' : ' másodperce'))
 * @ensures mm: implies(key === 'mm', result === String(number) + (isFuture || withoutSuffix ? ' perc' : ' perce'))
 * @ensures hh: implies(key === 'hh', result === String(number) + (isFuture || withoutSuffix ? ' óra' : ' órája'))
 * @ensures dd: implies(key === 'dd', result === String(number) + (isFuture || withoutSuffix ? ' nap' : ' napja'))
 * @ensures MM: implies(key === 'MM', result === String(number) + (isFuture || withoutSuffix ? ' hónap' : ' hónapja'))
 * @ensures yy: implies(key === 'yy', result === String(number) + (isFuture || withoutSuffix ? ' év' : ' éve'))
 */
function translate(number, withoutSuffix, key, isFuture) {
    var num = number;
    switch (key) {
        case 's':
            return isFuture || withoutSuffix
                ? 'néhány másodperc'
                : 'néhány másodperce';
        case 'ss':
            return (
                num + (isFuture || withoutSuffix ? ' másodperc' : ' másodperce')
            );
        case 'm':
            return 'egy' + (isFuture || withoutSuffix ? ' perc' : ' perce');
        case 'mm':
            return num + (isFuture || withoutSuffix ? ' perc' : ' perce');
        case 'h':
            return 'egy' + (isFuture || withoutSuffix ? ' óra' : ' órája');
        case 'hh':
            return num + (isFuture || withoutSuffix ? ' óra' : ' órája');
        case 'd':
            return 'egy' + (isFuture || withoutSuffix ? ' nap' : ' napja');
        case 'dd':
            return num + (isFuture || withoutSuffix ? ' nap' : ' napja');
        case 'M':
            return 'egy' + (isFuture || withoutSuffix ? ' hónap' : ' hónapja');
        case 'MM':
            return num + (isFuture || withoutSuffix ? ' hónap' : ' hónapja');
        case 'y':
            return 'egy' + (isFuture || withoutSuffix ? ' év' : ' éve');
        case 'yy':
            return num + (isFuture || withoutSuffix ? ' év' : ' éve');
    }
    return '';
}
/**
 * @param {boolean} isFuture
 * @param {int} day
 * @returns {string}
 * @requires 0 <= day && day <= 6
 * @ensures past: result.startsWith('[múlt]') === !isFuture
 * @ensures sunday: (day === 0) === result.includes('vasárnap')
 * @ensures saturday: (day === 6) === result.includes('szombaton')
 * @ensures time: result.endsWith('LT[-kor]')
 */
function week(isFuture, day) {
    return (isFuture ? '' : '[múlt] ') + '[' + weekEndings[day] + '] LT[-kor]';
}

/**
 * @param {int} hours
 * @param {int} minutes
 * @param {boolean} isLower
 * @returns {string}
 * @requires 0 <= hours && hours <= 23 && 0 <= minutes && minutes <= 59
 * @ensures beforeNoon: implies(hours < 12, result === (isLower ? 'de' : 'DE'))
 * @ensures fromNoon: implies(hours >= 12, result === (isLower ? 'du' : 'DU'))
 */
function meridiem(hours, minutes, isLower) {
    if (hours < 12) {
        return isLower === true ? 'de' : 'DE';
    } else {
        return isLower === true ? 'du' : 'DU';
    }
}

/**
 * @param {string} input
 * @returns {boolean}
 * @ensures implies(input === 'de', !result)
 * @ensures implies(input === 'DE', !result)
 * @ensures implies(input === 'du', result)
 * @ensures implies(input === 'DU', result)
 */
function isPM(input) {
    return input.charAt(1).toLowerCase() === 'u';
}

export default moment.defineLocale('hu', {
    months: 'január_február_március_április_május_június_július_augusztus_szeptember_október_november_december'.split(
        '_'
    ),
    monthsShort:
        'jan._feb._márc._ápr._máj._jún._júl._aug._szept._okt._nov._dec.'.split(
            '_'
        ),
    monthsParseExact: true,
    weekdays: 'vasárnap_hétfő_kedd_szerda_csütörtök_péntek_szombat'.split('_'),
    weekdaysShort: 'vas_hét_kedd_sze_csüt_pén_szo'.split('_'),
    weekdaysMin: 'v_h_k_sze_cs_p_szo'.split('_'),
    longDateFormat: {
        LT: 'H:mm',
        LTS: 'H:mm:ss',
        L: 'YYYY.MM.DD.',
        LL: 'YYYY. MMMM D.',
        LLL: 'YYYY. MMMM D. H:mm',
        LLLL: 'YYYY. MMMM D., dddd H:mm',
    },
    meridiemParse: /de|du/i,
    isPM: isPM,
    meridiem: meridiem,
    calendar: {
        sameDay: '[ma] LT[-kor]',
        nextDay: '[holnap] LT[-kor]',
        nextWeek: function () {
            return week(true, this.day());
        },
        lastDay: '[tegnap] LT[-kor]',
        lastWeek: function () {
            return week(false, this.day());
        },
        sameElse: 'L',
    },
    relativeTime: {
        future: '%s múlva',
        past: '%s',
        s: translate,
        ss: translate,
        m: translate,
        mm: translate,
        h: translate,
        hh: translate,
        d: translate,
        dd: translate,
        M: translate,
        MM: translate,
        y: translate,
        yy: translate,
    },
    dayOfMonthOrdinalParse: /\d{1,2}\./,
    ordinal: '%d.',
    week: {
        dow: 1, // Monday is the first day of the week.
        doy: 4, // The week that contains Jan 4th is the first week of the year.
    },
});
