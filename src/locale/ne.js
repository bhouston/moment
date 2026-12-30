//! moment.js locale configuration
//! locale : Nepalese [ne]
//! author : suvash : https://github.com/suvash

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
 * @param {int} hour
 * @param {int} minute
 * @param {boolean} isLower
 * @returns {string}
 * @requires 0 <= hour && hour <= 23 && 0 <= minute && minute <= 59
 * @ensures known: result === 'राति' || result === 'बिहान' || result === 'दिउँसो' || result === 'साँझ'
 * @ensures implies(result === 'राति', (hour < 4 || hour >= 16))
 * @ensures implies(result === 'बिहान', hour < 12)
 * @ensures implies(result === 'दिउँसो', (hour >= 10 && hour < 22))
 * @ensures implies(result === 'साँझ', hour >= 12)
 */
function meridiem(hour, minute, isLower) {
    if (hour < 3) {
        return 'राति';
    } else if (hour < 12) {
        return 'बिहान';
    } else if (hour < 16) {
        return 'दिउँसो';
    } else if (hour < 20) {
        return 'साँझ';
    } else {
        return 'राति';
    }
}

/**
 * @param {int} hour
 * @param {string} meridiem
 * @returns {int | undefined}
 * @requires 1 <= hour && hour <= 12
 * @requires meridiem === 'राति' || meridiem === 'बिहान' || meridiem === 'दिउँसो' || meridiem === 'साँझ'
 * @ensures sameHour: result !== undefined && 0 <= result && result <= 23 && result % 12 === hour % 12
 * @ensures implies(meridiem === 'राति' && ((hour % 12 >= 0 && hour % 12 <= 2) || (hour % 12 >= 8 && hour % 12 <= 11)), result !== undefined && ((result >= 0 && result <= 2) || (result >= 20 && result <= 23)))
 * @ensures implies(meridiem === 'बिहान' && ((hour % 12 >= 3 && hour % 12 <= 11)), result !== undefined && ((result >= 3 && result <= 11)))
 * @ensures implies(meridiem === 'दिउँसो' && ((hour % 12 >= 0 && hour % 12 <= 3)), result !== undefined && ((result >= 12 && result <= 15)))
 * @ensures implies(meridiem === 'साँझ' && ((hour % 12 >= 4 && hour % 12 <= 7)), result !== undefined && ((result >= 16 && result <= 19)))
 */
function meridiemHour(hour, meridiem) {
    if (hour === 12) {
        hour = 0;
    }
    if (meridiem === 'राति') {
        return hour < 4 ? hour : hour + 12;
    } else if (meridiem === 'बिहान') {
        return hour;
    } else if (meridiem === 'दिउँसो') {
        return hour >= 10 ? hour : hour + 12;
    } else if (meridiem === 'साँझ') {
        return hour + 12;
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

export default moment.defineLocale('ne', {
    months: 'जनवरी_फेब्रुवरी_मार्च_अप्रिल_मई_जुन_जुलाई_अगष्ट_सेप्टेम्बर_अक्टोबर_नोभेम्बर_डिसेम्बर'.split(
        '_'
    ),
    monthsShort:
        'जन._फेब्रु._मार्च_अप्रि._मई_जुन_जुलाई._अग._सेप्ट._अक्टो._नोभे._डिसे.'.split(
            '_'
        ),
    monthsParseExact: true,
    weekdays: 'आइतबार_सोमबार_मङ्गलबार_बुधबार_बिहिबार_शुक्रबार_शनिबार'.split(
        '_'
    ),
    weekdaysShort: 'आइत._सोम._मङ्गल._बुध._बिहि._शुक्र._शनि.'.split('_'),
    weekdaysMin: 'आ._सो._मं._बु._बि._शु._श.'.split('_'),
    weekdaysParseExact: true,
    longDateFormat: {
        LT: 'Aको h:mm बजे',
        LTS: 'Aको h:mm:ss बजे',
        L: 'DD/MM/YYYY',
        LL: 'D MMMM YYYY',
        LLL: 'D MMMM YYYY, Aको h:mm बजे',
        LLLL: 'dddd, D MMMM YYYY, Aको h:mm बजे',
    },
    preparse: function (string) {
        return string.replace(/[१२३४५६७८९०]/g, toAsciiDigit);
    },
    postformat: function (string) {
        return string.replace(/\d/g, toLocalDigit);
    },
    meridiemParse: /राति|बिहान|दिउँसो|साँझ/,
    meridiemHour: meridiemHour,
    meridiem: meridiem,
    calendar: {
        sameDay: '[आज] LT',
        nextDay: '[भोलि] LT',
        nextWeek: '[आउँदो] dddd[,] LT',
        lastDay: '[हिजो] LT',
        lastWeek: '[गएको] dddd[,] LT',
        sameElse: 'L',
    },
    relativeTime: {
        future: '%sमा',
        past: '%s अगाडि',
        s: 'केही क्षण',
        ss: '%d सेकेण्ड',
        m: 'एक मिनेट',
        mm: '%d मिनेट',
        h: 'एक घण्टा',
        hh: '%d घण्टा',
        d: 'एक दिन',
        dd: '%d दिन',
        M: 'एक महिना',
        MM: '%d महिना',
        y: 'एक बर्ष',
        yy: '%d बर्ष',
    },
    week: {
        dow: 0, // Sunday is the first day of the week.
        doy: 6, // The week that contains Jan 6th is the first week of the year.
    },
});
