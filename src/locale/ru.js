//! moment.js locale configuration
//! locale : Russian [ru]
//! author : Viktorminator : https://github.com/Viktorminator
//! author : Menelion Elensúle : https://github.com/Oire
//! author : Коренберг Марк : https://github.com/socketpair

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
        mm: 'минута_минуты_минут',
        hh: 'час_часа_часов',
        dd: 'день_дня_дней',
        ww: 'неделя_недели_недель',
        MM: 'месяц_месяца_месяцев',
        yy: 'год_года_лет',
    },
    /** @type {Record<string, string>} */
    accusativeForms = {
        ss: 'секунду_секунды_секунд',
        mm: 'минуту_минуты_минут',
        hh: 'час_часа_часов',
        dd: 'день_дня_дней',
        ww: 'неделя_недели_недель',
        MM: 'месяц_месяца_месяцев',
        yy: 'год_года_лет',
    };

/**
 * @param {int} number
 * @param {boolean} withoutSuffix
 * @param {string} key
 * @returns {string}
 * @requires 0 <= number
 * @requires key === 'm' || key === 'ss' || key === 'mm' || key === 'hh' || key === 'dd' || key === 'ww' || key === 'MM' || key === 'yy'
 * @requires withoutSuffix || key !== 'ww'
 * @ensures minute: implies(key === 'm', result === (withoutSuffix ? 'минута' : 'минуту'))
 * @ensures ddOne: implies(key === 'dd' && !withoutSuffix && number % 10 === 1 && number % 100 !== 11, result === String(number) + ' день')
 * @ensures ddFew: implies(key === 'dd' && number % 10 >= 2 && number % 10 <= 4 && !(number % 100 >= 12 && number % 100 <= 14), result === String(number) + ' дня')
 * @ensures ddMany: implies(key === 'dd' && !(number % 10 === 1 && number % 100 !== 11) && !(number % 10 >= 2 && number % 10 <= 4 && !(number % 100 >= 12 && number % 100 <= 14)), result === String(number) + ' дней')
 * @ensures mmOne: implies(key === 'mm' && !withoutSuffix && number % 10 === 1 && number % 100 !== 11, result === String(number) + ' минуту')
 * @ensures mmFew: implies(key === 'mm' && number % 10 >= 2 && number % 10 <= 4 && !(number % 100 >= 12 && number % 100 <= 14), result === String(number) + ' минуты')
 * @ensures mmMany: implies(key === 'mm' && !(number % 10 === 1 && number % 100 !== 11) && !(number % 10 >= 2 && number % 10 <= 4 && !(number % 100 >= 12 && number % 100 <= 14)), result === String(number) + ' минут')
 */
function relativeTimeWithPlural(number, withoutSuffix, key) {
    if (key === 'm') {
        return withoutSuffix ? 'минута' : 'минуту';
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
var monthsParse = [
    /^янв/i,
    /^фев/i,
    /^мар/i,
    /^апр/i,
    /^ма[йя]/i,
    /^июн/i,
    /^июл/i,
    /^авг/i,
    /^сен/i,
    /^окт/i,
    /^ноя/i,
    /^дек/i,
];

// http://new.gramota.ru/spravka/rules/139-prop : § 103
// Сокращения месяцев: http://new.gramota.ru/spravka/buro/search-answer?s=242637
// CLDR data:          http://www.unicode.org/cldr/charts/28/summary/ru.html#1753
/**
 * @param {int} hour
 * @param {int} minute
 * @param {boolean} isLower
 * @returns {string}
 * @requires 0 <= hour && hour <= 23 && 0 <= minute && minute <= 59
 * @ensures beforeNoon: implies(hour < 12, result === 'ночи' || result === 'утра')
 * @ensures fromNoon: implies(hour >= 12, result === 'дня' || result === 'вечера')
 */
function meridiem(hour, minute, isLower) {
    if (hour < 4) {
        return 'ночи';
    } else if (hour < 12) {
        return 'утра';
    } else if (hour < 17) {
        return 'дня';
    } else {
        return 'вечера';
    }
}

/**
 * @param {string} input
 * @returns {boolean}
 * @ensures implies(input === 'ночи', !result)
 * @ensures implies(input === 'утра', !result)
 * @ensures implies(input === 'дня', result)
 * @ensures implies(input === 'вечера', result)
 */
function isPM(input) {
    return /^(дня|вечера)$/.test(input);
}

/**
 * @param {int} number
 * @param {string} period
 * @returns {string | number}
 * @requires 0 <= number
 * @ensures masculine: implies(period === 'M' || period === 'd' || period === 'DDD', result === String(number) + '-й')
 * @ensures date: implies(period === 'D', result === String(number) + '-го')
 * @ensures week: implies(period === 'w' || period === 'W', result === String(number) + '-я')
 */
function ordinal(number, period) {
    switch (period) {
        case 'M':
        case 'd':
        case 'DDD':
            return number + '-й';
        case 'D':
            return number + '-го';
        case 'w':
        case 'W':
            return number + '-я';
        default:
            return number;
    }
}

/**
 * @param {int} day
 * @param {boolean} sameWeek
 * @returns {string | undefined}
 * @requires 0 <= day && day <= 6
 * @ensures tuesday: (result !== undefined && result.startsWith('[Во]')) === (sameWeek && day === 2)
 * @ensures neuter: (result !== undefined && result.includes('следующее')) === (!sameWeek && day === 0)
 * @ensures masculine: (result !== undefined && result.includes('следующий')) === (!sameWeek && (day === 1 || day === 2 || day === 4))
 * @ensures feminine: (result !== undefined && result.includes('следующую')) === (!sameWeek && (day === 3 || day === 5 || day === 6))
 * @ensures time: result !== undefined && result.endsWith('LT')
 */
function nextWeekFormat(day, sameWeek) {
    if (!sameWeek) {
        switch (day) {
            case 0:
                return '[В следующее] dddd, [в] LT';
            case 1:
            case 2:
            case 4:
                return '[В следующий] dddd, [в] LT';
            case 3:
            case 5:
            case 6:
                return '[В следующую] dddd, [в] LT';
        }
    } else {
        if (day === 2) {
            return '[Во] dddd, [в] LT';
        } else {
            return '[В] dddd, [в] LT';
        }
    }
}

/**
 * @param {int} day
 * @param {boolean} sameWeek
 * @returns {string | undefined}
 * @requires 0 <= day && day <= 6
 * @ensures tuesday: (result !== undefined && result.startsWith('[Во]')) === (sameWeek && day === 2)
 * @ensures neuter: (result !== undefined && result.includes('прошлое')) === (!sameWeek && day === 0)
 * @ensures masculine: (result !== undefined && result.includes('прошлый')) === (!sameWeek && (day === 1 || day === 2 || day === 4))
 * @ensures feminine: (result !== undefined && result.includes('прошлую')) === (!sameWeek && (day === 3 || day === 5 || day === 6))
 * @ensures time: result !== undefined && result.endsWith('LT')
 */
function lastWeekFormat(day, sameWeek) {
    if (!sameWeek) {
        switch (day) {
            case 0:
                return '[В прошлое] dddd, [в] LT';
            case 1:
            case 2:
            case 4:
                return '[В прошлый] dddd, [в] LT';
            case 3:
            case 5:
            case 6:
                return '[В прошлую] dddd, [в] LT';
        }
    } else {
        if (day === 2) {
            return '[Во] dddd, [в] LT';
        } else {
            return '[В] dddd, [в] LT';
        }
    }
}

export default moment.defineLocale('ru', {
    months: {
        format: 'января_февраля_марта_апреля_мая_июня_июля_августа_сентября_октября_ноября_декабря'.split(
            '_'
        ),
        standalone:
            'январь_февраль_март_апрель_май_июнь_июль_август_сентябрь_октябрь_ноябрь_декабрь'.split(
                '_'
            ),
    },
    monthsShort: {
        // по CLDR именно "июл." и "июн.", но какой смысл менять букву на точку?
        format: 'янв._февр._мар._апр._мая_июня_июля_авг._сент._окт._нояб._дек.'.split(
            '_'
        ),
        standalone:
            'янв._февр._март_апр._май_июнь_июль_авг._сент._окт._нояб._дек.'.split(
                '_'
            ),
    },
    weekdays: {
        standalone:
            'воскресенье_понедельник_вторник_среда_четверг_пятница_суббота'.split(
                '_'
            ),
        format: 'воскресенье_понедельник_вторник_среду_четверг_пятницу_субботу'.split(
            '_'
        ),
        isFormat: /\[ ?[Вв] ?(?:прошлую|следующую|эту)? ?] ?dddd/,
    },
    weekdaysShort: 'вс_пн_вт_ср_чт_пт_сб'.split('_'),
    weekdaysMin: 'вс_пн_вт_ср_чт_пт_сб'.split('_'),
    monthsParse: monthsParse,
    longMonthsParse: monthsParse,
    shortMonthsParse: monthsParse,

    // полные названия с падежами, по три буквы, для некоторых, по 4 буквы, сокращения с точкой и без точки
    monthsRegex:
        /^(январ[ья]|янв\.?|феврал[ья]|февр?\.?|марта?|мар\.?|апрел[ья]|апр\.?|ма[йя]|июн[ья]|июн\.?|июл[ья]|июл\.?|августа?|авг\.?|сентябр[ья]|сент?\.?|октябр[ья]|окт\.?|ноябр[ья]|нояб?\.?|декабр[ья]|дек\.?)/i,

    // копия предыдущего
    monthsShortRegex:
        /^(январ[ья]|янв\.?|феврал[ья]|февр?\.?|марта?|мар\.?|апрел[ья]|апр\.?|ма[йя]|июн[ья]|июн\.?|июл[ья]|июл\.?|августа?|авг\.?|сентябр[ья]|сент?\.?|октябр[ья]|окт\.?|ноябр[ья]|нояб?\.?|декабр[ья]|дек\.?)/i,

    // полные названия с падежами
    monthsStrictRegex:
        /^(январ[яь]|феврал[яь]|марта?|апрел[яь]|ма[яй]|июн[яь]|июл[яь]|августа?|сентябр[яь]|октябр[яь]|ноябр[яь]|декабр[яь])/i,

    // Выражение, которое соответствует только сокращённым формам
    monthsShortStrictRegex:
        /^(янв\.|февр?\.|мар[т.]|апр\.|ма[яй]|июн[ья.]|июл[ья.]|авг\.|сент?\.|окт\.|нояб?\.|дек\.)/i,
    longDateFormat: {
        LT: 'H:mm',
        LTS: 'H:mm:ss',
        L: 'DD.MM.YYYY',
        LL: 'D MMMM YYYY г.',
        LLL: 'D MMMM YYYY г., H:mm',
        LLLL: 'dddd, D MMMM YYYY г., H:mm',
    },
    calendar: {
        sameDay: '[Сегодня, в] LT',
        nextDay: '[Завтра, в] LT',
        lastDay: '[Вчера, в] LT',
        nextWeek: function (now) {
            return nextWeekFormat(this.day(), now.week() === this.week());
        },
        lastWeek: function (now) {
            return lastWeekFormat(this.day(), now.week() === this.week());
        },
        sameElse: 'L',
    },
    relativeTime: {
        future: 'через %s',
        past: '%s назад',
        s: 'несколько секунд',
        ss: relativeTimeWithPlural,
        m: relativeTimeWithPlural,
        mm: relativeTimeWithPlural,
        h: 'час',
        hh: relativeTimeWithPlural,
        d: 'день',
        dd: relativeTimeWithPlural,
        w: 'неделя',
        ww: relativeTimeWithPlural,
        M: 'месяц',
        MM: relativeTimeWithPlural,
        y: 'год',
        yy: relativeTimeWithPlural,
    },
    meridiemParse: /ночи|утра|дня|вечера/i,
    isPM: isPM,
    meridiem: meridiem,
    dayOfMonthOrdinalParse: /\d{1,2}-(й|го|я)/,
    ordinal: ordinal,
    week: {
        dow: 1, // Monday is the first day of the week.
        doy: 4, // The week that contains Jan 4th is the first week of the year.
    },
});
