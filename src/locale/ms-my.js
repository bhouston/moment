//! moment.js locale configuration
//! locale : Malay [ms-my]
//! note : DEPRECATED, the correct one is [ms]
//! author : Weldan Jamili : https://github.com/weldan

import moment from '../moment';

/**
 * @param {int} hours
 * @param {int} minutes
 * @param {boolean} isLower
 * @returns {string}
 * @requires 0 <= hours && hours <= 23 && 0 <= minutes && minutes <= 59
 * @ensures known: result === 'pagi' || result === 'tengahari' || result === 'petang' || result === 'malam'
 * @ensures implies(result === 'pagi', hours < 12)
 * @ensures implies(result === 'tengahari', (hours >= 11 && hours < 23))
 * @ensures implies(result === 'petang', hours >= 12)
 * @ensures implies(result === 'malam', hours >= 12)
 */
function meridiem(hours, minutes, isLower) {
    if (hours < 11) {
        return 'pagi';
    } else if (hours < 15) {
        return 'tengahari';
    } else if (hours < 19) {
        return 'petang';
    } else {
        return 'malam';
    }
}

/**
 * @param {int} hour
 * @param {string} meridiem
 * @returns {int | undefined}
 * @requires 1 <= hour && hour <= 12
 * @requires meridiem === 'pagi' || meridiem === 'tengahari' || meridiem === 'petang' || meridiem === 'malam'
 * @ensures sameHour: result !== undefined && 0 <= result && result <= 23 && result % 12 === hour % 12
 * @ensures implies(meridiem === 'pagi' && ((hour % 12 >= 0 && hour % 12 <= 10)), result !== undefined && ((result >= 0 && result <= 10)))
 * @ensures implies(meridiem === 'tengahari' && ((hour % 12 >= 0 && hour % 12 <= 2) || hour % 12 === 11), result !== undefined && ((result >= 11 && result <= 14)))
 * @ensures implies(meridiem === 'petang' && ((hour % 12 >= 3 && hour % 12 <= 6)), result !== undefined && ((result >= 15 && result <= 18)))
 * @ensures implies(meridiem === 'malam' && ((hour % 12 >= 7 && hour % 12 <= 11)), result !== undefined && ((result >= 19 && result <= 23)))
 */
function meridiemHour(hour, meridiem) {
    if (hour === 12) {
        hour = 0;
    }
    if (meridiem === 'pagi') {
        return hour;
    } else if (meridiem === 'tengahari') {
        return hour >= 11 ? hour : hour + 12;
    } else if (meridiem === 'petang' || meridiem === 'malam') {
        return hour + 12;
    }
}

export default moment.defineLocale('ms-my', {
    months: 'Januari_Februari_Mac_April_Mei_Jun_Julai_Ogos_September_Oktober_November_Disember'.split(
        '_'
    ),
    monthsShort: 'Jan_Feb_Mac_Apr_Mei_Jun_Jul_Ogs_Sep_Okt_Nov_Dis'.split('_'),
    weekdays: 'Ahad_Isnin_Selasa_Rabu_Khamis_Jumaat_Sabtu'.split('_'),
    weekdaysShort: 'Ahd_Isn_Sel_Rab_Kha_Jum_Sab'.split('_'),
    weekdaysMin: 'Ah_Is_Sl_Rb_Km_Jm_Sb'.split('_'),
    longDateFormat: {
        LT: 'HH.mm',
        LTS: 'HH.mm.ss',
        L: 'DD/MM/YYYY',
        LL: 'D MMMM YYYY',
        LLL: 'D MMMM YYYY [pukul] HH.mm',
        LLLL: 'dddd, D MMMM YYYY [pukul] HH.mm',
    },
    meridiemParse: /pagi|tengahari|petang|malam/,
    meridiemHour: meridiemHour,
    meridiem: meridiem,
    calendar: {
        sameDay: '[Hari ini pukul] LT',
        nextDay: '[Esok pukul] LT',
        nextWeek: 'dddd [pukul] LT',
        lastDay: '[Kelmarin pukul] LT',
        lastWeek: 'dddd [lepas pukul] LT',
        sameElse: 'L',
    },
    relativeTime: {
        future: 'dalam %s',
        past: '%s yang lepas',
        s: 'beberapa saat',
        ss: '%d saat',
        m: 'seminit',
        mm: '%d minit',
        h: 'sejam',
        hh: '%d jam',
        d: 'sehari',
        dd: '%d hari',
        M: 'sebulan',
        MM: '%d bulan',
        y: 'setahun',
        yy: '%d tahun',
    },
    week: {
        dow: 1, // Monday is the first day of the week.
        doy: 7, // The week that contains Jan 7th is the first week of the year.
    },
});
