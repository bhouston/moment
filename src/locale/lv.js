//! moment.js locale configuration
//! locale : Latvian [lv]
//! author : Kristaps Karlsons : https://github.com/skakri
//! author : Jānis Elmeris : https://github.com/JanisE

import moment from '../moment';

/** @type {Record<string, string>} */
const units = {
    ss: 'sekundes_sekundēm_sekunde_sekundes',
    m: 'minūtes_minūtēm_minūte_minūtes',
    mm: 'minūtes_minūtēm_minūte_minūtes',
    h: 'stundas_stundām_stunda_stundas',
    hh: 'stundas_stundām_stunda_stundas',
    d: 'dienas_dienām_diena_dienas',
    dd: 'dienas_dienām_diena_dienas',
    M: 'mēneša_mēnešiem_mēnesis_mēneši',
    MM: 'mēneša_mēnešiem_mēnesis_mēneši',
    y: 'gada_gadiem_gads_gadi',
    yy: 'gada_gadiem_gads_gadi',
};
/**
 * @param withoutSuffix boolean true = a length of time; false = before/after a period of time.
 */
/**
 * @param {readonly string[]} forms
 * @param {int} number
 * @param {boolean} withoutSuffix
 * @returns {string}
 * @requires 0 <= number && forms.length === 4
 * @ensures singular: implies(number % 10 === 1 && number % 100 !== 11, result === forms[withoutSuffix ? 2 : 0])
 * @ensures plural: implies(!(number % 10 === 1 && number % 100 !== 11), result === forms[withoutSuffix ? 3 : 1])
 */
function format(forms, number, withoutSuffix) {
    if (withoutSuffix) {
        // E.g. "21 minūte", "3 minūtes".
        return number % 10 === 1 && number % 100 !== 11 ? forms[2] : forms[3];
    } else {
        // E.g. "21 minūtes" as in "pēc 21 minūtes".
        // E.g. "3 minūtēm" as in "pēc 3 minūtēm".
        return number % 10 === 1 && number % 100 !== 11 ? forms[0] : forms[1];
    }
}
/**
 * @param {int} number
 * @param {boolean} withoutSuffix
 * @param {string} key
 * @returns {string}
 * @requires 0 <= number
 * @requires key === 'ss' || key === 'mm' || key === 'hh' || key === 'dd' || key === 'MM' || key === 'yy'
 * @ensures day: implies(key === 'dd' && withoutSuffix && number % 10 === 1 && number % 100 !== 11, result === String(number) + ' diena')
 * @ensures days: implies(key === 'dd' && withoutSuffix && !(number % 10 === 1 && number % 100 !== 11), result === String(number) + ' dienas')
 * @ensures inDays: implies(key === 'dd' && !withoutSuffix && !(number % 10 === 1 && number % 100 !== 11), result === String(number) + ' dienām')
 */
function relativeTimeWithPlural(number, withoutSuffix, key) {
    const forms = units[key].split('_');
    return String(number) + ' ' + format(forms, number, withoutSuffix);
}
/**
 * @param {int} number
 * @param {boolean} withoutSuffix
 * @param {string} key
 * @returns {string}
 * @requires 0 <= number
 * @requires number === 1 && (key === 'm' || key === 'h' || key === 'd' || key === 'M' || key === 'y')
 * @ensures nominative: implies(key === 'm' && withoutSuffix, result === 'minūte')
 * @ensures genitive: implies(key === 'm' && !withoutSuffix, result === 'minūtes')
 */
function relativeTimeWithSingular(number, withoutSuffix, key) {
    const forms = units[key].split('_');
    return format(forms, number, withoutSuffix);
}
/**
 * @param {int} number
 * @param {boolean} withoutSuffix
 * @returns {string}
 * @ensures dative: result === (withoutSuffix ? 'dažas sekundes' : 'dažām sekundēm')
 */
function relativeSeconds(number, withoutSuffix) {
    return withoutSuffix ? 'dažas sekundes' : 'dažām sekundēm';
}

export default moment.defineLocale('lv', {
    months: 'janvāris_februāris_marts_aprīlis_maijs_jūnijs_jūlijs_augusts_septembris_oktobris_novembris_decembris'.split(
        '_'
    ),
    monthsShort: 'jan_feb_mar_apr_mai_jūn_jūl_aug_sep_okt_nov_dec'.split('_'),
    weekdays:
        'svētdiena_pirmdiena_otrdiena_trešdiena_ceturtdiena_piektdiena_sestdiena'.split(
            '_'
        ),
    weekdaysShort: 'Sv_P_O_T_C_Pk_S'.split('_'),
    weekdaysMin: 'Sv_P_O_T_C_Pk_S'.split('_'),
    weekdaysParseExact: true,
    longDateFormat: {
        LT: 'HH:mm',
        LTS: 'HH:mm:ss',
        L: 'DD.MM.YYYY.',
        LL: 'YYYY. [gada] D. MMMM',
        LLL: 'YYYY. [gada] D. MMMM, HH:mm',
        LLLL: 'YYYY. [gada] D. MMMM, dddd, HH:mm',
    },
    calendar: {
        sameDay: '[Šodien pulksten] LT',
        nextDay: '[Rīt pulksten] LT',
        nextWeek: 'dddd [pulksten] LT',
        lastDay: '[Vakar pulksten] LT',
        lastWeek: '[Pagājušā] dddd [pulksten] LT',
        sameElse: 'L',
    },
    relativeTime: {
        future: 'pēc %s',
        past: 'pirms %s',
        s: relativeSeconds,
        ss: relativeTimeWithPlural,
        m: relativeTimeWithSingular,
        mm: relativeTimeWithPlural,
        h: relativeTimeWithSingular,
        hh: relativeTimeWithPlural,
        d: relativeTimeWithSingular,
        dd: relativeTimeWithPlural,
        M: relativeTimeWithSingular,
        MM: relativeTimeWithPlural,
        y: relativeTimeWithSingular,
        yy: relativeTimeWithPlural,
    },
    dayOfMonthOrdinalParse: /\d{1,2}\./,
    ordinal: '%d.',
    week: {
        dow: 1, // Monday is the first day of the week.
        doy: 4, // The week that contains Jan 4th is the first week of the year.
    },
});
