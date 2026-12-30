//! moment.js locale configuration
//! locale : Galician [gl]
//! author : Juan G. Hurtado : https://github.com/juanghurtado

import moment from '../moment';

/**
 * @param {int} hours
 * @returns {string}
 * @requires 0 <= hours && hours <= 23
 * @ensures one: implies(hours === 1, result.includes(' ' + 'á]') || result.includes('[á'))
 * @ensures other: implies(hours !== 1, result.includes('ás]'))
 */
function sameDayFormat(hours) {
    return '[hoxe ' + (hours !== 1 ? 'ás' : 'á') + '] LT';
}

/**
 * @param {int} hours
 * @returns {string}
 * @requires 0 <= hours && hours <= 23
 * @ensures one: implies(hours === 1, result.includes(' ' + 'á]') || result.includes('[á'))
 * @ensures other: implies(hours !== 1, result.includes('ás]'))
 */
function nextDayFormat(hours) {
    return '[mañá ' + (hours !== 1 ? 'ás' : 'á') + '] LT';
}

/**
 * @param {int} hours
 * @returns {string}
 * @requires 0 <= hours && hours <= 23
 * @ensures one: implies(hours === 1, result.includes(' ' + 'a]') || result.includes('[a]'))
 * @ensures other: implies(hours !== 1, result.includes('ás]'))
 */
function nextWeekFormat(hours) {
    return 'dddd [' + (hours !== 1 ? 'ás' : 'a') + '] LT';
}

/**
 * @param {int} hours
 * @returns {string}
 * @requires 0 <= hours && hours <= 23
 * @ensures one: implies(hours === 1, result.includes(' ' + 'a]') || result.includes('[a]'))
 * @ensures other: implies(hours !== 1, result.includes('á]'))
 */
function lastDayFormat(hours) {
    return '[onte ' + (hours !== 1 ? 'á' : 'a') + '] LT';
}

/**
 * @param {int} hours
 * @returns {string}
 * @requires 0 <= hours && hours <= 23
 * @ensures one: implies(hours === 1, result.includes(' ' + 'a]') || result.includes('[a]'))
 * @ensures other: implies(hours !== 1, result.includes('ás]'))
 */
function lastWeekFormat(hours) {
    return '[o] dddd [pasado ' + (hours !== 1 ? 'ás' : 'a') + '] LT';
}

/**
 * @param {string} str
 * @returns {string}
 * @ensures contraction: implies(str.startsWith('un'), result === 'n' + str)
 * @ensures other: implies(!str.startsWith('un'), result === 'en ' + str)
 */
function future(str) {
    if (str.indexOf('un') === 0) {
        return 'n' + str;
    }
    return 'en ' + str;
}

export default moment.defineLocale('gl', {
    months: 'xaneiro_febreiro_marzo_abril_maio_xuño_xullo_agosto_setembro_outubro_novembro_decembro'.split(
        '_'
    ),
    monthsShort:
        'xan._feb._mar._abr._mai._xuñ._xul._ago._set._out._nov._dec.'.split(
            '_'
        ),
    monthsParseExact: true,
    weekdays: 'domingo_luns_martes_mércores_xoves_venres_sábado'.split('_'),
    weekdaysShort: 'dom._lun._mar._mér._xov._ven._sáb.'.split('_'),
    weekdaysMin: 'do_lu_ma_mé_xo_ve_sá'.split('_'),
    weekdaysParseExact: true,
    longDateFormat: {
        LT: 'H:mm',
        LTS: 'H:mm:ss',
        L: 'DD/MM/YYYY',
        LL: 'D [de] MMMM [de] YYYY',
        LLL: 'D [de] MMMM [de] YYYY H:mm',
        LLLL: 'dddd, D [de] MMMM [de] YYYY H:mm',
    },
    calendar: {
        sameDay: function () {
            return sameDayFormat(this.hours());
        },
        nextDay: function () {
            return nextDayFormat(this.hours());
        },
        nextWeek: function () {
            return nextWeekFormat(this.hours());
        },
        lastDay: function () {
            return lastDayFormat(this.hours());
        },
        lastWeek: function () {
            return lastWeekFormat(this.hours());
        },
        sameElse: 'L',
    },
    relativeTime: {
        future: future,
        past: 'hai %s',
        s: 'uns segundos',
        ss: '%d segundos',
        m: 'un minuto',
        mm: '%d minutos',
        h: 'unha hora',
        hh: '%d horas',
        d: 'un día',
        dd: '%d días',
        M: 'un mes',
        MM: '%d meses',
        y: 'un ano',
        yy: '%d anos',
    },
    dayOfMonthOrdinalParse: /\d{1,2}º/,
    ordinal: '%dº',
    week: {
        dow: 1, // Monday is the first day of the week.
        doy: 4, // The week that contains Jan 4th is the first week of the year.
    },
});
