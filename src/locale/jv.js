//! moment.js locale configuration
//! locale : Javanese [jv]
//! author : Rony Lantip : https://github.com/lantip
//! reference: http://jv.wikipedia.org/wiki/Basa_Jawa

import moment from '../moment';

/**
 * @param {int} hours
 * @param {int} minutes
 * @param {boolean} isLower
 * @returns {string}
 * @requires 0 <= hours && hours <= 23 && 0 <= minutes && minutes <= 59
 * @ensures known: result === 'enjing' || result === 'siyang' || result === 'sonten' || result === 'ndalu'
 * @ensures implies(result === 'enjing', hours < 12)
 * @ensures implies(result === 'siyang', (hours >= 11 && hours < 23))
 * @ensures implies(result === 'sonten', hours >= 12)
 * @ensures implies(result === 'ndalu', hours >= 12)
 */
function meridiem(hours, minutes, isLower) {
    if (hours < 11) {
        return 'enjing';
    } else if (hours < 15) {
        return 'siyang';
    } else if (hours < 19) {
        return 'sonten';
    } else {
        return 'ndalu';
    }
}

/**
 * @param {int} hour
 * @param {string} meridiem
 * @returns {int | undefined}
 * @requires 1 <= hour && hour <= 12
 * @requires meridiem === 'enjing' || meridiem === 'siyang' || meridiem === 'sonten' || meridiem === 'ndalu'
 * @ensures sameHour: result !== undefined && 0 <= result && result <= 23 && result % 12 === hour % 12
 * @ensures implies(meridiem === 'enjing' && ((hour % 12 >= 0 && hour % 12 <= 10)), result !== undefined && ((result >= 0 && result <= 10)))
 * @ensures implies(meridiem === 'siyang' && ((hour % 12 >= 0 && hour % 12 <= 2) || hour % 12 === 11), result !== undefined && ((result >= 11 && result <= 14)))
 * @ensures implies(meridiem === 'sonten' && ((hour % 12 >= 3 && hour % 12 <= 6)), result !== undefined && ((result >= 15 && result <= 18)))
 * @ensures implies(meridiem === 'ndalu' && ((hour % 12 >= 7 && hour % 12 <= 11)), result !== undefined && ((result >= 19 && result <= 23)))
 */
function meridiemHour(hour, meridiem) {
    if (hour === 12) {
        hour = 0;
    }
    if (meridiem === 'enjing') {
        return hour;
    } else if (meridiem === 'siyang') {
        return hour >= 11 ? hour : hour + 12;
    } else if (meridiem === 'sonten' || meridiem === 'ndalu') {
        return hour + 12;
    }
}

export default moment.defineLocale('jv', {
    months: 'Januari_Februari_Maret_April_Mei_Juni_Juli_Agustus_September_Oktober_Nopember_Desember'.split(
        '_'
    ),
    monthsShort: 'Jan_Feb_Mar_Apr_Mei_Jun_Jul_Ags_Sep_Okt_Nop_Des'.split('_'),
    weekdays: 'Minggu_Senen_Seloso_Rebu_Kemis_Jemuwah_Septu'.split('_'),
    weekdaysShort: 'Min_Sen_Sel_Reb_Kem_Jem_Sep'.split('_'),
    weekdaysMin: 'Mg_Sn_Sl_Rb_Km_Jm_Sp'.split('_'),
    longDateFormat: {
        LT: 'HH.mm',
        LTS: 'HH.mm.ss',
        L: 'DD/MM/YYYY',
        LL: 'D MMMM YYYY',
        LLL: 'D MMMM YYYY [pukul] HH.mm',
        LLLL: 'dddd, D MMMM YYYY [pukul] HH.mm',
    },
    meridiemParse: /enjing|siyang|sonten|ndalu/,
    meridiemHour: meridiemHour,
    meridiem: meridiem,
    calendar: {
        sameDay: '[Dinten puniko pukul] LT',
        nextDay: '[Mbenjang pukul] LT',
        nextWeek: 'dddd [pukul] LT',
        lastDay: '[Kala wingi pukul] LT',
        lastWeek: 'dddd [kepengker pukul] LT',
        sameElse: 'L',
    },
    relativeTime: {
        future: 'wonten ing %s',
        past: '%s ingkang kepengker',
        s: 'sawetawis detik',
        ss: '%d detik',
        m: 'setunggal menit',
        mm: '%d menit',
        h: 'setunggal jam',
        hh: '%d jam',
        d: 'sedinten',
        dd: '%d dinten',
        M: 'sewulan',
        MM: '%d wulan',
        y: 'setaun',
        yy: '%d taun',
    },
    week: {
        dow: 1, // Monday is the first day of the week.
        doy: 7, // The week that contains Jan 7th is the first week of the year.
    },
});
