//! moment.js locale configuration
//! locale : Mongolian [mn]
//! author : Javkhlantugs Nyamdorj : https://github.com/javkhaanj7

import moment from '../moment';

/**
 * @param {int} number
 * @param {boolean} withoutSuffix
 * @param {string} key
 * @param {boolean} isFuture
 * @returns {string | number}
 * @requires 0 <= number
 * @ensures ss: implies(key === 'ss', result === String(number) + (withoutSuffix ? ' секунд' : ' секундын'))
 * @ensures mm: implies(key === 'mm', result === String(number) + (withoutSuffix ? ' минут' : ' минутын'))
 * @ensures hh: implies(key === 'hh', result === String(number) + (withoutSuffix ? ' цаг' : ' цагийн'))
 * @ensures dd: implies(key === 'dd', result === String(number) + (withoutSuffix ? ' өдөр' : ' өдрийн'))
 * @ensures MM: implies(key === 'MM', result === String(number) + (withoutSuffix ? ' сар' : ' сарын'))
 * @ensures yy: implies(key === 'yy', result === String(number) + (withoutSuffix ? ' жил' : ' жилийн'))
 */
function translate(number, withoutSuffix, key, isFuture) {
    switch (key) {
        case 's':
            return withoutSuffix ? 'хэдхэн секунд' : 'хэдхэн секундын';
        case 'ss':
            return number + (withoutSuffix ? ' секунд' : ' секундын');
        case 'm':
        case 'mm':
            return number + (withoutSuffix ? ' минут' : ' минутын');
        case 'h':
        case 'hh':
            return number + (withoutSuffix ? ' цаг' : ' цагийн');
        case 'd':
        case 'dd':
            return number + (withoutSuffix ? ' өдөр' : ' өдрийн');
        case 'M':
        case 'MM':
            return number + (withoutSuffix ? ' сар' : ' сарын');
        case 'y':
        case 'yy':
            return number + (withoutSuffix ? ' жил' : ' жилийн');
        default:
            return number;
    }
}

/**
 * @param {int} hour
 * @param {int} minute
 * @param {boolean} isLower
 * @returns {string}
 * @requires 0 <= hour && hour <= 23 && 0 <= minute && minute <= 59
 * @ensures beforeNoon: implies(hour < 12, result === 'ҮӨ')
 * @ensures fromNoon: implies(hour >= 12, result === 'ҮХ')
 */
function meridiem(hour, minute, isLower) {
    if (hour < 12) {
        return 'ҮӨ';
    } else {
        return 'ҮХ';
    }
}

/**
 * @param {string} input
 * @returns {boolean}
 * @ensures implies(input === 'ҮӨ', !result)
 * @ensures implies(input === 'ҮХ', result)
 */
function isPM(input) {
    return input === 'ҮХ';
}

/**
 * @param {int} number
 * @param {string} period
 * @returns {string | number}
 * @requires 0 <= number
 * @ensures day: implies(period === 'd' || period === 'D' || period === 'DDD', result === String(number) + ' өдөр')
 * @ensures plain: implies(period === 'M' || period === 'w', result === number)
 */
function ordinal(number, period) {
    switch (period) {
        case 'd':
        case 'D':
        case 'DDD':
            return number + ' өдөр';
        default:
            return number;
    }
}

export default moment.defineLocale('mn', {
    months: 'Нэгдүгээр сар_Хоёрдугаар сар_Гуравдугаар сар_Дөрөвдүгээр сар_Тавдугаар сар_Зургадугаар сар_Долдугаар сар_Наймдугаар сар_Есдүгээр сар_Аравдугаар сар_Арван нэгдүгээр сар_Арван хоёрдугаар сар'.split(
        '_'
    ),
    monthsShort:
        '1 сар_2 сар_3 сар_4 сар_5 сар_6 сар_7 сар_8 сар_9 сар_10 сар_11 сар_12 сар'.split(
            '_'
        ),
    monthsParseExact: true,
    weekdays: 'Ням_Даваа_Мягмар_Лхагва_Пүрэв_Баасан_Бямба'.split('_'),
    weekdaysShort: 'Ням_Дав_Мяг_Лха_Пүр_Баа_Бям'.split('_'),
    weekdaysMin: 'Ня_Да_Мя_Лх_Пү_Ба_Бя'.split('_'),
    weekdaysParseExact: true,
    longDateFormat: {
        LT: 'HH:mm',
        LTS: 'HH:mm:ss',
        L: 'YYYY-MM-DD',
        LL: 'YYYY оны MMMMын D',
        LLL: 'YYYY оны MMMMын D HH:mm',
        LLLL: 'dddd, YYYY оны MMMMын D HH:mm',
    },
    meridiemParse: /ҮӨ|ҮХ/i,
    isPM: isPM,
    meridiem: meridiem,
    calendar: {
        sameDay: '[Өнөөдөр] LT',
        nextDay: '[Маргааш] LT',
        nextWeek: '[Ирэх] dddd LT',
        lastDay: '[Өчигдөр] LT',
        lastWeek: '[Өнгөрсөн] dddd LT',
        sameElse: 'L',
    },
    relativeTime: {
        future: '%s дараа',
        past: '%s өмнө',
        s: translate,
        ss: translate,
        m: translate,
        mm: translate,
        h: translate,
        hh: translate,
        d: translate,
        dd: translate,
        M: translate,
        MM: translate,
        y: translate,
        yy: translate,
    },
    dayOfMonthOrdinalParse: /\d{1,2} өдөр/,
    ordinal: ordinal,
});
