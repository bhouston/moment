//! moment.js locale configuration
//! locale : Tibetan [bo]
//! author : Thupten N. Chakrishar : https://github.com/vajradog

import moment from '../moment';

/** @type {Record<string, string>} */
const symbolMap = {
        1: '༡',
        2: '༢',
        3: '༣',
        4: '༤',
        5: '༥',
        6: '༦',
        7: '༧',
        8: '༨',
        9: '༩',
        0: '༠',
    },
    /** @type {Record<string, string>} */
    numberMap = {
        '༡': '1',
        '༢': '2',
        '༣': '3',
        '༤': '4',
        '༥': '5',
        '༦': '6',
        '༧': '7',
        '༨': '8',
        '༩': '9',
        '༠': '0',
    };

/**
 * @param {int} hour
 * @param {int} minute
 * @param {boolean} isLower
 * @returns {string}
 * @requires 0 <= hour && hour <= 23 && 0 <= minute && minute <= 59
 * @ensures known: result === 'མཚན་མོ' || result === 'ཞོགས་ཀས' || result === 'ཉིན་གུང' || result === 'དགོང་དག'
 * @ensures implies(result === 'མཚན་མོ', (hour < 4 || hour >= 16))
 * @ensures implies(result === 'ཞོགས་ཀས', hour < 12)
 * @ensures implies(result === 'ཉིན་གུང', (hour >= 5 && hour < 17))
 * @ensures implies(result === 'དགོང་དག', hour >= 12)
 */
function meridiem(hour, minute, isLower) {
    if (hour < 4) {
        return 'མཚན་མོ';
    } else if (hour < 10) {
        return 'ཞོགས་ཀས';
    } else if (hour < 17) {
        return 'ཉིན་གུང';
    } else if (hour < 20) {
        return 'དགོང་དག';
    } else {
        return 'མཚན་མོ';
    }
}

/**
 * @param {int} hour
 * @param {string} meridiem
 * @returns {int | undefined}
 * @requires 1 <= hour && hour <= 12
 * @requires meridiem === 'མཚན་མོ' || meridiem === 'ཞོགས་ཀས' || meridiem === 'ཉིན་གུང' || meridiem === 'དགོང་དག'
 * @ensures sameHour: result !== undefined && 0 <= result && result <= 23 && result % 12 === hour % 12
 * @ensures implies(meridiem === 'མཚན་མོ' && ((hour % 12 >= 0 && hour % 12 <= 3) || (hour % 12 >= 8 && hour % 12 <= 11)), result !== undefined && ((result >= 0 && result <= 3) || (result >= 20 && result <= 23)))
 * @ensures implies(meridiem === 'ཞོགས་ཀས' && ((hour % 12 >= 4 && hour % 12 <= 9)), result !== undefined && ((result >= 4 && result <= 9)))
 * @ensures implies(meridiem === 'ཉིན་གུང' && ((hour % 12 >= 0 && hour % 12 <= 4) || (hour % 12 >= 10 && hour % 12 <= 11)), result !== undefined && ((result >= 10 && result <= 16)))
 * @ensures implies(meridiem === 'དགོང་དག' && ((hour % 12 >= 5 && hour % 12 <= 7)), result !== undefined && ((result >= 17 && result <= 19)))
 */
function meridiemHour(hour, meridiem) {
    if (hour === 12) {
        hour = 0;
    }
    if (
        (meridiem === 'མཚན་མོ' && hour >= 4) ||
        (meridiem === 'ཉིན་གུང' && hour < 5) ||
        meridiem === 'དགོང་དག'
    ) {
        return hour + 12;
    } else {
        return hour;
    }
}

/**
 * @param {string} match
 * @returns {string}
 * @requires match === '༠' || match === '༡' || match === '༢' || match === '༣' || match === '༤' || match === '༥' || match === '༦' || match === '༧' || match === '༨' || match === '༩'
 * @ensures roundTrip: symbolMap[result] === match
 */
function toAsciiDigit(match) {
    return numberMap[match];
}

/**
 * @param {string} match
 * @returns {string}
 * @requires match === '0' || match === '1' || match === '2' || match === '3' || match === '4' || match === '5' || match === '6' || match === '7' || match === '8' || match === '9'
 * @ensures roundTrip: numberMap[result] === match
 */
function toLocalDigit(match) {
    return symbolMap[match];
}

export default moment.defineLocale('bo', {
    months: 'ཟླ་བ་དང་པོ_ཟླ་བ་གཉིས་པ_ཟླ་བ་གསུམ་པ_ཟླ་བ་བཞི་པ_ཟླ་བ་ལྔ་པ_ཟླ་བ་དྲུག་པ_ཟླ་བ་བདུན་པ_ཟླ་བ་བརྒྱད་པ_ཟླ་བ་དགུ་པ_ཟླ་བ་བཅུ་པ_ཟླ་བ་བཅུ་གཅིག་པ_ཟླ་བ་བཅུ་གཉིས་པ'.split(
        '_'
    ),
    monthsShort:
        'ཟླ་1_ཟླ་2_ཟླ་3_ཟླ་4_ཟླ་5_ཟླ་6_ཟླ་7_ཟླ་8_ཟླ་9_ཟླ་10_ཟླ་11_ཟླ་12'.split(
            '_'
        ),
    monthsShortRegex: /^(ཟླ་\d{1,2})/,
    monthsParseExact: true,
    weekdays:
        'གཟའ་ཉི་མ་_གཟའ་ཟླ་བ་_གཟའ་མིག་དམར་_གཟའ་ལྷག་པ་_གཟའ་ཕུར་བུ_གཟའ་པ་སངས་_གཟའ་སྤེན་པ་'.split(
            '_'
        ),
    weekdaysShort: 'ཉི་མ་_ཟླ་བ་_མིག་དམར་_ལྷག་པ་_ཕུར་བུ_པ་སངས་_སྤེན་པ་'.split(
        '_'
    ),
    weekdaysMin: 'ཉི_ཟླ_མིག_ལྷག_ཕུར_སངས_སྤེན'.split('_'),
    longDateFormat: {
        LT: 'A h:mm',
        LTS: 'A h:mm:ss',
        L: 'DD/MM/YYYY',
        LL: 'D MMMM YYYY',
        LLL: 'D MMMM YYYY, A h:mm',
        LLLL: 'dddd, D MMMM YYYY, A h:mm',
    },
    calendar: {
        sameDay: '[དི་རིང] LT',
        nextDay: '[སང་ཉིན] LT',
        nextWeek: '[བདུན་ཕྲག་རྗེས་མ], LT',
        lastDay: '[ཁ་སང] LT',
        lastWeek: '[བདུན་ཕྲག་མཐའ་མ] dddd, LT',
        sameElse: 'L',
    },
    relativeTime: {
        future: '%s ལ་',
        past: '%s སྔན་ལ',
        s: 'ལམ་སང',
        ss: '%d སྐར་ཆ།',
        m: 'སྐར་མ་གཅིག',
        mm: '%d སྐར་མ',
        h: 'ཆུ་ཚོད་གཅིག',
        hh: '%d ཆུ་ཚོད',
        d: 'ཉིན་གཅིག',
        dd: '%d ཉིན་',
        M: 'ཟླ་བ་གཅིག',
        MM: '%d ཟླ་བ',
        y: 'ལོ་གཅིག',
        yy: '%d ལོ',
    },
    preparse: function (string) {
        return string.replace(/[༡༢༣༤༥༦༧༨༩༠]/g, toAsciiDigit);
    },
    postformat: function (string) {
        return string.replace(/\d/g, toLocalDigit);
    },
    meridiemParse: /མཚན་མོ|ཞོགས་ཀས|ཉིན་གུང|དགོང་དག|མཚན་མོ/,
    meridiemHour: meridiemHour,
    meridiem: meridiem,
    week: {
        dow: 0, // Sunday is the first day of the week.
        doy: 6, // The week that contains Jan 6th is the first week of the year.
    },
});
