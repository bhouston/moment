//! moment.js locale configuration
//! locale : siSwati [ss]
//! author : Nicolai Davies<mail@nicolai.io> : https://github.com/nicolaidavies

import moment from '../moment';

/**
 * @param {int} hours
 * @param {int} minutes
 * @param {boolean} isLower
 * @returns {string}
 * @requires 0 <= hours && hours <= 23 && 0 <= minutes && minutes <= 59
 * @ensures known: result === 'ekuseni' || result === 'emini' || result === 'entsambama' || result === 'ebusuku'
 * @ensures implies(result === 'ekuseni', hours < 12)
 * @ensures implies(result === 'emini', (hours >= 11 && hours < 23))
 * @ensures implies(result === 'entsambama', hours >= 12)
 * @ensures implies(result === 'ebusuku', hours >= 12)
 */
function meridiem(hours, minutes, isLower) {
    if (hours < 11) {
        return 'ekuseni';
    } else if (hours < 15) {
        return 'emini';
    } else if (hours < 19) {
        return 'entsambama';
    } else {
        return 'ebusuku';
    }
}

/**
 * @param {int} hour
 * @param {string} meridiem
 * @returns {int | undefined}
 * @requires 1 <= hour && hour <= 12
 * @requires meridiem === 'ekuseni' || meridiem === 'emini' || meridiem === 'entsambama' || meridiem === 'ebusuku'
 * @ensures sameHour: result !== undefined && 0 <= result && result <= 23 && result % 12 === hour % 12
 * @ensures implies(meridiem === 'ekuseni' && ((hour % 12 >= 0 && hour % 12 <= 10)), result !== undefined && ((result >= 0 && result <= 10)))
 * @ensures implies(meridiem === 'emini' && ((hour % 12 >= 0 && hour % 12 <= 2) || hour % 12 === 11), result !== undefined && ((result >= 11 && result <= 14)))
 * @ensures implies(meridiem === 'entsambama' && ((hour % 12 >= 3 && hour % 12 <= 6)), result !== undefined && ((result >= 15 && result <= 18)))
 * @ensures implies(meridiem === 'ebusuku' && ((hour % 12 >= 7 && hour % 12 <= 11)), result !== undefined && ((result >= 19 && result <= 23)))
 */
function meridiemHour(hour, meridiem) {
    if (hour === 12) {
        hour = 0;
    }
    if (meridiem === 'ekuseni') {
        return hour;
    } else if (meridiem === 'emini') {
        return hour >= 11 ? hour : hour + 12;
    } else if (meridiem === 'entsambama' || meridiem === 'ebusuku') {
        if (hour === 0) {
            return 0;
        }
        return hour + 12;
    }
}

export default moment.defineLocale('ss', {
    months: "Bhimbidvwane_Indlovana_Indlov'lenkhulu_Mabasa_Inkhwekhweti_Inhlaba_Kholwane_Ingci_Inyoni_Imphala_Lweti_Ingongoni".split(
        '_'
    ),
    monthsShort: 'Bhi_Ina_Inu_Mab_Ink_Inh_Kho_Igc_Iny_Imp_Lwe_Igo'.split('_'),
    weekdays:
        'Lisontfo_Umsombuluko_Lesibili_Lesitsatfu_Lesine_Lesihlanu_Umgcibelo'.split(
            '_'
        ),
    weekdaysShort: 'Lis_Umb_Lsb_Les_Lsi_Lsh_Umg'.split('_'),
    weekdaysMin: 'Li_Us_Lb_Lt_Ls_Lh_Ug'.split('_'),
    weekdaysParseExact: true,
    longDateFormat: {
        LT: 'h:mm A',
        LTS: 'h:mm:ss A',
        L: 'DD/MM/YYYY',
        LL: 'D MMMM YYYY',
        LLL: 'D MMMM YYYY h:mm A',
        LLLL: 'dddd, D MMMM YYYY h:mm A',
    },
    calendar: {
        sameDay: '[Namuhla nga] LT',
        nextDay: '[Kusasa nga] LT',
        nextWeek: 'dddd [nga] LT',
        lastDay: '[Itolo nga] LT',
        lastWeek: 'dddd [leliphelile] [nga] LT',
        sameElse: 'L',
    },
    relativeTime: {
        future: 'nga %s',
        past: 'wenteka nga %s',
        s: 'emizuzwana lomcane',
        ss: '%d mzuzwana',
        m: 'umzuzu',
        mm: '%d emizuzu',
        h: 'lihora',
        hh: '%d emahora',
        d: 'lilanga',
        dd: '%d emalanga',
        M: 'inyanga',
        MM: '%d tinyanga',
        y: 'umnyaka',
        yy: '%d iminyaka',
    },
    meridiemParse: /ekuseni|emini|entsambama|ebusuku/,
    meridiem: meridiem,
    meridiemHour: meridiemHour,
    dayOfMonthOrdinalParse: /\d{1,2}/,
    ordinal: '%d',
    week: {
        dow: 1, // Monday is the first day of the week.
        doy: 4, // The week that contains Jan 4th is the first week of the year.
    },
});
