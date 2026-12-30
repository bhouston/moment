//! moment.js locale configuration
//! locale : Breton [br]
//! author : Jean-Baptiste Le Duigou : https://github.com/jbleduigou

import moment from '../moment';

/** @type {Record<string, string>} */
const units = {
        mm: 'munutenn',
        MM: 'miz',
        dd: 'devezh',
    },
    /** @type {Record<string, string>} */
    mutationTable = {
        m: 'v',
        b: 'v',
        d: 'z',
    };

/**
 * @param {int} number
 * @param {boolean} withoutSuffix
 * @param {string} key
 * @returns {string}
 * @requires 0 <= number
 * @requires key === 'mm' || key === 'MM' || key === 'dd'
 * @ensures twoDays: implies(number === 2 && key === 'dd', result === '2 zevezh')
 * @ensures twoMonths: implies(number === 2 && key === 'MM', result === '2 viz')
 * @ensures days: implies(number !== 2 && key === 'dd', result === String(number) + ' devezh')
 * @ensures months: implies(number !== 2 && key === 'MM', result === String(number) + ' miz')
 */
function relativeTimeWithMutation(number, withoutSuffix, key) {
    return number + ' ' + mutation(units[key], number);
}
/**
 * @param {int} number
 * @returns {string}
 * @requires 0 <= number
 * @ensures hard: result.endsWith(' bloaz') === (number % 10 === 1 || number % 10 === 3 || number % 10 === 4 || number % 10 === 5 || number % 10 === 9)
 * @ensures count: result === String(number) + ' bloaz' || result === String(number) + ' vloaz'
 */
function specialMutationForYears(number) {
    switch (lastNumber(number)) {
        case 1:
        case 3:
        case 4:
        case 5:
        case 9:
            return number + ' bloaz';
        default:
            return number + ' vloaz';
    }
}
/**
 * @param {int} number
 * @returns {int}
 * @requires 0 <= number
 * @ensures lastDigit: result === number % 10
 * @decreases number
 */
function lastNumber(number) {
    if (number > 9) {
        return lastNumber(number % 10);
    }
    return number;
}
/**
 * @param {string} text
 * @param {int} number
 * @returns {string}
 * @ensures unchanged: implies(number !== 2, result === text)
 * @ensures twoD: implies(number === 2 && text.startsWith('d'), result === 'z' + text.substring(1))
 * @ensures twoM: implies(number === 2 && (text.startsWith('m') || text.startsWith('b')), result === 'v' + text.substring(1))
 */
function mutation(text, number) {
    if (number === 2) {
        return softMutation(text);
    }
    return text;
}
/**
 * @param {string} text
 * @returns {string}
 * @ensures toV: implies(text.startsWith('m') || text.startsWith('b'), result === 'v' + text.substring(1))
 * @ensures toZ: implies(text.startsWith('d'), result === 'z' + text.substring(1))
 * @ensures other: implies(!text.startsWith('m') && !text.startsWith('b') && !text.startsWith('d'), result === text)
 */
function softMutation(text) {
    if (mutationTable[text.charAt(0)] === undefined) {
        return text;
    }
    return mutationTable[text.charAt(0)] + text.substring(1);
}

var monthsParse = [
        /^gen/i,
        /^c[ʼ\']hwe/i,
        /^meu/i,
        /^ebr/i,
        /^mae/i,
        /^(mez|eve)/i,
        /^gou/i,
        /^eos/i,
        /^gwe/i,
        /^her/i,
        /^du/i,
        /^ker/i,
    ],
    monthsRegex =
        /^(genver|c[ʼ\']hwevrer|meurzh|ebrel|mae|mezheven|gouere|eost|gwengolo|here|du|kerzu|gen|c[ʼ\']hwe|meu|ebr|mae|eve|gou|eos|gwe|her|du|ker)/i,
    monthsStrictRegex =
        /^(genver|c[ʼ\']hwevrer|meurzh|ebrel|mae|mezheven|gouere|eost|gwengolo|here|du|kerzu)/i,
    monthsShortStrictRegex =
        /^(gen|c[ʼ\']hwe|meu|ebr|mae|eve|gou|eos|gwe|her|du|ker)/i,
    fullWeekdaysParse = [
        /^sul/i,
        /^lun/i,
        /^meurzh/i,
        /^merc[ʼ\']her/i,
        /^yaou/i,
        /^gwener/i,
        /^sadorn/i,
    ],
    shortWeekdaysParse = [
        /^Sul/i,
        /^Lun/i,
        /^Meu/i,
        /^Mer/i,
        /^Yao/i,
        /^Gwe/i,
        /^Sad/i,
    ],
    minWeekdaysParse = [
        /^Su/i,
        /^Lu/i,
        /^Me([^r]|$)/i,
        /^Mer/i,
        /^Ya/i,
        /^Gw/i,
        /^Sa/i,
    ];

/**
 * @param {int} hour
 * @param {int} minute
 * @param {boolean} isLower
 * @returns {string}
 * @requires 0 <= hour && hour <= 23 && 0 <= minute && minute <= 59
 * @ensures beforeNoon: implies(hour < 12, result === 'a.m.')
 * @ensures fromNoon: implies(hour >= 12, result === 'g.m.')
 */
function meridiem(hour, minute, isLower) {
    return hour < 12 ? 'a.m.' : 'g.m.';
}

/**
 * @param {string} token
 * @returns {boolean}
 * @ensures implies(token === 'a.m.', !result)
 * @ensures implies(token === 'g.m.', result)
 */
function isPM(token) {
    return token === 'g.m.';
}

/**
 * @param {int} number
 * @returns {string}
 * @requires 0 <= number
 * @ensures breton: result === String(number) + (number === 1 ? 'añ' : 'vet')
 */
function ordinal(number) {
    var output = number === 1 ? 'añ' : 'vet';
    return number + output;
}

export default moment.defineLocale('br', {
    months: 'Genver_Cʼhwevrer_Meurzh_Ebrel_Mae_Mezheven_Gouere_Eost_Gwengolo_Here_Du_Kerzu'.split(
        '_'
    ),
    monthsShort: 'Gen_Cʼhwe_Meu_Ebr_Mae_Eve_Gou_Eos_Gwe_Her_Du_Ker'.split('_'),
    weekdays: 'Sul_Lun_Meurzh_Mercʼher_Yaou_Gwener_Sadorn'.split('_'),
    weekdaysShort: 'Sul_Lun_Meu_Mer_Yao_Gwe_Sad'.split('_'),
    weekdaysMin: 'Su_Lu_Me_Mer_Ya_Gw_Sa'.split('_'),
    weekdaysParse: minWeekdaysParse,
    fullWeekdaysParse: fullWeekdaysParse,
    shortWeekdaysParse: shortWeekdaysParse,
    minWeekdaysParse: minWeekdaysParse,

    monthsRegex: monthsRegex,
    monthsShortRegex: monthsRegex,
    monthsStrictRegex: monthsStrictRegex,
    monthsShortStrictRegex: monthsShortStrictRegex,
    monthsParse: monthsParse,
    longMonthsParse: monthsParse,
    shortMonthsParse: monthsParse,

    longDateFormat: {
        LT: 'HH:mm',
        LTS: 'HH:mm:ss',
        L: 'DD/MM/YYYY',
        LL: 'D [a viz] MMMM YYYY',
        LLL: 'D [a viz] MMMM YYYY HH:mm',
        LLLL: 'dddd, D [a viz] MMMM YYYY HH:mm',
    },
    calendar: {
        sameDay: '[Hiziv da] LT',
        nextDay: '[Warcʼhoazh da] LT',
        nextWeek: 'dddd [da] LT',
        lastDay: '[Decʼh da] LT',
        lastWeek: 'dddd [paset da] LT',
        sameElse: 'L',
    },
    relativeTime: {
        future: 'a-benn %s',
        past: '%s ʼzo',
        s: 'un nebeud segondennoù',
        ss: '%d eilenn',
        m: 'ur vunutenn',
        mm: relativeTimeWithMutation,
        h: 'un eur',
        hh: '%d eur',
        d: 'un devezh',
        dd: relativeTimeWithMutation,
        M: 'ur miz',
        MM: relativeTimeWithMutation,
        y: 'ur bloaz',
        yy: specialMutationForYears,
    },
    dayOfMonthOrdinalParse: /\d{1,2}(añ|vet)/,
    ordinal: ordinal,
    week: {
        dow: 1, // Monday is the first day of the week.
        doy: 4, // The week that contains Jan 4th is the first week of the year.
    },
    meridiemParse: /a.m.|g.m./, // goude merenn | a-raok merenn
    isPM: isPM,
    meridiem: meridiem,
});
