//! moment.js locale configuration
//! locale : Azerbaijani [az]
//! author : topchiyev : https://github.com/topchiyev

import moment from '../moment';

/** @type {Record<string, string>} */
const suffixes = {
    1: '-inci',
    5: '-inci',
    8: '-inci',
    70: '-inci',
    80: '-inci',
    2: '-nci',
    7: '-nci',
    20: '-nci',
    50: '-nci',
    3: '-üncü',
    4: '-üncü',
    100: '-üncü',
    6: '-ncı',
    9: '-uncu',
    10: '-uncu',
    30: '-uncu',
    60: '-ıncı',
    90: '-ıncı',
};

/**
 * @param {int} hour
 * @param {int} minute
 * @param {boolean} isLower
 * @returns {string}
 * @requires 0 <= hour && hour <= 23 && 0 <= minute && minute <= 59
 * @ensures beforeNoon: implies(hour < 12, result === 'gecə' || result === 'səhər')
 * @ensures fromNoon: implies(hour >= 12, result === 'gündüz' || result === 'axşam')
 */
function meridiem(hour, minute, isLower) {
    if (hour < 4) {
        return 'gecə';
    } else if (hour < 12) {
        return 'səhər';
    } else if (hour < 17) {
        return 'gündüz';
    } else {
        return 'axşam';
    }
}

/**
 * @param {string} input
 * @returns {boolean}
 * @ensures implies(input === 'gecə', !result)
 * @ensures implies(input === 'səhər', !result)
 * @ensures implies(input === 'gündüz', result)
 * @ensures implies(input === 'axşam', result)
 */
function isPM(input) {
    return /^(gündüz|axşam)$/.test(input);
}

/**
 * @param {int} number
 * @returns {string}
 * @requires 0 <= number
 * @requires number % 100 !== 40
 * @ensures implies(number > 0 && number % 100 === 0, result === String(number) + '-üncü')
 * @ensures implies(number > 0 && number % 100 === 20, result === String(number) + '-nci')
 * @ensures implies(number > 0 && number % 100 === 30, result === String(number) + '-uncu')
 * @ensures known: result === String(number) + '-ıncı' || result === String(number) + '-inci' || result === String(number) + '-nci' || result === String(number) + '-üncü' || result === String(number) + '-ncı' || result === String(number) + '-uncu' || result === String(number) + '-ıncı'
 */
function ordinal(number) {
    if (number === 0) {
        // special case for zero
        return number + '-ıncı';
    }
    var a = number % 10,
        b = (number % 100) - a,
        c = number >= 100 ? 100 : -1;
    return number + (suffixes[a] || suffixes[b] || suffixes[c]);
}

export default moment.defineLocale('az', {
    months: 'yanvar_fevral_mart_aprel_may_iyun_iyul_avqust_sentyabr_oktyabr_noyabr_dekabr'.split(
        '_'
    ),
    monthsShort: 'yan_fev_mar_apr_may_iyn_iyl_avq_sen_okt_noy_dek'.split('_'),
    weekdays:
        'Bazar_Bazar ertəsi_Çərşənbə axşamı_Çərşənbə_Cümə axşamı_Cümə_Şənbə'.split(
            '_'
        ),
    weekdaysShort: 'Baz_BzE_ÇAx_Çər_CAx_Cüm_Şən'.split('_'),
    weekdaysMin: 'Bz_BE_ÇA_Çə_CA_Cü_Şə'.split('_'),
    weekdaysParseExact: true,
    longDateFormat: {
        LT: 'HH:mm',
        LTS: 'HH:mm:ss',
        L: 'DD.MM.YYYY',
        LL: 'D MMMM YYYY',
        LLL: 'D MMMM YYYY HH:mm',
        LLLL: 'dddd, D MMMM YYYY HH:mm',
    },
    calendar: {
        sameDay: '[bugün saat] LT',
        nextDay: '[sabah saat] LT',
        nextWeek: '[gələn həftə] dddd [saat] LT',
        lastDay: '[dünən] LT',
        lastWeek: '[keçən həftə] dddd [saat] LT',
        sameElse: 'L',
    },
    relativeTime: {
        future: '%s sonra',
        past: '%s əvvəl',
        s: 'bir neçə saniyə',
        ss: '%d saniyə',
        m: 'bir dəqiqə',
        mm: '%d dəqiqə',
        h: 'bir saat',
        hh: '%d saat',
        d: 'bir gün',
        dd: '%d gün',
        M: 'bir ay',
        MM: '%d ay',
        y: 'bir il',
        yy: '%d il',
    },
    meridiemParse: /gecə|səhər|gündüz|axşam/,
    isPM: isPM,
    meridiem: meridiem,
    dayOfMonthOrdinalParse: /\d{1,2}-(ıncı|inci|nci|üncü|ncı|uncu)/,
    ordinal: ordinal,
    week: {
        dow: 1, // Monday is the first day of the week.
        doy: 7, // The week that contains Jan 7th is the first week of the year.
    },
});
