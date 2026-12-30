//! moment.js locale configuration
//! locale : Hindi [hi]
//! author : Mayank Singhal : https://github.com/mayanksinghal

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
    },
    monthsParse = [
        /^जन/i,
        /^फ़र|फर/i,
        /^मार्च/i,
        /^अप्रै/i,
        /^मई/i,
        /^जून/i,
        /^जुल/i,
        /^अग/i,
        /^सितं|सित/i,
        /^अक्टू/i,
        /^नव|नवं/i,
        /^दिसं|दिस/i,
    ],
    shortMonthsParse = [
        /^जन/i,
        /^फ़र/i,
        /^मार्च/i,
        /^अप्रै/i,
        /^मई/i,
        /^जून/i,
        /^जुल/i,
        /^अग/i,
        /^सित/i,
        /^अक्टू/i,
        /^नव/i,
        /^दिस/i,
    ];

/**
 * @param {int} hour
 * @param {int} minute
 * @param {boolean} isLower
 * @returns {string}
 * @requires 0 <= hour && hour <= 23 && 0 <= minute && minute <= 59
 * @ensures known: result === 'रात' || result === 'सुबह' || result === 'दोपहर' || result === 'शाम'
 * @ensures implies(result === 'रात', (hour < 4 || hour >= 16))
 * @ensures implies(result === 'सुबह', hour < 12)
 * @ensures implies(result === 'दोपहर', (hour >= 10 && hour < 22))
 * @ensures implies(result === 'शाम', hour >= 12)
 */
function meridiem(hour, minute, isLower) {
    if (hour < 4) {
        return 'रात';
    } else if (hour < 10) {
        return 'सुबह';
    } else if (hour < 17) {
        return 'दोपहर';
    } else if (hour < 20) {
        return 'शाम';
    } else {
        return 'रात';
    }
}

/**
 * @param {int} hour
 * @param {string} meridiem
 * @returns {int | undefined}
 * @requires 1 <= hour && hour <= 12
 * @requires meridiem === 'रात' || meridiem === 'सुबह' || meridiem === 'दोपहर' || meridiem === 'शाम'
 * @ensures sameHour: result !== undefined && 0 <= result && result <= 23 && result % 12 === hour % 12
 * @ensures implies(meridiem === 'रात' && ((hour % 12 >= 0 && hour % 12 <= 3) || (hour % 12 >= 8 && hour % 12 <= 11)), result !== undefined && ((result >= 0 && result <= 3) || (result >= 20 && result <= 23)))
 * @ensures implies(meridiem === 'सुबह' && ((hour % 12 >= 4 && hour % 12 <= 9)), result !== undefined && ((result >= 4 && result <= 9)))
 * @ensures implies(meridiem === 'दोपहर' && ((hour % 12 >= 0 && hour % 12 <= 4) || (hour % 12 >= 10 && hour % 12 <= 11)), result !== undefined && ((result >= 10 && result <= 16)))
 * @ensures implies(meridiem === 'शाम' && ((hour % 12 >= 5 && hour % 12 <= 7)), result !== undefined && ((result >= 17 && result <= 19)))
 */
function meridiemHour(hour, meridiem) {
    if (hour === 12) {
        hour = 0;
    }
    if (meridiem === 'रात') {
        return hour < 4 ? hour : hour + 12;
    } else if (meridiem === 'सुबह') {
        return hour;
    } else if (meridiem === 'दोपहर') {
        return hour >= 10 ? hour : hour + 12;
    } else if (meridiem === 'शाम') {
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

export default moment.defineLocale('hi', {
    months: {
        format: 'जनवरी_फ़रवरी_मार्च_अप्रैल_मई_जून_जुलाई_अगस्त_सितम्बर_अक्टूबर_नवम्बर_दिसम्बर'.split(
            '_'
        ),
        standalone:
            'जनवरी_फरवरी_मार्च_अप्रैल_मई_जून_जुलाई_अगस्त_सितंबर_अक्टूबर_नवंबर_दिसंबर'.split(
                '_'
            ),
    },
    monthsShort:
        'जन._फ़र._मार्च_अप्रै._मई_जून_जुल._अग._सित._अक्टू._नव._दिस.'.split('_'),
    weekdays: 'रविवार_सोमवार_मंगलवार_बुधवार_गुरूवार_शुक्रवार_शनिवार'.split('_'),
    weekdaysShort: 'रवि_सोम_मंगल_बुध_गुरू_शुक्र_शनि'.split('_'),
    weekdaysMin: 'र_सो_मं_बु_गु_शु_श'.split('_'),
    longDateFormat: {
        LT: 'A h:mm बजे',
        LTS: 'A h:mm:ss बजे',
        L: 'DD/MM/YYYY',
        LL: 'D MMMM YYYY',
        LLL: 'D MMMM YYYY, A h:mm बजे',
        LLLL: 'dddd, D MMMM YYYY, A h:mm बजे',
    },

    monthsParse: monthsParse,
    longMonthsParse: monthsParse,
    shortMonthsParse: shortMonthsParse,

    monthsRegex:
        /^(जनवरी|जन\.?|फ़रवरी|फरवरी|फ़र\.?|मार्च?|अप्रैल|अप्रै\.?|मई?|जून?|जुलाई|जुल\.?|अगस्त|अग\.?|सितम्बर|सितंबर|सित\.?|अक्टूबर|अक्टू\.?|नवम्बर|नवंबर|नव\.?|दिसम्बर|दिसंबर|दिस\.?)/i,

    monthsShortRegex:
        /^(जनवरी|जन\.?|फ़रवरी|फरवरी|फ़र\.?|मार्च?|अप्रैल|अप्रै\.?|मई?|जून?|जुलाई|जुल\.?|अगस्त|अग\.?|सितम्बर|सितंबर|सित\.?|अक्टूबर|अक्टू\.?|नवम्बर|नवंबर|नव\.?|दिसम्बर|दिसंबर|दिस\.?)/i,

    monthsStrictRegex:
        /^(जनवरी?|फ़रवरी|फरवरी?|मार्च?|अप्रैल?|मई?|जून?|जुलाई?|अगस्त?|सितम्बर|सितंबर|सित?\.?|अक्टूबर|अक्टू\.?|नवम्बर|नवंबर?|दिसम्बर|दिसंबर?)/i,

    monthsShortStrictRegex:
        /^(जन\.?|फ़र\.?|मार्च?|अप्रै\.?|मई?|जून?|जुल\.?|अग\.?|सित\.?|अक्टू\.?|नव\.?|दिस\.?)/i,

    calendar: {
        sameDay: '[आज] LT',
        nextDay: '[कल] LT',
        nextWeek: 'dddd, LT',
        lastDay: '[कल] LT',
        lastWeek: '[पिछले] dddd, LT',
        sameElse: 'L',
    },
    relativeTime: {
        future: '%s में',
        past: '%s पहले',
        s: 'कुछ ही क्षण',
        ss: '%d सेकंड',
        m: 'एक मिनट',
        mm: '%d मिनट',
        h: 'एक घंटा',
        hh: '%d घंटे',
        d: 'एक दिन',
        dd: '%d दिन',
        M: 'एक महीने',
        MM: '%d महीने',
        y: 'एक वर्ष',
        yy: '%d वर्ष',
    },
    preparse: function (string) {
        return string.replace(/[१२३४५६७८९०]/g, toAsciiDigit);
    },
    postformat: function (string) {
        return string.replace(/\d/g, toLocalDigit);
    },
    // Hindi notation for meridiems are quite fuzzy in practice. While there exists
    // a rigid notion of a 'Pahar' it is not used as rigidly in modern Hindi.
    meridiemParse: /रात|सुबह|दोपहर|शाम/,
    meridiemHour: meridiemHour,
    meridiem: meridiem,
    week: {
        dow: 0, // Sunday is the first day of the week.
        doy: 6, // The week that contains Jan 6th is the first week of the year.
    },
});
