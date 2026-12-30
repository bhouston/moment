//! moment.js locale configuration
//! locale : Belarusian [be]
//! author : Dmitry Demidov : https://github.com/demidov91
//! author: Praleska: http://praleska.pro/
//! Author : Menelion Elensúle : https://github.com/Oire

import moment from '../moment';

/**
 * @param {string} word
 * @param {int} num
 * @returns {string}
 * @requires 0 <= num && word.split('_').length === 3
 * @ensures one: implies(num % 10 === 1 && num % 100 !== 11, result === word.split('_')[0])
 * @ensures few: implies(num % 10 >= 2 && num % 10 <= 4 && !(num % 100 >= 12 && num % 100 <= 14), result === word.split('_')[1])
 * @ensures many: implies(!(num % 10 === 1 && num % 100 !== 11) && !(num % 10 >= 2 && num % 10 <= 4 && !(num % 100 >= 12 && num % 100 <= 14)), result === word.split('_')[2])
 */
function plural(word, num) {
    const forms = word.split('_');
    return num % 10 === 1 && num % 100 !== 11
        ? forms[0]
        : num % 10 >= 2 && num % 10 <= 4 && (num % 100 < 10 || num % 100 >= 20)
          ? forms[1]
          : forms[2];
}
/** @type {Record<string, string>} */
const nominativeForms = {
        ss: 'секунда_секунды_секунд',
        mm: 'хвіліна_хвіліны_хвілін',
        hh: 'гадзіна_гадзіны_гадзін',
        dd: 'дзень_дні_дзён',
        MM: 'месяц_месяцы_месяцаў',
        yy: 'год_гады_гадоў',
    },
    /** @type {Record<string, string>} */
    accusativeForms = {
        ss: 'секунду_секунды_секунд',
        mm: 'хвіліну_хвіліны_хвілін',
        hh: 'гадзіну_гадзіны_гадзін',
        dd: 'дзень_дні_дзён',
        MM: 'месяц_месяцы_месяцаў',
        yy: 'год_гады_гадоў',
    };

/**
 * @param {int} number
 * @param {boolean} withoutSuffix
 * @param {string} key
 * @returns {string}
 * @requires 0 <= number
 * @requires key === 'm' || key === 'h' || key === 'ss' || key === 'mm' || key === 'hh' || key === 'dd' || key === 'MM' || key === 'yy'
 * @ensures minute: implies(key === 'm', result === (withoutSuffix ? 'хвіліна' : 'хвіліну'))
 * @ensures ddOne: implies(key === 'dd' && !withoutSuffix && number % 10 === 1 && number % 100 !== 11, result === String(number) + ' дзень')
 * @ensures ddFew: implies(key === 'dd' && number % 10 >= 2 && number % 10 <= 4 && !(number % 100 >= 12 && number % 100 <= 14), result === String(number) + ' дні')
 * @ensures ddMany: implies(key === 'dd' && !(number % 10 === 1 && number % 100 !== 11) && !(number % 10 >= 2 && number % 10 <= 4 && !(number % 100 >= 12 && number % 100 <= 14)), result === String(number) + ' дзён')
 * @ensures hhOne: implies(key === 'hh' && !withoutSuffix && number % 10 === 1 && number % 100 !== 11, result === String(number) + ' гадзіну')
 * @ensures hhFew: implies(key === 'hh' && number % 10 >= 2 && number % 10 <= 4 && !(number % 100 >= 12 && number % 100 <= 14), result === String(number) + ' гадзіны')
 * @ensures hhMany: implies(key === 'hh' && !(number % 10 === 1 && number % 100 !== 11) && !(number % 10 >= 2 && number % 10 <= 4 && !(number % 100 >= 12 && number % 100 <= 14)), result === String(number) + ' гадзін')
 */
function relativeTimeWithPlural(number, withoutSuffix, key) {
    if (key === 'm') {
        return withoutSuffix ? 'хвіліна' : 'хвіліну';
    } else if (key === 'h') {
        return withoutSuffix ? 'гадзіна' : 'гадзіну';
    } else {
        return (
            String(number) +
            ' ' +
            plural(
                withoutSuffix ? nominativeForms[key] : accusativeForms[key],
                number
            )
        );
    }
}

/**
 * @param {int} hour
 * @param {int} minute
 * @param {boolean} isLower
 * @returns {string}
 * @requires 0 <= hour && hour <= 23 && 0 <= minute && minute <= 59
 * @ensures beforeNoon: implies(hour < 12, result === 'ночы' || result === 'раніцы')
 * @ensures fromNoon: implies(hour >= 12, result === 'дня' || result === 'вечара')
 */
function meridiem(hour, minute, isLower) {
    if (hour < 4) {
        return 'ночы';
    } else if (hour < 12) {
        return 'раніцы';
    } else if (hour < 17) {
        return 'дня';
    } else {
        return 'вечара';
    }
}

/**
 * @param {string} input
 * @returns {boolean}
 * @ensures implies(input === 'ночы', !result)
 * @ensures implies(input === 'раніцы', !result)
 * @ensures implies(input === 'дня', result)
 * @ensures implies(input === 'вечара', result)
 */
function isPM(input) {
    return /^(дня|вечара)$/.test(input);
}

/**
 * @param {int} number
 * @param {string} period
 * @returns {string | number}
 * @requires 0 <= number
 * @ensures date: implies(period === 'D', result === String(number) + '-га')
 * @ensures masculine: implies(period === 'M' || period === 'd' || period === 'DDD' || period === 'w' || period === 'W', result === String(number) + ((number % 10 === 2 || number % 10 === 3) && number % 100 !== 12 && number % 100 !== 13 ? '-і' : '-ы'))
 */
function ordinal(number, period) {
    switch (period) {
        case 'M':
        case 'd':
        case 'DDD':
        case 'w':
        case 'W':
            return (number % 10 === 2 || number % 10 === 3) &&
                number % 100 !== 12 &&
                number % 100 !== 13
                ? number + '-і'
                : number + '-ы';
        case 'D':
            return number + '-га';
        default:
            return number;
    }
}

/**
 * @param {int} day
 * @returns {string | undefined}
 * @requires 0 <= day && day <= 6
 * @ensures feminine: (day === 0 || day === 3 || day === 5 || day === 6) === (result !== undefined && result.includes('мінулую'))
 * @ensures masculine: (day === 1 || day === 2 || day === 4) === (result !== undefined && result.includes('мінулы]'))
 * @ensures time: result !== undefined && result.endsWith('LT')
 */
function lastWeekFormat(day) {
    switch (day) {
        case 0:
        case 3:
        case 5:
        case 6:
            return '[У мінулую] dddd [ў] LT';
        case 1:
        case 2:
        case 4:
            return '[У мінулы] dddd [ў] LT';
    }
}

/**
 * @returns {string}
 * @ensures time: result.includes('dddd') && result.endsWith('LT')
 */
function nextWeek() {
    return '[У] dddd [ў] LT';
}

export default moment.defineLocale('be', {
    months: {
        format: 'студзеня_лютага_сакавіка_красавіка_траўня_чэрвеня_ліпеня_жніўня_верасня_кастрычніка_лістапада_снежня'.split(
            '_'
        ),
        standalone:
            'студзень_люты_сакавік_красавік_травень_чэрвень_ліпень_жнівень_верасень_кастрычнік_лістапад_снежань'.split(
                '_'
            ),
    },
    monthsShort:
        'студ_лют_сак_крас_трав_чэрв_ліп_жнів_вер_каст_ліст_снеж'.split('_'),
    weekdays: {
        format: 'нядзелю_панядзелак_аўторак_сераду_чацвер_пятніцу_суботу'.split(
            '_'
        ),
        standalone:
            'нядзеля_панядзелак_аўторак_серада_чацвер_пятніца_субота'.split(
                '_'
            ),
        isFormat: /\[ ?[Ууў] ?(?:мінулую|наступную)? ?\] ?dddd/,
    },
    weekdaysShort: 'нд_пн_ат_ср_чц_пт_сб'.split('_'),
    weekdaysMin: 'нд_пн_ат_ср_чц_пт_сб'.split('_'),
    longDateFormat: {
        LT: 'HH:mm',
        LTS: 'HH:mm:ss',
        L: 'DD.MM.YYYY',
        LL: 'D MMMM YYYY г.',
        LLL: 'D MMMM YYYY г., HH:mm',
        LLLL: 'dddd, D MMMM YYYY г., HH:mm',
    },
    calendar: {
        sameDay: '[Сёння ў] LT',
        nextDay: '[Заўтра ў] LT',
        lastDay: '[Учора ў] LT',
        nextWeek: nextWeek,
        lastWeek: function () {
            return lastWeekFormat(this.day());
        },
        sameElse: 'L',
    },
    relativeTime: {
        future: 'праз %s',
        past: '%s таму',
        s: 'некалькі секунд',
        m: relativeTimeWithPlural,
        mm: relativeTimeWithPlural,
        h: relativeTimeWithPlural,
        hh: relativeTimeWithPlural,
        d: 'дзень',
        dd: relativeTimeWithPlural,
        M: 'месяц',
        MM: relativeTimeWithPlural,
        y: 'год',
        yy: relativeTimeWithPlural,
    },
    meridiemParse: /ночы|раніцы|дня|вечара/,
    isPM: isPM,
    meridiem: meridiem,
    dayOfMonthOrdinalParse: /\d{1,2}-(і|ы|га)/,
    ordinal: ordinal,
    week: {
        dow: 1, // Monday is the first day of the week.
        doy: 7, // The week that contains Jan 7th is the first week of the year.
    },
});
