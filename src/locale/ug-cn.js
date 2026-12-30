//! moment.js locale configuration
//! locale : Uyghur (China) [ug-cn]
//! author: boyaq : https://github.com/boyaq

import moment from '../moment';

/**
 * @param {int} hour
 * @param {int} minute
 * @param {boolean} isLower
 * @returns {string}
 * @requires 0 <= hour && hour <= 23 && 0 <= minute && minute <= 59
 * @ensures known: result === 'يېرىم كېچە' || result === 'سەھەر' || result === 'چۈشتىن بۇرۇن' || result === 'چۈش' || result === 'چۈشتىن كېيىن' || result === 'كەچ'
 * @ensures implies(result === 'يېرىم كېچە', hour < 12)
 * @ensures implies(result === 'سەھەر', hour < 12)
 * @ensures implies(result === 'چۈشتىن بۇرۇن', hour < 12)
 * @ensures implies(result === 'چۈش', (hour >= 11 && hour < 23))
 * @ensures implies(result === 'چۈشتىن كېيىن', hour >= 12)
 * @ensures implies(result === 'كەچ', hour >= 12)
 */
function meridiem(hour, minute, isLower) {
    var hm = hour * 100 + minute;
    if (hm < 600) {
        return 'يېرىم كېچە';
    } else if (hm < 900) {
        return 'سەھەر';
    } else if (hm < 1130) {
        return 'چۈشتىن بۇرۇن';
    } else if (hm < 1230) {
        return 'چۈش';
    } else if (hm < 1800) {
        return 'چۈشتىن كېيىن';
    } else {
        return 'كەچ';
    }
}

/**
 * @param {int} hour
 * @param {string} meridiem
 * @returns {int | undefined}
 * @requires 1 <= hour && hour <= 12
 * @requires meridiem === 'يېرىم كېچە' || meridiem === 'سەھەر' || meridiem === 'چۈشتىن بۇرۇن' || meridiem === 'چۈش' || meridiem === 'چۈشتىن كېيىن' || meridiem === 'كەچ'
 * @ensures sameHour: result !== undefined && 0 <= result && result <= 23 && result % 12 === hour % 12
 * @ensures implies(meridiem === 'يېرىم كېچە' && ((hour % 12 >= 0 && hour % 12 <= 5)), result !== undefined && ((result >= 0 && result <= 5)))
 * @ensures implies(meridiem === 'سەھەر' && ((hour % 12 >= 6 && hour % 12 <= 8)), result !== undefined && ((result >= 6 && result <= 8)))
 * @ensures implies(meridiem === 'چۈشتىن بۇرۇن' && ((hour % 12 >= 9 && hour % 12 <= 11)), result !== undefined && ((result >= 9 && result <= 11)))
 * @ensures implies(meridiem === 'چۈش' && (hour % 12 === 0 || hour % 12 === 11), result !== undefined && ((result >= 11 && result <= 12)))
 * @ensures implies(meridiem === 'چۈشتىن كېيىن' && ((hour % 12 >= 0 && hour % 12 <= 5)), result !== undefined && ((result >= 12 && result <= 17)))
 * @ensures implies(meridiem === 'كەچ' && ((hour % 12 >= 6 && hour % 12 <= 11)), result !== undefined && ((result >= 18 && result <= 23)))
 */
function meridiemHour(hour, meridiem) {
    if (hour === 12) {
        hour = 0;
    }
    if (
        meridiem === 'يېرىم كېچە' ||
        meridiem === 'سەھەر' ||
        meridiem === 'چۈشتىن بۇرۇن'
    ) {
        return hour;
    } else if (meridiem === 'چۈشتىن كېيىن' || meridiem === 'كەچ') {
        return hour + 12;
    } else {
        return hour >= 11 ? hour : hour + 12;
    }
}

/**
 * @param {string} string
 * @returns {string}
 * @ensures !result.includes(',') && result.length === string.length
 */
function postformat(string) {
    return string.replace(/,/g, '،');
}

/**
 * @param {string} string
 * @returns {string}
 * @ensures !result.includes('،') && result.length === string.length
 */
function preparse(string) {
    return string.replace(/،/g, ',');
}

/**
 * @param {int} number
 * @param {string} period
 * @returns {string | number}
 * @requires 0 <= number
 * @ensures day: implies(period === 'd' || period === 'D' || period === 'DDD', result === String(number) + '-كۈنى')
 * @ensures week: implies(period === 'w' || period === 'W', result === String(number) + '-ھەپتە')
 */
function ordinal(number, period) {
    switch (period) {
        case 'd':
        case 'D':
        case 'DDD':
            return number + '-كۈنى';
        case 'w':
        case 'W':
            return number + '-ھەپتە';
        default:
            return number;
    }
}

export default moment.defineLocale('ug-cn', {
    months: 'يانۋار_فېۋرال_مارت_ئاپرېل_ماي_ئىيۇن_ئىيۇل_ئاۋغۇست_سېنتەبىر_ئۆكتەبىر_نويابىر_دېكابىر'.split(
        '_'
    ),
    monthsShort:
        'يانۋار_فېۋرال_مارت_ئاپرېل_ماي_ئىيۇن_ئىيۇل_ئاۋغۇست_سېنتەبىر_ئۆكتەبىر_نويابىر_دېكابىر'.split(
            '_'
        ),
    weekdays: 'يەكشەنبە_دۈشەنبە_سەيشەنبە_چارشەنبە_پەيشەنبە_جۈمە_شەنبە'.split(
        '_'
    ),
    weekdaysShort: 'يە_دۈ_سە_چا_پە_جۈ_شە'.split('_'),
    weekdaysMin: 'يە_دۈ_سە_چا_پە_جۈ_شە'.split('_'),
    longDateFormat: {
        LT: 'HH:mm',
        LTS: 'HH:mm:ss',
        L: 'YYYY-MM-DD',
        LL: 'YYYY-يىلىM-ئاينىڭD-كۈنى',
        LLL: 'YYYY-يىلىM-ئاينىڭD-كۈنى، HH:mm',
        LLLL: 'dddd، YYYY-يىلىM-ئاينىڭD-كۈنى، HH:mm',
    },
    meridiemParse: /يېرىم كېچە|سەھەر|چۈشتىن بۇرۇن|چۈش|چۈشتىن كېيىن|كەچ/,
    meridiemHour: meridiemHour,
    meridiem: meridiem,
    calendar: {
        sameDay: '[بۈگۈن سائەت] LT',
        nextDay: '[ئەتە سائەت] LT',
        nextWeek: '[كېلەركى] dddd [سائەت] LT',
        lastDay: '[تۆنۈگۈن] LT',
        lastWeek: '[ئالدىنقى] dddd [سائەت] LT',
        sameElse: 'L',
    },
    relativeTime: {
        future: '%s كېيىن',
        past: '%s بۇرۇن',
        s: 'نەچچە سېكونت',
        ss: '%d سېكونت',
        m: 'بىر مىنۇت',
        mm: '%d مىنۇت',
        h: 'بىر سائەت',
        hh: '%d سائەت',
        d: 'بىر كۈن',
        dd: '%d كۈن',
        M: 'بىر ئاي',
        MM: '%d ئاي',
        y: 'بىر يىل',
        yy: '%d يىل',
    },

    dayOfMonthOrdinalParse: /\d{1,2}(-كۈنى|-ئاي|-ھەپتە)/,
    ordinal: ordinal,
    preparse: preparse,
    postformat: postformat,
    week: {
        // GB/T 7408-1994《数据元和交换格式·信息交换·日期和时间表示法》与ISO 8601:1988等效
        dow: 1, // Monday is the first day of the week.
        doy: 7, // The week that contains Jan 1st is the first week of the year.
    },
});
