//! moment.js locale configuration
//! locale : Lithuanian [lt]
//! author : Mindaugas Mozūras : https://github.com/mmozuras

import moment from '../moment';

/** @type {Record<string, string>} */
const units = {
    ss: 'sekundė_sekundžių_sekundes',
    m: 'minutė_minutės_minutę',
    mm: 'minutės_minučių_minutes',
    h: 'valanda_valandos_valandą',
    hh: 'valandos_valandų_valandas',
    d: 'diena_dienos_dieną',
    dd: 'dienos_dienų_dienas',
    M: 'mėnuo_mėnesio_mėnesį',
    MM: 'mėnesiai_mėnesių_mėnesius',
    y: 'metai_metų_metus',
    yy: 'metai_metų_metus',
};
/**
 * @param {int} number
 * @param {boolean} withoutSuffix
 * @param {string} key
 * @param {boolean} isFuture
 * @returns {string}
 * @ensures cases: result === (withoutSuffix ? 'kelios sekundės' : isFuture ? 'kelių sekundžių' : 'kelias sekundes')
 */
function translateSeconds(number, withoutSuffix, key, isFuture) {
    if (withoutSuffix) {
        return 'kelios sekundės';
    } else {
        return isFuture ? 'kelių sekundžių' : 'kelias sekundes';
    }
}
/**
 * @param {int} number
 * @param {boolean} withoutSuffix
 * @param {string} key
 * @param {boolean} isFuture
 * @returns {string}
 * @requires key === 'ss' || key === 'm' || key === 'mm' || key === 'h' || key === 'hh' || key === 'd' || key === 'dd' || key === 'M' || key === 'MM' || key === 'y' || key === 'yy'
 * @ensures minute: implies(key === 'm', result === (withoutSuffix ? 'minutė' : isFuture ? 'minutės' : 'minutę'))
 */
function translateSingular(number, withoutSuffix, key, isFuture) {
    return withoutSuffix
        ? form(key, 0)
        : isFuture
          ? form(key, 1)
          : form(key, 2);
}
/**
 * @param {int} number
 * @returns {boolean}
 * @requires 0 <= number
 * @requires number <= 110
 * @ensures genitive: result === (number % 10 === 0 || (number % 100 > 10 && number % 100 < 20))
 */
function special(number) {
    return number % 10 === 0 || (number > 10 && number < 20);
}
/**
 * @param {string} key
 * @param {int} index
 * @returns {string}
 * @requires key === 'ss' || key === 'm' || key === 'mm' || key === 'h' || key === 'hh' || key === 'd' || key === 'dd' || key === 'M' || key === 'MM' || key === 'y' || key === 'yy'
 * @requires 0 <= index && index < 3
 * @ensures nominative: implies(key === 'dd' && index === 0, result === 'dienos')
 * @ensures genitive: implies(key === 'dd' && index === 1, result === 'dienų')
 * @ensures accusative: implies(key === 'dd' && index === 2, result === 'dienas')
 * @ensures minute: implies(key === 'm', result === (index === 0 ? 'minutė' : index === 1 ? 'minutės' : 'minutę'))
 */
function form(key, index) {
    const cases = units[key].split('_');
    return cases[index];
}
/**
 * @param {int} number
 * @param {boolean} withoutSuffix
 * @param {string} key
 * @param {boolean} isFuture
 * @returns {string}
 * @requires key === 'ss' || key === 'm' || key === 'mm' || key === 'h' || key === 'hh' || key === 'd' || key === 'dd' || key === 'M' || key === 'MM' || key === 'y' || key === 'yy'
 * @requires 0 <= number
 * @requires number <= 110 && (number % 10 !== 1 || number === 11)
 * @ensures days: implies(key === 'dd' && withoutSuffix, result === String(number) + (number % 10 === 0 || (number % 100 > 10 && number % 100 < 20) ? ' dienų' : number % 10 === 1 ? ' diena' : ' dienos'))
 */
function translate(number, withoutSuffix, key, isFuture) {
    var result = number + ' ';
    if (number === 1) {
        return (
            result + translateSingular(number, withoutSuffix, key[0], isFuture)
        );
    } else if (withoutSuffix) {
        return result + (special(number) ? form(key, 1) : form(key, 0));
    } else {
        if (isFuture) {
            return result + form(key, 1);
        } else {
            return result + (special(number) ? form(key, 1) : form(key, 2));
        }
    }
}
/**
 * @param {int} number
 * @returns {string}
 * @requires 0 <= number
 * @ensures suffix: result === String(number) + '-oji'
 */
function ordinal(number) {
    return number + '-oji';
}

export default moment.defineLocale('lt', {
    months: {
        format: 'sausio_vasario_kovo_balandžio_gegužės_birželio_liepos_rugpjūčio_rugsėjo_spalio_lapkričio_gruodžio'.split(
            '_'
        ),
        standalone:
            'sausis_vasaris_kovas_balandis_gegužė_birželis_liepa_rugpjūtis_rugsėjis_spalis_lapkritis_gruodis'.split(
                '_'
            ),
        isFormat: /D[oD]?(\[[^\[\]]*\]|\s)+MMMM?|MMMM?(\[[^\[\]]*\]|\s)+D[oD]?/,
    },
    monthsShort: 'sau_vas_kov_bal_geg_bir_lie_rgp_rgs_spa_lap_grd'.split('_'),
    weekdays: {
        format: 'sekmadienį_pirmadienį_antradienį_trečiadienį_ketvirtadienį_penktadienį_šeštadienį'.split(
            '_'
        ),
        standalone:
            'sekmadienis_pirmadienis_antradienis_trečiadienis_ketvirtadienis_penktadienis_šeštadienis'.split(
                '_'
            ),
        isFormat: /dddd HH:mm/,
    },
    weekdaysShort: 'Sek_Pir_Ant_Tre_Ket_Pen_Šeš'.split('_'),
    weekdaysMin: 'S_P_A_T_K_Pn_Š'.split('_'),
    weekdaysParseExact: true,
    longDateFormat: {
        LT: 'HH:mm',
        LTS: 'HH:mm:ss',
        L: 'YYYY-MM-DD',
        LL: 'YYYY [m.] MMMM D [d.]',
        LLL: 'YYYY [m.] MMMM D [d.], HH:mm [val.]',
        LLLL: 'YYYY [m.] MMMM D [d.], dddd, HH:mm [val.]',
        l: 'YYYY-MM-DD',
        ll: 'YYYY [m.] MMMM D [d.]',
        lll: 'YYYY [m.] MMMM D [d.], HH:mm [val.]',
        llll: 'YYYY [m.] MMMM D [d.], ddd, HH:mm [val.]',
    },
    calendar: {
        sameDay: '[Šiandien] LT',
        nextDay: '[Rytoj] LT',
        nextWeek: 'dddd LT',
        lastDay: '[Vakar] LT',
        lastWeek: '[Praėjusį] dddd LT',
        sameElse: 'L',
    },
    relativeTime: {
        future: 'po %s',
        past: 'prieš %s',
        s: translateSeconds,
        ss: translate,
        m: translateSingular,
        mm: translate,
        h: translateSingular,
        hh: translate,
        d: translateSingular,
        dd: translate,
        M: translateSingular,
        MM: translate,
        y: translateSingular,
        yy: translate,
    },
    dayOfMonthOrdinalParse: /\d{1,2}-oji/,
    ordinal: ordinal,
    week: {
        dow: 1, // Monday is the first day of the week.
        doy: 4, // The week that contains Jan 4th is the first week of the year.
    },
});
