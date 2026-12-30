//! moment.js locale configuration
//! locale : Pashto [ps]
//! author : Hanif Hefaz : https://github.com/hanifhefaz

import moment from '../moment';

/** @type {Record<string, string>} */
const symbolMap = {
        1: '۱',
        2: '۲',
        3: '۳',
        4: '۴',
        5: '۵',
        6: '۶',
        7: '۷',
        8: '۸',
        9: '۹',
        0: '۰',
    },
    /** @type {Record<string, string>} */
    numberMap = {
        '۱': '1',
        '۲': '2',
        '۳': '3',
        '۴': '4',
        '۵': '5',
        '۶': '6',
        '۷': '7',
        '۸': '8',
        '۹': '9',
        '۰': '0',
    },
    months = {
        format: 'جنوري_فبروري_مارچ_اپریل_مۍ_جون_جولای_اګست_سېپتمبر_اکتوبر_نومبر_دسمبر'.split(
            '_'
        ),
        standalone:
            'جنوري_فېبروري_مارچ_اپریل_مۍ_جون_جولای_اګست_سپتمبر_اکتوبر_نومبر_دسمبر'.split(
                '_'
            ),
        isFormat: /D[oD]?(\[[^\[\]]*\]|\s|,)+MMMM?/,
    },
    monthsShort = {
        format: 'جنوري_فبروري_مارچ_اپریل_مۍ_جون_جولای_اګست_سېپتمبر_اکتوبر_نومبر_دسمبر'.split(
            '_'
        ),
        standalone:
            'جنوري_فبروري_مارچ_اپریل_مۍ_جون_جولای_اګست_سپتمبر_اکتوبر_نومبر_دسمبر'.split(
                '_'
            ),
    },
    monthsParse = [
        /^جنوري$/i,
        /^(فبروري|فېبروري)$/i,
        /^مارچ$/i,
        /^اپریل$/i,
        /^مۍ$/i,
        /^جون$/i,
        /^جولای$/i,
        /^اګست$/i,
        /^(سپتمبر|سېپتمبر)$/i,
        /^اکتوبر$/i,
        /^نومبر$/i,
        /^دسمبر$/i,
    ],
    monthsRegex =
        /^(جنوري|فبروري|فېبروري|مارچ|اپریل|مۍ|جون|جولای|اګست|سپتمبر|سېپتمبر|اکتوبر|نومبر|دسمبر)/i,
    /** @type {Record<string, string>} */
    futureForms = {
        s: 'څو ثانيو',
        ss: '%d ثانيو',
        m: 'يوه دقيقه',
        mm: '%d دقيقو',
        h: 'يو ساعت',
        hh: '%d ساعتو',
        d: 'يوه ورځ',
        dd: '%d ورځو',
        M: 'يوه مياشت',
        MM: '%d مياشتو',
        y: 'يو کال',
        yy: '%d کالونو',
    },
    /** @type {Record<string, string>} */
    otherForms = {
        s: 'څو ثانيې',
        ss: '%d ثانيې',
        m: 'يوه دقيقه',
        mm: '%d دقيقې',
        h: 'يو ساعت',
        hh: '%d ساعتونه',
        d: 'يوه ورځ',
        dd: '%d ورځې',
        M: 'يوه مياشت',
        MM: '%d مياشتې',
        y: 'يو کال',
        yy: '%d کاله',
    };

/**
 * @param {int} number
 * @param {boolean} withoutSuffix
 * @param {string} key
 * @param {boolean} isFuture
 * @returns {string}
 * @requires 0 <= number
 * @requires key === 's' || key === 'ss' || key === 'm' || key === 'mm' || key === 'h' || key === 'hh' || key === 'd' || key === 'dd' || key === 'M' || key === 'MM' || key === 'y' || key === 'yy'
 * @ensures future: implies(key === 'yy' && isFuture && !withoutSuffix, result === String(number) + ' کالونو')
 * @ensures other: implies(key === 'yy' && (withoutSuffix || !isFuture), result === String(number) + ' کاله')
 * @ensures single: implies(key === 'h', result === 'يو ساعت')
 */
function relativeTime(number, withoutSuffix, key, isFuture) {
    var format =
        isFuture && !withoutSuffix ? futureForms[key] : otherForms[key];

    return format.replace('%d', String(number));
}

/**
 * @param {int} hour
 * @returns {string}
 * @requires 0 <= hour && hour <= 23
 * @ensures beforeNoon: implies(hour < 12, result === 'غ.م')
 * @ensures fromNoon: implies(hour >= 12, result === 'غ.و.')
 */
function meridiem(hour) {
    return hour < 12 ? 'غ.م' : 'غ.و.';
}

/**
 * @param {string} input
 * @returns {boolean}
 * @ensures implies(input === 'غ.م', !result)
 * @ensures implies(input === 'غ.و.', result)
 */
function isPM(input) {
    return input === 'غ.و.';
}

/**
 * @param {string} match
 * @returns {string}
 * @requires match === '۰' || match === '۱' || match === '۲' || match === '۳' || match === '۴' || match === '۵' || match === '۶' || match === '۷' || match === '۸' || match === '۹'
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

export default moment.defineLocale('ps', {
    months: months,
    monthsShort: monthsShort,
    monthsParse: monthsParse,
    longMonthsParse: monthsParse,
    shortMonthsParse: monthsParse,
    monthsRegex: monthsRegex,
    monthsShortRegex: monthsRegex,
    monthsStrictRegex: monthsRegex,
    monthsShortStrictRegex: monthsRegex,
    weekdays: 'یکشنبه_دوشنبه_سه شنبه_چهارشنبه_پنج شنبه_جمعه_شنبه'.split('_'),
    weekdaysShort: 'یکشنبه_دوشنبه_سه شنبه_چهارشنبه_پنج شنبه_جمعه_شنبه'.split(
        '_'
    ),
    weekdaysMin: 'ی_د_س_چ_پ_ج_ش'.split('_'),
    weekdaysParseExact: true,
    longDateFormat: {
        LT: 'H:mm',
        LTS: 'H:mm:ss',
        L: 'YYYY/M/D',
        LL: 'D MMMM YYYY',
        LLL: 'D MMMM YYYY H:mm',
        LLLL: 'dddd D, MMMM, YYYY [په] H:mm',
    },
    meridiemParse: /غ\.م|غ\.و\./,
    isPM: isPM,
    meridiem: meridiem,
    calendar: {
        sameDay: '[نن په] LT',
        nextDay: '[سبا په] LT',
        nextWeek: 'dddd [په] LT',
        lastDay: '[پرون په] LT',
        lastWeek: 'dddd [په] LT',
        sameElse: 'L',
    },
    relativeTime: {
        future: 'په %s کې',
        past: '%s مخکې',
        s: relativeTime,
        ss: relativeTime,
        m: relativeTime,
        mm: relativeTime,
        h: relativeTime,
        hh: relativeTime,
        d: relativeTime,
        dd: relativeTime,
        M: relativeTime,
        MM: relativeTime,
        y: relativeTime,
        yy: relativeTime,
    },
    preparse: function (string) {
        return string.replace(/[۰-۹]/g, toAsciiDigit).replace(/،/g, ',');
    },
    postformat: function (string) {
        return string.replace(/\d/g, toLocalDigit).replace(/,/g, '،');
    },
    dayOfMonthOrdinalParse: /\d{1,2}/,
    ordinal: '%d',
    week: {
        dow: 6, // Saturday is the first day of the week.
        doy: 12, // The week that contains Jan 12th is the first week of the year.
    },
});
