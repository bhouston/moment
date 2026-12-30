//! moment.js locale configuration
//! locale : Ukrainian [uk]
//! author : zemlanin : https://github.com/zemlanin
//! Author : Menelion Elensúle : https://github.com/Oire
//! Author : Oleksandr Trukhnii : https://github.com/JohnJunior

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
        ss: 'секунда_секунди_секунд',
        mm: 'хвилина_хвилини_хвилин',
        hh: 'година_години_годин',
        dd: 'день_дні_днів',
        MM: 'місяць_місяці_місяців',
        yy: 'рік_роки_років',
    },
    /** @type {Record<string, string>} */
    accusativeForms = {
        ss: 'секунду_секунди_секунд',
        mm: 'хвилину_хвилини_хвилин',
        hh: 'годину_години_годин',
        dd: 'день_дні_днів',
        MM: 'місяць_місяці_місяців',
        yy: 'рік_роки_років',
    };

/**
 * @param {int} number
 * @param {boolean} withoutSuffix
 * @param {string} key
 * @returns {string}
 * @requires 0 <= number
 * @requires key === 'm' || key === 'h' || key === 'ss' || key === 'mm' || key === 'hh' || key === 'dd' || key === 'MM' || key === 'yy'
 * @ensures minute: implies(key === 'm', result === (withoutSuffix ? 'хвилина' : 'хвилину'))
 * @ensures ddOne: implies(key === 'dd' && !withoutSuffix && number % 10 === 1 && number % 100 !== 11, result === String(number) + ' день')
 * @ensures ddFew: implies(key === 'dd' && number % 10 >= 2 && number % 10 <= 4 && !(number % 100 >= 12 && number % 100 <= 14), result === String(number) + ' дні')
 * @ensures ddMany: implies(key === 'dd' && !(number % 10 === 1 && number % 100 !== 11) && !(number % 10 >= 2 && number % 10 <= 4 && !(number % 100 >= 12 && number % 100 <= 14)), result === String(number) + ' днів')
 * @ensures hhOne: implies(key === 'hh' && !withoutSuffix && number % 10 === 1 && number % 100 !== 11, result === String(number) + ' годину')
 * @ensures hhFew: implies(key === 'hh' && number % 10 >= 2 && number % 10 <= 4 && !(number % 100 >= 12 && number % 100 <= 14), result === String(number) + ' години')
 * @ensures hhMany: implies(key === 'hh' && !(number % 10 === 1 && number % 100 !== 11) && !(number % 10 >= 2 && number % 10 <= 4 && !(number % 100 >= 12 && number % 100 <= 14)), result === String(number) + ' годин')
 */
function relativeTimeWithPlural(number, withoutSuffix, key) {
    if (key === 'm') {
        return withoutSuffix ? 'хвилина' : 'хвилину';
    } else if (key === 'h') {
        return withoutSuffix ? 'година' : 'годину';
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
function weekdaysCaseReplace(m, format) {
    var weekdays = {
            nominative:
                'неділя_понеділок_вівторок_середа_четвер_пʼятниця_субота'.split(
                    '_'
                ),
            accusative:
                'неділю_понеділок_вівторок_середу_четвер_пʼятницю_суботу'.split(
                    '_'
                ),
            genitive:
                'неділі_понеділка_вівторка_середи_четверга_пʼятниці_суботи'.split(
                    '_'
                ),
        },
        nounCase;

    if (m === true) {
        return weekdays['nominative']
            .slice(1, 7)
            .concat(weekdays['nominative'].slice(0, 1));
    }
    if (!m) {
        return weekdays['nominative'];
    }

    nounCase = /(\[[ВвУу]\]) ?dddd/.test(format)
        ? 'accusative'
        : /\[?(?:минулої|наступної)? ?\] ?dddd/.test(format)
          ? 'genitive'
          : 'nominative';
    return weekdays[nounCase][m.day()];
}
function processHoursFunction(str) {
    return function () {
        return str + preposition(this.hours()) + '] LT';
    };
}

/**
 * @param {int} hour
 * @param {int} minute
 * @param {boolean} isLower
 * @returns {string}
 * @requires 0 <= hour && hour <= 23 && 0 <= minute && minute <= 59
 * @ensures beforeNoon: implies(hour < 12, result === 'ночі' || result === 'ранку')
 * @ensures fromNoon: implies(hour >= 12, result === 'дня' || result === 'вечора')
 */
function meridiem(hour, minute, isLower) {
    if (hour < 4) {
        return 'ночі';
    } else if (hour < 12) {
        return 'ранку';
    } else if (hour < 17) {
        return 'дня';
    } else {
        return 'вечора';
    }
}

/**
 * @param {string} input
 * @returns {boolean}
 * @ensures implies(input === 'ночі', !result)
 * @ensures implies(input === 'ранку', !result)
 * @ensures implies(input === 'дня', result)
 * @ensures implies(input === 'вечора', result)
 */
function isPM(input) {
    return /^(дня|вечора)$/.test(input);
}

/**
 * @param {int} number
 * @param {string} period
 * @returns {string | number}
 * @requires 0 <= number
 * @ensures masculine: implies(period === 'M' || period === 'd' || period === 'DDD' || period === 'w' || period === 'W', result === String(number) + '-й')
 * @ensures date: implies(period === 'D', result === String(number) + '-го')
 */
function ordinal(number, period) {
    switch (period) {
        case 'M':
        case 'd':
        case 'DDD':
        case 'w':
        case 'W':
            return number + '-й';
        case 'D':
            return number + '-го';
        default:
            return number;
    }
}

/**
 * @param {int} hours
 * @returns {string}
 * @requires 0 <= hours && hours <= 23
 * @ensures beforeVowel: (result === 'об') === (hours === 11)
 * @ensures known: result === 'о' || result === 'об'
 */
function preposition(hours) {
    return 'о' + (hours === 11 ? 'б' : '');
}

export default moment.defineLocale('uk', {
    months: {
        format: 'січня_лютого_березня_квітня_травня_червня_липня_серпня_вересня_жовтня_листопада_грудня'.split(
            '_'
        ),
        standalone:
            'січень_лютий_березень_квітень_травень_червень_липень_серпень_вересень_жовтень_листопад_грудень'.split(
                '_'
            ),
    },
    monthsShort: 'січ_лют_бер_квіт_трав_черв_лип_серп_вер_жовт_лист_груд'.split(
        '_'
    ),
    weekdays: weekdaysCaseReplace,
    weekdaysShort: 'нд_пн_вт_ср_чт_пт_сб'.split('_'),
    weekdaysMin: 'нд_пн_вт_ср_чт_пт_сб'.split('_'),
    longDateFormat: {
        LT: 'HH:mm',
        LTS: 'HH:mm:ss',
        L: 'DD.MM.YYYY',
        LL: 'D MMMM YYYY р.',
        LLL: 'D MMMM YYYY р., HH:mm',
        LLLL: 'dddd, D MMMM YYYY р., HH:mm',
    },
    calendar: {
        sameDay: processHoursFunction('[Сьогодні '),
        nextDay: processHoursFunction('[Завтра '),
        lastDay: processHoursFunction('[Вчора '),
        nextWeek: processHoursFunction('[У] dddd ['),
        lastWeek: function () {
            switch (this.day()) {
                case 0:
                case 3:
                case 5:
                case 6:
                    return processHoursFunction('[Минулої] dddd [').call(this);
                case 1:
                case 2:
                case 4:
                    return processHoursFunction('[Минулого] dddd [').call(this);
            }
        },
        sameElse: 'L',
    },
    relativeTime: {
        future: 'за %s',
        past: '%s тому',
        s: 'декілька секунд',
        ss: relativeTimeWithPlural,
        m: relativeTimeWithPlural,
        mm: relativeTimeWithPlural,
        h: 'годину',
        hh: relativeTimeWithPlural,
        d: 'день',
        dd: relativeTimeWithPlural,
        M: 'місяць',
        MM: relativeTimeWithPlural,
        y: 'рік',
        yy: relativeTimeWithPlural,
    },
    // M. E.: those two are virtually unused but a user might want to implement them for his/her website for some reason
    meridiemParse: /ночі|ранку|дня|вечора/,
    isPM: isPM,
    meridiem: meridiem,
    dayOfMonthOrdinalParse: /\d{1,2}-(й|го)/,
    ordinal: ordinal,
    week: {
        dow: 1, // Monday is the first day of the week.
        doy: 4, // The week that contains Jan 4th is the first week of the year.
    },
});
