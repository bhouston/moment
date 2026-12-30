//! moment.js locale configuration
//! locale : Northern Kurdish [ku-kmr]
//! authors : Mazlum Özdogan : https://github.com/mergehez

// All rules except for month names are according to
// the spelling rules which are defined in the book 'Rêbera Rastnivîsînê' from Komxebata Kurmancîyê.
// Komxebata Kurmancîyê is a work group that studied different uses in Kurdish language (Kurmanji/Northern Kurdish),
// chose one of alternatives as standard and publish them via their book.
// There are 18 Kurdish linguists in the group.
// The group was formed by Mesopotamia Foundation

import moment from '../moment';

/** @type {Record<string, string>} */
const relativeForms = {
        s: 'çend sanîye',
        ss: '%d sanîye',
        m: 'deqîqeyek',
        mm: '%d deqîqe',
        h: 'saetek',
        hh: '%d saet',
        d: 'rojek',
        dd: '%d roj',
        w: 'hefteyek',
        ww: '%d hefte',
        M: 'mehek',
        MM: '%d meh',
        y: 'salek',
        yy: '%d sal',
    },
    /** @type {Record<string, string>} */
    caseForms = {
        s: 'çend sanîyeyan',
        ss: '%d sanîyeyan',
        m: 'deqîqeyekê',
        mm: '%d deqîqeyan',
        h: 'saetekê',
        hh: '%d saetan',
        d: 'rojekê',
        dd: '%d rojan',
        w: 'hefteyekê',
        ww: '%d hefteyan',
        M: 'mehekê',
        MM: '%d mehan',
        y: 'salekê',
        yy: '%d salan',
    };

/**
 * @param {int} num
 * @param {boolean} withoutSuffix
 * @param {string} key
 * @param {boolean} isFuture
 * @returns {string}
 * @requires 0 <= num
 * @requires key === 's' || key === 'ss' || key === 'm' || key === 'mm' || key === 'h' || key === 'hh' || key === 'd' || key === 'dd' || key === 'w' || key === 'ww' || key === 'M' || key === 'MM' || key === 'y' || key === 'yy'
 * @ensures d: implies(key === 'd', result === (withoutSuffix ? 'rojek' : 'rojekê'))
 * @ensures ss: implies(key === 'ss' && withoutSuffix, result === String(num) + ' sanîye')
 * @ensures mm: implies(key === 'mm' && withoutSuffix, result === String(num) + ' deqîqe')
 * @ensures hh: implies(key === 'hh' && withoutSuffix, result === String(num) + ' saet')
 * @ensures hhCase: implies(key === 'hh' && !withoutSuffix, result === String(num) + ' saetan')
 * @ensures dd: implies(key === 'dd' && withoutSuffix, result === String(num) + ' roj')
 * @ensures ddCase: implies(key === 'dd' && !withoutSuffix, result === String(num) + ' rojan')
 * @ensures ww: implies(key === 'ww' && withoutSuffix, result === String(num) + ' hefte')
 * @ensures MM: implies(key === 'MM' && withoutSuffix, result === String(num) + ' meh')
 * @ensures MMCase: implies(key === 'MM' && !withoutSuffix, result === String(num) + ' mehan')
 * @ensures yy: implies(key === 'yy' && withoutSuffix, result === String(num) + ' sal')
 * @ensures yyCase: implies(key === 'yy' && !withoutSuffix, result === String(num) + ' salan')
 */
function processRelativeTime(num, withoutSuffix, key, isFuture) {
    var format = withoutSuffix ? relativeForms[key] : caseForms[key];

    return format.replace('%d', String(num));
}
// function obliqueNumSuffix(num) {
//     if(num.includes(':'))
//         num = parseInt(num.split(':')[0]);
//     else
//         num = parseInt(num);
//     return num == 0 || num % 10 == 1 ? 'ê'
//                         : (num > 10 && num % 10 == 0 ? 'î' : 'an');
// }
/**
 * @param {int} num
 * @returns {string}
 * @requires 0 <= num
 * @ensures fifty: implies(String(num).endsWith('50'), result === 'yê')
 * @ensures teens: implies(String(num).endsWith('12') || String(num).endsWith('13'), result === 'ê')
 * @ensures known: result === 'yê' || result === 'ê'
 */
function ezafeNumSuffix(num) {
    var text = '' + num,
        l = text.substring(text.length - 1),
        ll = text.length > 1 ? text.substring(text.length - 2) : '';
    if (
        !(ll === '12' || ll === '13') &&
        (l === '2' || l === '3' || ll === '50' || l === '70' || l === '80')
    )
        return 'yê';
    return 'ê';
}

/**
 * @param {int} hours
 * @param {int} minutes
 * @param {boolean} isLower
 * @returns {string}
 * @requires 0 <= hours && hours <= 23 && 0 <= minutes && minutes <= 59
 * @ensures beforeNoon: implies(hours < 12, result === (isLower ? 'bn' : 'BN'))
 * @ensures fromNoon: implies(hours >= 12, result === (isLower ? 'pn' : 'PN'))
 */
function meridiem(hours, minutes, isLower) {
    if (hours < 12) {
        return isLower ? 'bn' : 'BN';
    } else {
        return isLower ? 'pn' : 'PN';
    }
}

/**
 * @param {int} num
 * @param {string} period
 * @returns {string}
 * @requires 0 <= num
 * @ensures week: implies(period === 'w' || period === 'W' || period === 'M', result === String(num) + '.')
 * @ensures day: implies(period === 'D' || period === 'DDD', result === String(num) + 'yê' || result === String(num) + 'ê')
 */
function ordinal(num, period) {
    var p = period.toLowerCase();
    if (p.includes('w') || p.includes('m')) return num + '.';

    return num + ezafeNumSuffix(num);
}

export default moment.defineLocale('ku-kmr', {
    // According to the spelling rules defined by the work group of Weqfa Mezopotamyayê (Mesopotamia Foundation)
    // this should be: 'Kanûna Paşîn_Sibat_Adar_Nîsan_Gulan_Hezîran_Tîrmeh_Tebax_Îlon_Çirîya Pêşîn_Çirîya Paşîn_Kanûna Pêşîn'
    // But the names below are more well known and handy
    months: 'Rêbendan_Sibat_Adar_Nîsan_Gulan_Hezîran_Tîrmeh_Tebax_Îlon_Cotmeh_Mijdar_Berfanbar'.split(
        '_'
    ),
    monthsShort: 'Rêb_Sib_Ada_Nîs_Gul_Hez_Tîr_Teb_Îlo_Cot_Mij_Ber'.split('_'),
    monthsParseExact: true,
    weekdays: 'Yekşem_Duşem_Sêşem_Çarşem_Pêncşem_În_Şemî'.split('_'),
    weekdaysShort: 'Yek_Du_Sê_Çar_Pên_În_Şem'.split('_'),
    weekdaysMin: 'Ye_Du_Sê_Ça_Pê_În_Şe'.split('_'),
    meridiem: meridiem,
    meridiemParse: /bn|BN|pn|PN/,
    longDateFormat: {
        LT: 'HH:mm',
        LTS: 'HH:mm:ss',
        L: 'DD.MM.YYYY',
        LL: 'Do MMMM[a] YYYY[an]',
        LLL: 'Do MMMM[a] YYYY[an] HH:mm',
        LLLL: 'dddd, Do MMMM[a] YYYY[an] HH:mm',
        ll: 'Do MMM[.] YYYY[an]',
        lll: 'Do MMM[.] YYYY[an] HH:mm',
        llll: 'ddd[.], Do MMM[.] YYYY[an] HH:mm',
    },
    calendar: {
        sameDay: '[Îro di saet] LT [de]',
        nextDay: '[Sibê di saet] LT [de]',
        nextWeek: 'dddd [di saet] LT [de]',
        lastDay: '[Duh di saet] LT [de]',
        lastWeek: 'dddd[a borî di saet] LT [de]',
        sameElse: 'L',
    },
    relativeTime: {
        future: 'di %s de',
        past: 'berî %s',
        s: processRelativeTime,
        ss: processRelativeTime,
        m: processRelativeTime,
        mm: processRelativeTime,
        h: processRelativeTime,
        hh: processRelativeTime,
        d: processRelativeTime,
        dd: processRelativeTime,
        w: processRelativeTime,
        ww: processRelativeTime,
        M: processRelativeTime,
        MM: processRelativeTime,
        y: processRelativeTime,
        yy: processRelativeTime,
    },
    dayOfMonthOrdinalParse: /\d{1,2}(?:yê|ê|\.)/,
    ordinal: ordinal,
    week: {
        dow: 1, // Monday is the first day of the week.
        doy: 4, // The week that contains Jan 4th is the first week of the year.
    },
});
