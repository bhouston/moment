//! moment.js locale configuration
//! locale : Estonian [et]
//! author : Henry Kehlmann : https://github.com/madhenry
//! improvements : Illimar Tambek : https://github.com/ragulka

import moment from '../moment';

const relativeForms = {
        s: 'paar sekundit',
        ss: '%dsekundit',
        m: 'üks minut',
        mm: '%d minutit',
        h: 'üks tund',
        hh: '%d tundi',
        d: 'üks päev',
        M: 'üks kuu',
        MM: '%d kuud',
        y: 'üks aasta',
        yy: '%d aastat',
    },
    caseForms = {
        s: 'mõne sekundi',
        ss: '%dsekundi',
        m: 'ühe minuti',
        mm: '%d minuti',
        h: 'ühe tunni',
        hh: '%d tunni',
        d: 'ühe päeva',
        M: 'kuu aja',
        MM: '%d kuu',
        y: 'ühe aasta',
        yy: '%d aasta',
    },
    pastForms = {
        s: 'mõni sekund',
        ss: '%dsekundit',
        m: 'üks minut',
        mm: '%d minutit',
        h: 'tund aega',
        hh: '%d tundi',
        d: 'üks päev',
        M: 'kuu aega',
        MM: '%d kuud',
        y: 'aasta',
        yy: '%d aastat',
    };

function processRelativeTime(number, withoutSuffix, key, isFuture) {
    var format = withoutSuffix
        ? relativeForms[key]
        : isFuture
          ? caseForms[key]
          : pastForms[key];

    return format.replace('%d', String(number));
}

export default moment.defineLocale('et', {
    months: 'jaanuar_veebruar_märts_aprill_mai_juuni_juuli_august_september_oktoober_november_detsember'.split(
        '_'
    ),
    monthsShort:
        'jaan_veebr_märts_apr_mai_juuni_juuli_aug_sept_okt_nov_dets'.split('_'),
    weekdays:
        'pühapäev_esmaspäev_teisipäev_kolmapäev_neljapäev_reede_laupäev'.split(
            '_'
        ),
    weekdaysShort: 'P_E_T_K_N_R_L'.split('_'),
    weekdaysMin: 'P_E_T_K_N_R_L'.split('_'),
    longDateFormat: {
        LT: 'H:mm',
        LTS: 'H:mm:ss',
        L: 'DD.MM.YYYY',
        LL: 'D. MMMM YYYY',
        LLL: 'D. MMMM YYYY H:mm',
        LLLL: 'dddd, D. MMMM YYYY H:mm',
    },
    calendar: {
        sameDay: '[Täna,] LT',
        nextDay: '[Homme,] LT',
        nextWeek: '[Järgmine] dddd LT',
        lastDay: '[Eile,] LT',
        lastWeek: '[Eelmine] dddd LT',
        sameElse: 'L',
    },
    relativeTime: {
        future: '%s pärast',
        past: '%s tagasi',
        s: processRelativeTime,
        ss: processRelativeTime,
        m: processRelativeTime,
        mm: processRelativeTime,
        h: processRelativeTime,
        hh: processRelativeTime,
        d: processRelativeTime,
        dd: '%d päeva',
        M: processRelativeTime,
        MM: processRelativeTime,
        y: processRelativeTime,
        yy: processRelativeTime,
    },
    dayOfMonthOrdinalParse: /\d{1,2}\./,
    ordinal: '%d.',
    week: {
        dow: 1, // Monday is the first day of the week.
        doy: 4, // The week that contains Jan 4th is the first week of the year.
    },
});
