//! moment.js locale configuration
//! locale : Montenegrin [me]
//! author : Miodrag Nikač <miodrag@restartit.me> : https://github.com/miodragnikac

import moment from '../moment';

var translator = {
    words: {
        //Different grammatical cases
        ss: ['sekund', 'sekunda', 'sekundi'],
        m: ['jedan minut', 'jednog minuta'],
        mm: ['minut', 'minuta', 'minuta'],
        h: ['jedan sat', 'jednog sata'],
        hh: ['sat', 'sata', 'sati'],
        dd: ['dan', 'dana', 'dana'],
        MM: ['mjesec', 'mjeseca', 'mjeseci'],
        yy: ['godina', 'godine', 'godina'],
    },
    correctGrammaticalCase: correctGrammaticalCase,
    translate: function (number, withoutSuffix, key) {
        var wordKey = translator.words[key];
        if (key.length === 1) {
            return withoutSuffix ? wordKey[0] : wordKey[1];
        } else {
            return (
                number +
                ' ' +
                translator.correctGrammaticalCase(number, wordKey)
            );
        }
    },
};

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
 * @returns {string}
 * @requires 0 <= day && day <= 6
 * @ensures feminine: (day === 0 || day === 3 || day === 6) === result.includes('prošle]')
 * @ensures masculine: (day === 1 || day === 2 || day === 4 || day === 5) === result.includes('prošlog]')
 * @ensures sunday: (day === 0) === result.includes('nedjelje')
 * @ensures wednesday: (day === 3) === result.includes('srijede')
 * @ensures saturday: (day === 6) === result.includes('subote')
 * @ensures time: result.endsWith('LT')
 */
function lastWeekFormat(day) {
    const lastWeekDays = [
        '[prošle] [nedjelje] [u] LT',
        '[prošlog] [ponedjeljka] [u] LT',
        '[prošlog] [utorka] [u] LT',
        '[prošle] [srijede] [u] LT',
        '[prošlog] [četvrtka] [u] LT',
        '[prošlog] [petka] [u] LT',
        '[prošle] [subote] [u] LT',
    ];
    return lastWeekDays[day];
}

/**
 * @param {int} number
 * @param {readonly string[]} wordKey
 * @returns {string}
 * @requires 0 <= number && wordKey.length === 3
 * @requires number <= 20
 * @ensures one: implies(number % 10 === 1 && number % 100 !== 11, result === wordKey[0])
 * @ensures few: implies(number % 10 >= 2 && number % 10 <= 4 && !(number % 100 >= 12 && number % 100 <= 14), result === wordKey[1])
 * @ensures many: implies(!(number % 10 === 1 && number % 100 !== 11) && !(number % 10 >= 2 && number % 10 <= 4 && !(number % 100 >= 12 && number % 100 <= 14)), result === wordKey[2])
 */
function correctGrammaticalCase(number, wordKey) {
    return number === 1
        ? wordKey[0]
        : number >= 2 && number <= 4
          ? wordKey[1]
          : wordKey[2];
}

export default moment.defineLocale('me', {
    months: 'januar_februar_mart_april_maj_jun_jul_avgust_septembar_oktobar_novembar_decembar'.split(
        '_'
    ),
    monthsShort:
        'jan._feb._mar._apr._maj_jun_jul_avg._sep._okt._nov._dec.'.split('_'),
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
        LL: 'D. MMMM YYYY',
        LLL: 'D. MMMM YYYY H:mm',
        LLLL: 'dddd, D. MMMM YYYY H:mm',
    },
    calendar: {
        sameDay: '[danas u] LT',
        nextDay: '[sjutra u] LT',

        nextWeek: function () {
            return nextWeekFormat(this.day());
        },
        lastDay: '[juče u] LT',
        lastWeek: function () {
            return lastWeekFormat(this.day());
        },
        sameElse: 'L',
    },
    relativeTime: {
        future: 'za %s',
        past: 'prije %s',
        s: 'nekoliko sekundi',
        ss: translator.translate,
        m: translator.translate,
        mm: translator.translate,
        h: translator.translate,
        hh: translator.translate,
        d: 'dan',
        dd: translator.translate,
        M: 'mjesec',
        MM: translator.translate,
        y: 'godinu',
        yy: translator.translate,
    },
    dayOfMonthOrdinalParse: /\d{1,2}\./,
    ordinal: '%d.',
    week: {
        dow: 1, // Monday is the first day of the week.
        doy: 7, // The week that contains Jan 7th is the first week of the year.
    },
});
