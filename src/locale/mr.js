//! moment.js locale configuration
//! locale : Marathi [mr]
//! author : Harshad Kale : https://github.com/kalehv
//! author : Vivek Athalye : https://github.com/vnathalye

import moment from '../moment';

/** @type {Record<string, string>} */
const symbolMap = {
        1: '१',
        2: '२',
        3: '३',
        4: '४',
        5: '५',
        6: '६',
        7: '७',
        8: '८',
        9: '९',
        0: '०',
    },
    /** @type {Record<string, string>} */
    numberMap = {
        '१': '1',
        '२': '2',
        '३': '3',
        '४': '4',
        '५': '5',
        '६': '6',
        '७': '7',
        '८': '8',
        '९': '9',
        '०': '0',
    };

/**
 * @param {int} number
 * @param {boolean} withoutSuffix
 * @param {string} string
 * @param {boolean} isFuture
 * @returns {string}
 * @requires 0 <= number
 * @ensures ss: implies(string === 'ss' && withoutSuffix, result === String(number) + ' सेकंद')
 * @ensures ssOblique: implies(string === 'ss' && !withoutSuffix, result === String(number) + ' सेकंदां')
 * @ensures mm: implies(string === 'mm' && withoutSuffix, result === String(number) + ' मिनिटे')
 * @ensures hh: implies(string === 'hh' && withoutSuffix, result === String(number) + ' तास')
 * @ensures hhOblique: implies(string === 'hh' && !withoutSuffix, result === String(number) + ' तासां')
 * @ensures dd: implies(string === 'dd' && withoutSuffix, result === String(number) + ' दिवस')
 * @ensures ddOblique: implies(string === 'dd' && !withoutSuffix, result === String(number) + ' दिवसां')
 * @ensures MM: implies(string === 'MM' && withoutSuffix, result === String(number) + ' महिने')
 * @ensures MMOblique: implies(string === 'MM' && !withoutSuffix, result === String(number) + ' महिन्यां')
 * @ensures yy: implies(string === 'yy' && withoutSuffix, result === String(number) + ' वर्षे')
 * @ensures yyOblique: implies(string === 'yy' && !withoutSuffix, result === String(number) + ' वर्षां')
 */
function relativeTimeMr(number, withoutSuffix, string, isFuture) {
    var output = '';
    if (withoutSuffix) {
        switch (string) {
            case 's':
                output = 'काही सेकंद';
                break;
            case 'ss':
                output = '%d सेकंद';
                break;
            case 'm':
                output = 'एक मिनिट';
                break;
            case 'mm':
                output = '%d मिनिटे';
                break;
            case 'h':
                output = 'एक तास';
                break;
            case 'hh':
                output = '%d तास';
                break;
            case 'd':
                output = 'एक दिवस';
                break;
            case 'dd':
                output = '%d दिवस';
                break;
            case 'M':
                output = 'एक महिना';
                break;
            case 'MM':
                output = '%d महिने';
                break;
            case 'y':
                output = 'एक वर्ष';
                break;
            case 'yy':
                output = '%d वर्षे';
                break;
        }
    } else {
        switch (string) {
            case 's':
                output = 'काही सेकंदां';
                break;
            case 'ss':
                output = '%d सेकंदां';
                break;
            case 'm':
                output = 'एका मिनिटा';
                break;
            case 'mm':
                output = '%d मिनिटां';
                break;
            case 'h':
                output = 'एका तासा';
                break;
            case 'hh':
                output = '%d तासां';
                break;
            case 'd':
                output = 'एका दिवसा';
                break;
            case 'dd':
                output = '%d दिवसां';
                break;
            case 'M':
                output = 'एका महिन्या';
                break;
            case 'MM':
                output = '%d महिन्यां';
                break;
            case 'y':
                output = 'एका वर्षा';
                break;
            case 'yy':
                output = '%d वर्षां';
                break;
        }
    }
    return output.replace(/%d/i, String(number));
}

/**
 * @param {int} hour
 * @param {int} minute
 * @param {boolean} isLower
 * @returns {string}
 * @requires 0 <= hour && hour <= 23 && 0 <= minute && minute <= 59
 * @ensures known: result === 'पहाटे' || result === 'सकाळी' || result === 'दुपारी' || result === 'सायंकाळी' || result === 'रात्री'
 * @ensures implies(result === 'पहाटे', hour < 12)
 * @ensures implies(result === 'सकाळी', hour < 12)
 * @ensures implies(result === 'दुपारी', hour >= 12)
 * @ensures implies(result === 'सायंकाळी', hour >= 12)
 * @ensures implies(result === 'रात्री', hour >= 12)
 */
function meridiem(hour, minute, isLower) {
    if (hour >= 0 && hour < 6) {
        return 'पहाटे';
    } else if (hour < 12) {
        return 'सकाळी';
    } else if (hour < 17) {
        return 'दुपारी';
    } else if (hour < 20) {
        return 'सायंकाळी';
    } else {
        return 'रात्री';
    }
}

/**
 * @param {int} hour
 * @param {string} meridiem
 * @returns {int | undefined}
 * @requires 0 <= hour && hour <= 23
 * @requires meridiem === 'पहाटे' || meridiem === 'सकाळी' || meridiem === 'दुपारी' || meridiem === 'सायंकाळी' || meridiem === 'रात्री'
 * @ensures sameHour: result !== undefined && 0 <= result && result <= 23 && result % 12 === hour % 12
 * @ensures implies(hour <= 12 && meridiem === 'पहाटे' && ((hour % 12 >= 0 && hour % 12 <= 5)), result !== undefined && ((result >= 0 && result <= 5)))
 * @ensures implies(hour <= 12 && meridiem === 'सकाळी' && ((hour % 12 >= 6 && hour % 12 <= 11)), result !== undefined && ((result >= 6 && result <= 11)))
 * @ensures implies(hour <= 12 && meridiem === 'दुपारी' && ((hour % 12 >= 0 && hour % 12 <= 4)), result !== undefined && ((result >= 12 && result <= 16)))
 * @ensures implies(hour <= 12 && meridiem === 'सायंकाळी' && ((hour % 12 >= 5 && hour % 12 <= 7)), result !== undefined && ((result >= 17 && result <= 19)))
 * @ensures implies(hour <= 12 && meridiem === 'रात्री' && ((hour % 12 >= 8 && hour % 12 <= 11)), result !== undefined && ((result >= 20 && result <= 23)))
 */
function meridiemHour(hour, meridiem) {
    if (hour === 12) {
        hour = 0;
    }
    if (meridiem === 'पहाटे' || meridiem === 'सकाळी') {
        return hour;
    } else if (
        meridiem === 'दुपारी' ||
        meridiem === 'सायंकाळी' ||
        meridiem === 'रात्री'
    ) {
        return hour >= 12 ? hour : hour + 12;
    }
}

/**
 * @param {string} match
 * @returns {string}
 * @requires match === '०' || match === '१' || match === '२' || match === '३' || match === '४' || match === '५' || match === '६' || match === '७' || match === '८' || match === '९'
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

export default moment.defineLocale('mr', {
    months: 'जानेवारी_फेब्रुवारी_मार्च_एप्रिल_मे_जून_जुलै_ऑगस्ट_सप्टेंबर_ऑक्टोबर_नोव्हेंबर_डिसेंबर'.split(
        '_'
    ),
    monthsShort:
        'जाने._फेब्रु._मार्च._एप्रि._मे._जून._जुलै._ऑग._सप्टें._ऑक्टो._नोव्हें._डिसें.'.split(
            '_'
        ),
    monthsParseExact: true,
    weekdays: 'रविवार_सोमवार_मंगळवार_बुधवार_गुरूवार_शुक्रवार_शनिवार'.split('_'),
    weekdaysShort: 'रवि_सोम_मंगळ_बुध_गुरू_शुक्र_शनि'.split('_'),
    weekdaysMin: 'र_सो_मं_बु_गु_शु_श'.split('_'),
    longDateFormat: {
        LT: 'A h:mm वाजता',
        LTS: 'A h:mm:ss वाजता',
        L: 'DD/MM/YYYY',
        LL: 'D MMMM YYYY',
        LLL: 'D MMMM YYYY, A h:mm वाजता',
        LLLL: 'dddd, D MMMM YYYY, A h:mm वाजता',
    },
    calendar: {
        sameDay: '[आज] LT',
        nextDay: '[उद्या] LT',
        nextWeek: 'dddd, LT',
        lastDay: '[काल] LT',
        lastWeek: '[मागील] dddd, LT',
        sameElse: 'L',
    },
    relativeTime: {
        future: '%sमध्ये',
        past: '%sपूर्वी',
        s: relativeTimeMr,
        ss: relativeTimeMr,
        m: relativeTimeMr,
        mm: relativeTimeMr,
        h: relativeTimeMr,
        hh: relativeTimeMr,
        d: relativeTimeMr,
        dd: relativeTimeMr,
        M: relativeTimeMr,
        MM: relativeTimeMr,
        y: relativeTimeMr,
        yy: relativeTimeMr,
    },
    preparse: function (string) {
        return string.replace(/[१२३४५६७८९०]/g, toAsciiDigit);
    },
    postformat: function (string) {
        return string.replace(/\d/g, toLocalDigit);
    },
    meridiemParse: /पहाटे|सकाळी|दुपारी|सायंकाळी|रात्री/,
    meridiemHour: meridiemHour,
    meridiem: meridiem,
    week: {
        dow: 0, // Sunday is the first day of the week.
        doy: 6, // The week that contains Jan 6th is the first week of the year.
    },
});
