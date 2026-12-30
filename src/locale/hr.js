//! moment.js locale configuration
//! locale : Croatian [hr]
//! author : Bojan Marković : https://github.com/bmarkovic

import moment from '../moment';

/**
 * @param {int} number
 * @param {boolean} withoutSuffix
 * @param {string} key
 * @returns {string | undefined}
 * @requires 0 <= number
 * @requires number <= 20
 * @ensures ss: implies(key === 'ss', result === String(number) + ' ' + (number % 10 === 1 && number % 100 !== 11 ? 'sekunda' : number % 10 >= 2 && number % 10 <= 4 && !(number % 100 >= 12 && number % 100 <= 14) ? 'sekunde' : 'sekundi'))
 * @ensures mm: implies(key === 'mm', result === String(number) + ' ' + (number % 10 === 1 && number % 100 !== 11 ? 'minuta' : number % 10 >= 2 && number % 10 <= 4 && !(number % 100 >= 12 && number % 100 <= 14) ? 'minute' : 'minuta'))
 * @ensures hh: implies(key === 'hh', result === String(number) + ' ' + (number % 10 === 1 && number % 100 !== 11 ? 'sat' : number % 10 >= 2 && number % 10 <= 4 && !(number % 100 >= 12 && number % 100 <= 14) ? 'sata' : 'sati'))
 * @ensures dd: implies(key === 'dd', result === String(number) + ' ' + (number % 10 === 1 && number % 100 !== 11 ? 'dan' : number % 10 >= 2 && number % 10 <= 4 && !(number % 100 >= 12 && number % 100 <= 14) ? 'dana' : 'dana'))
 * @ensures MM: implies(key === 'MM', result === String(number) + ' ' + (number % 10 === 1 && number % 100 !== 11 ? 'mjesec' : number % 10 >= 2 && number % 10 <= 4 && !(number % 100 >= 12 && number % 100 <= 14) ? 'mjeseca' : 'mjeseci'))
 * @ensures yy: implies(key === 'yy', result === String(number) + ' ' + (number % 10 === 1 && number % 100 !== 11 ? 'godina' : number % 10 >= 2 && number % 10 <= 4 && !(number % 100 >= 12 && number % 100 <= 14) ? 'godine' : 'godina'))
 */
function translate(number, withoutSuffix, key) {
    var result = number + ' ';
    switch (key) {
        case 'ss':
            if (number === 1) {
                result += 'sekunda';
            } else if (number === 2 || number === 3 || number === 4) {
                result += 'sekunde';
            } else {
                result += 'sekundi';
            }
            return result;
        case 'm':
            return withoutSuffix ? 'jedna minuta' : 'jedne minute';
        case 'mm':
            if (number === 1) {
                result += 'minuta';
            } else if (number === 2 || number === 3 || number === 4) {
                result += 'minute';
            } else {
                result += 'minuta';
            }
            return result;
        case 'h':
            return withoutSuffix ? 'jedan sat' : 'jednog sata';
        case 'hh':
            if (number === 1) {
                result += 'sat';
            } else if (number === 2 || number === 3 || number === 4) {
                result += 'sata';
            } else {
                result += 'sati';
            }
            return result;
        case 'dd':
            if (number === 1) {
                result += 'dan';
            } else {
                result += 'dana';
            }
            return result;
        case 'MM':
            if (number === 1) {
                result += 'mjesec';
            } else if (number === 2 || number === 3 || number === 4) {
                result += 'mjeseca';
            } else {
                result += 'mjeseci';
            }
            return result;
        case 'yy':
            if (number === 1) {
                result += 'godina';
            } else if (number === 2 || number === 3 || number === 4) {
                result += 'godine';
            } else {
                result += 'godina';
            }
            return result;
    }
}

/**
 * @param {int} day
 * @returns {string | undefined}
 * @requires 0 <= day && day <= 6
 * @ensures sunday: (day === 0) === (result !== undefined && result.includes('nedjelju'))
 * @ensures wednesday: (day === 3) === (result !== undefined && result.includes('srijedu'))
 * @ensures saturday: (day === 6) === (result !== undefined && result.includes('subotu'))
 * @ensures time: result !== undefined && result.endsWith('LT')
 */
function nextWeekFormat(day) {
    switch (day) {
        case 0:
            return '[u] [nedjelju] [u] LT';
        case 3:
            return '[u] [srijedu] [u] LT';
        case 6:
            return '[u] [subotu] [u] LT';
        case 1:
        case 2:
        case 4:
        case 5:
            return '[u] dddd [u] LT';
    }
}

/**
 * @param {int} day
 * @returns {string | undefined}
 * @requires 0 <= day && day <= 6
 * @ensures masculine: (day === 1 || day === 2 || day === 4 || day === 5) === (result !== undefined && result.includes('prošli]'))
 * @ensures sunday: (day === 0) === (result !== undefined && result.includes('nedjelju'))
 * @ensures wednesday: (day === 3) === (result !== undefined && result.includes('srijedu'))
 * @ensures saturday: (day === 6) === (result !== undefined && result.includes('subote'))
 * @ensures time: result !== undefined && result.endsWith('LT')
 */
function lastWeekFormat(day) {
    switch (day) {
        case 0:
            return '[prošlu] [nedjelju] [u] LT';
        case 3:
            return '[prošlu] [srijedu] [u] LT';
        case 6:
            return '[prošle] [subote] [u] LT';
        case 1:
        case 2:
        case 4:
        case 5:
            return '[prošli] dddd [u] LT';
    }
}

export default moment.defineLocale('hr', {
    months: {
        format: 'siječnja_veljače_ožujka_travnja_svibnja_lipnja_srpnja_kolovoza_rujna_listopada_studenoga_prosinca'.split(
            '_'
        ),
        standalone:
            'siječanj_veljača_ožujak_travanj_svibanj_lipanj_srpanj_kolovoz_rujan_listopad_studeni_prosinac'.split(
                '_'
            ),
    },
    monthsShort:
        'sij._velj._ožu._tra._svi._lip._srp._kol._ruj._lis._stu._pro.'.split(
            '_'
        ),
    monthsParseExact: true,
    weekdays: 'nedjelja_ponedjeljak_utorak_srijeda_četvrtak_petak_subota'.split(
        '_'
    ),
    weekdaysShort: 'ned._pon._uto._sri._čet._pet._sub.'.split('_'),
    weekdaysMin: 'ne_po_ut_sr_če_pe_su'.split('_'),
    weekdaysParseExact: true,
    longDateFormat: {
        LT: 'H:mm',
        LTS: 'H:mm:ss',
        L: 'DD.MM.YYYY',
        LL: 'Do MMMM YYYY',
        LLL: 'Do MMMM YYYY H:mm',
        LLLL: 'dddd, Do MMMM YYYY H:mm',
    },
    calendar: {
        sameDay: '[danas u] LT',
        nextDay: '[sutra u] LT',
        nextWeek: function () {
            return nextWeekFormat(this.day());
        },
        lastDay: '[jučer u] LT',
        lastWeek: function () {
            return lastWeekFormat(this.day());
        },
        sameElse: 'L',
    },
    relativeTime: {
        future: 'za %s',
        past: 'prije %s',
        s: 'par sekundi',
        ss: translate,
        m: translate,
        mm: translate,
        h: translate,
        hh: translate,
        d: 'dan',
        dd: translate,
        M: 'mjesec',
        MM: translate,
        y: 'godinu',
        yy: translate,
    },
    dayOfMonthOrdinalParse: /\d{1,2}\./,
    ordinal: '%d.',
    week: {
        dow: 1, // Monday is the first day of the week.
        doy: 7, // The week that contains Jan 7th is the first week of the year.
    },
});
