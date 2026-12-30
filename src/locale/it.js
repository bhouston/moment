//! moment.js locale configuration
//! locale : Italian [it]
//! author : Lorenzo : https://github.com/aliem
//! author: Mattia Larentis: https://github.com/nostalgiaz
//! author: Marco : https://github.com/Manfre98

import moment from '../moment';

/**
 * @param {int} hours
 * @returns {string}
 * @requires 0 <= hours && hours <= 23
 * @ensures midnight: (result === ' ') === (hours === 0)
 * @ensures one: (result === "ll'") === (hours === 1)
 * @ensures other: implies(hours >= 2, result === 'lle ')
 */
function articleEnding(hours) {
    return hours > 1 ? 'lle ' : hours === 0 ? ' ' : "ll'";
}

export default moment.defineLocale('it', {
    months: 'gennaio_febbraio_marzo_aprile_maggio_giugno_luglio_agosto_settembre_ottobre_novembre_dicembre'.split(
        '_'
    ),
    monthsShort: 'gen_feb_mar_apr_mag_giu_lug_ago_set_ott_nov_dic'.split('_'),
    weekdays: 'domenica_lunedì_martedì_mercoledì_giovedì_venerdì_sabato'.split(
        '_'
    ),
    weekdaysShort: 'dom_lun_mar_mer_gio_ven_sab'.split('_'),
    weekdaysMin: 'do_lu_ma_me_gi_ve_sa'.split('_'),
    longDateFormat: {
        LT: 'HH:mm',
        LTS: 'HH:mm:ss',
        L: 'DD/MM/YYYY',
        LL: 'D MMMM YYYY',
        LLL: 'D MMMM YYYY HH:mm',
        LLLL: 'dddd D MMMM YYYY HH:mm',
    },
    calendar: {
        sameDay: function () {
            return '[Oggi a' + articleEnding(this.hours()) + ']LT';
        },
        nextDay: function () {
            return '[Domani a' + articleEnding(this.hours()) + ']LT';
        },
        nextWeek: function () {
            return 'dddd [a' + articleEnding(this.hours()) + ']LT';
        },
        lastDay: function () {
            return '[Ieri a' + articleEnding(this.hours()) + ']LT';
        },
        lastWeek: function () {
            switch (this.day()) {
                case 0:
                    return (
                        '[La scorsa] dddd [a' +
                        articleEnding(this.hours()) +
                        ']LT'
                    );
                default:
                    return (
                        '[Lo scorso] dddd [a' +
                        articleEnding(this.hours()) +
                        ']LT'
                    );
            }
        },
        sameElse: 'L',
    },
    relativeTime: {
        future: 'tra %s',
        past: '%s fa',
        s: 'alcuni secondi',
        ss: '%d secondi',
        m: 'un minuto',
        mm: '%d minuti',
        h: "un'ora",
        hh: '%d ore',
        d: 'un giorno',
        dd: '%d giorni',
        w: 'una settimana',
        ww: '%d settimane',
        M: 'un mese',
        MM: '%d mesi',
        y: 'un anno',
        yy: '%d anni',
    },
    dayOfMonthOrdinalParse: /\d{1,2}º/,
    ordinal: '%dº',
    week: {
        dow: 1, // Monday is the first day of the week.
        doy: 4, // The week that contains Jan 4th is the first week of the year.
    },
});
