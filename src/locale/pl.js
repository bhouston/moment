//! moment.js locale configuration
//! locale : Polish [pl]
//! author : Rafal Hirsz : https://github.com/evoL

import moment from '../moment';

var monthsNominative =
        'styczeń_luty_marzec_kwiecień_maj_czerwiec_lipiec_sierpień_wrzesień_październik_listopad_grudzień'.split(
            '_'
        ),
    monthsSubjective =
        'stycznia_lutego_marca_kwietnia_maja_czerwca_lipca_sierpnia_września_października_listopada_grudnia'.split(
            '_'
        ),
    monthsParse = [
        /^sty/i,
        /^lut/i,
        /^mar/i,
        /^kwi/i,
        /^maj/i,
        /^cze/i,
        /^lip/i,
        /^sie/i,
        /^wrz/i,
        /^paź/i,
        /^lis/i,
        /^gru/i,
    ];
/**
 * @param {int} n
 * @returns {boolean}
 * @requires 0 <= n
 * @ensures few: result === (n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14))
 */
function plural(n) {
    return n % 10 < 5 && n % 10 > 1 && Math.floor(n / 10) % 10 !== 1;
}
/**
 * @param {int} number
 * @param {boolean} withoutSuffix
 * @param {string} key
 * @returns {string | undefined}
 * @requires 0 <= number
 * @ensures ss: implies(key === 'ss', result === String(number) + (number % 10 >= 2 && number % 10 <= 4 && !(number % 100 >= 12 && number % 100 <= 14) ? ' sekundy' : ' sekund'))
 * @ensures mm: implies(key === 'mm', result === String(number) + (number % 10 >= 2 && number % 10 <= 4 && !(number % 100 >= 12 && number % 100 <= 14) ? ' minuty' : ' minut'))
 * @ensures hh: implies(key === 'hh', result === String(number) + (number % 10 >= 2 && number % 10 <= 4 && !(number % 100 >= 12 && number % 100 <= 14) ? ' godziny' : ' godzin'))
 * @ensures ww: implies(key === 'ww', result === String(number) + (number % 10 >= 2 && number % 10 <= 4 && !(number % 100 >= 12 && number % 100 <= 14) ? ' tygodnie' : ' tygodni'))
 * @ensures MM: implies(key === 'MM', result === String(number) + (number % 10 >= 2 && number % 10 <= 4 && !(number % 100 >= 12 && number % 100 <= 14) ? ' miesiące' : ' miesięcy'))
 * @ensures yy: implies(key === 'yy', result === String(number) + (number % 10 >= 2 && number % 10 <= 4 && !(number % 100 >= 12 && number % 100 <= 14) ? ' lata' : ' lat'))
 */
function translate(number, withoutSuffix, key) {
    var result = number + ' ';
    switch (key) {
        case 'ss':
            return result + (plural(number) ? 'sekundy' : 'sekund');
        case 'm':
            return withoutSuffix ? 'minuta' : 'minutę';
        case 'mm':
            return result + (plural(number) ? 'minuty' : 'minut');
        case 'h':
            return withoutSuffix ? 'godzina' : 'godzinę';
        case 'hh':
            return result + (plural(number) ? 'godziny' : 'godzin');
        case 'ww':
            return result + (plural(number) ? 'tygodnie' : 'tygodni');
        case 'MM':
            return result + (plural(number) ? 'miesiące' : 'miesięcy');
        case 'yy':
            return result + (plural(number) ? 'lata' : 'lat');
    }
}

/**
 * @param {int} day
 * @returns {string}
 * @requires 0 <= day && day <= 6
 * @ensures sunday: (day === 0) === result.includes('niedzielę')
 * @ensures tuesday: (day === 2) === result.includes('We wtorek')
 * @ensures wednesday: (day === 3) === result.includes('środę')
 * @ensures saturday: (day === 6) === result.includes('sobotę')
 * @ensures time: result.endsWith('LT')
 */
function nextWeekFormat(day) {
    switch (day) {
        case 0:
            return '[W niedzielę o] LT';

        case 2:
            return '[We wtorek o] LT';

        case 3:
            return '[W środę o] LT';

        case 6:
            return '[W sobotę o] LT';

        default:
            return '[W] dddd [o] LT';
    }
}

/**
 * @param {int} day
 * @returns {string}
 * @requires 0 <= day && day <= 6
 * @ensures feminine: (day === 0 || day === 3 || day === 6) === result.includes('zeszłą')
 * @ensures masculine: (day === 1 || day === 2 || day === 4 || day === 5) === result.includes('zeszły]')
 * @ensures time: result.endsWith('LT')
 */
function lastWeekFormat(day) {
    switch (day) {
        case 0:
            return '[W zeszłą niedzielę o] LT';
        case 3:
            return '[W zeszłą środę o] LT';
        case 6:
            return '[W zeszłą sobotę o] LT';
        default:
            return '[W zeszły] dddd [o] LT';
    }
}

export default moment.defineLocale('pl', {
    months: function (momentToFormat, format) {
        if (!momentToFormat) {
            return monthsNominative;
        } else if (/D\.? MMMM/.test(format)) {
            return monthsSubjective[momentToFormat.month()];
        } else {
            return monthsNominative[momentToFormat.month()];
        }
    },
    monthsShort: 'sty_lut_mar_kwi_maj_cze_lip_sie_wrz_paź_lis_gru'.split('_'),
    monthsParse: monthsParse,
    longMonthsParse: monthsParse,
    shortMonthsParse: monthsParse,
    weekdays:
        'niedziela_poniedziałek_wtorek_środa_czwartek_piątek_sobota'.split('_'),
    weekdaysShort: 'ndz_pon_wt_śr_czw_pt_sob'.split('_'),
    weekdaysMin: 'Nd_Pn_Wt_Śr_Cz_Pt_So'.split('_'),
    longDateFormat: {
        LT: 'HH:mm',
        LTS: 'HH:mm:ss',
        L: 'DD.MM.YYYY',
        LL: 'D MMMM YYYY',
        LLL: 'D MMMM YYYY HH:mm',
        LLLL: 'dddd, D MMMM YYYY HH:mm',
    },
    calendar: {
        sameDay: '[Dziś o] LT',
        nextDay: '[Jutro o] LT',
        nextWeek: function () {
            return nextWeekFormat(this.day());
        },
        lastDay: '[Wczoraj o] LT',
        lastWeek: function () {
            return lastWeekFormat(this.day());
        },
        sameElse: 'L',
    },
    relativeTime: {
        future: 'za %s',
        past: '%s temu',
        s: 'kilka sekund',
        ss: translate,
        m: translate,
        mm: translate,
        h: translate,
        hh: translate,
        d: '1 dzień',
        dd: '%d dni',
        w: 'tydzień',
        ww: translate,
        M: 'miesiąc',
        MM: translate,
        y: 'rok',
        yy: translate,
    },
    dayOfMonthOrdinalParse: /\d{1,2}\./,
    ordinal: '%d.',
    week: {
        dow: 1, // Monday is the first day of the week.
        doy: 4, // The week that contains Jan 4th is the first week of the year.
    },
});
