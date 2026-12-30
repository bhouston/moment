//! moment.js locale configuration
//! locale : Turkish [tr]
//! authors : Erhan Gundogan : https://github.com/erhangundogan,
//!           Burak Yiğit Kaya: https://github.com/BYK

import moment from '../moment';

/** @type {Record<string, string>} */
const suffixes = {
    1: "'inci",
    5: "'inci",
    8: "'inci",
    70: "'inci",
    80: "'inci",
    2: "'nci",
    7: "'nci",
    20: "'nci",
    50: "'nci",
    3: "'üncü",
    4: "'üncü",
    100: "'üncü",
    6: "'ncı",
    9: "'uncu",
    10: "'uncu",
    30: "'uncu",
    60: "'ıncı",
    90: "'ıncı",
};

/**
 * @param {int} hours
 * @param {int} minutes
 * @param {boolean} isLower
 * @returns {string}
 * @requires 0 <= hours && hours <= 23 && 0 <= minutes && minutes <= 59
 * @ensures beforeNoon: implies(hours < 12, result === (isLower ? 'öö' : 'ÖÖ'))
 * @ensures fromNoon: implies(hours >= 12, result === (isLower ? 'ös' : 'ÖS'))
 */
function meridiem(hours, minutes, isLower) {
    if (hours < 12) {
        return isLower ? 'öö' : 'ÖÖ';
    } else {
        return isLower ? 'ös' : 'ÖS';
    }
}

/**
 * @param {string} input
 * @returns {boolean}
 * @ensures implies(input === 'öö', !result)
 * @ensures implies(input === 'ÖÖ', !result)
 * @ensures implies(input === 'ös', result)
 * @ensures implies(input === 'ÖS', result)
 */
function isPM(input) {
    return input === 'ös' || input === 'ÖS';
}

/**
 * @param {int} number
 * @param {string} period
 * @returns {string | number}
 * @requires 0 <= number
 * @ensures date: implies(period === 'D', result === number)
 * @requires number % 100 !== 40
 * @ensures known: period === 'd' || period === 'D' || period === 'Do' || period === 'DD' || result === String(number) + "'ıncı" || result === String(number) + "'inci" || result === String(number) + "'nci" || result === String(number) + "'üncü" || result === String(number) + "'ncı" || result === String(number) + "'uncu" || result === String(number) + "'ıncı"
 */
function ordinal(number, period) {
    switch (period) {
        case 'd':
        case 'D':
        case 'Do':
        case 'DD':
            return number;
        default: {
            if (number === 0) {
                // special case for zero
                return number + "'ıncı";
            }
            var a = number % 10,
                b = (number % 100) - a,
                c = number >= 100 ? 100 : -1;
            return number + (suffixes[a] || suffixes[b] || suffixes[c]);
        }
    }
}

export default moment.defineLocale('tr', {
    months: 'Ocak_Şubat_Mart_Nisan_Mayıs_Haziran_Temmuz_Ağustos_Eylül_Ekim_Kasım_Aralık'.split(
        '_'
    ),
    monthsShort: 'Oca_Şub_Mar_Nis_May_Haz_Tem_Ağu_Eyl_Eki_Kas_Ara'.split('_'),
    weekdays: 'Pazar_Pazartesi_Salı_Çarşamba_Perşembe_Cuma_Cumartesi'.split(
        '_'
    ),
    weekdaysShort: 'Paz_Pzt_Sal_Çar_Per_Cum_Cmt'.split('_'),
    weekdaysMin: 'Pz_Pt_Sa_Ça_Pe_Cu_Ct'.split('_'),
    meridiem: meridiem,
    meridiemParse: /öö|ÖÖ|ös|ÖS/,
    isPM: isPM,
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
        nextDay: '[yarın saat] LT',
        nextWeek: '[gelecek] dddd [saat] LT',
        lastDay: '[dün] LT',
        lastWeek: '[geçen] dddd [saat] LT',
        sameElse: 'L',
    },
    relativeTime: {
        future: '%s sonra',
        past: '%s önce',
        s: 'birkaç saniye',
        ss: '%d saniye',
        m: 'bir dakika',
        mm: '%d dakika',
        h: 'bir saat',
        hh: '%d saat',
        d: 'bir gün',
        dd: '%d gün',
        w: 'bir hafta',
        ww: '%d hafta',
        M: 'bir ay',
        MM: '%d ay',
        y: 'bir yıl',
        yy: '%d yıl',
    },
    ordinal: ordinal,
    week: {
        dow: 1, // Monday is the first day of the week.
        doy: 7, // The week that contains Jan 7th is the first week of the year.
    },
});
