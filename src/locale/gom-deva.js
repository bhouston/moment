//! moment.js locale configuration
//! locale : Konkani Devanagari script [gom-deva]
//! author : The Discoverer : https://github.com/WikiDiscoverer

import moment from '../moment';

/** @type {Record<string, string>} */
const relativeForms = {
        s: 'थोडया सॅकंडांनी',
        ss: '%d सॅकंडांनी',
        m: 'एका मिणटान',
        mm: '%d मिणटांनी',
        h: 'एका वरान',
        hh: '%d वरांनी',
        d: 'एका दिसान',
        dd: '%d दिसांनी',
        M: 'एका म्हयन्यान',
        MM: '%d म्हयन्यानी',
        y: 'एका वर्सान',
        yy: '%d वर्सांनी',
    },
    /** @type {Record<string, string>} */
    caseForms = {
        s: 'थोडे सॅकंड',
        ss: '%d सॅकंड',
        m: 'एक मिनूट',
        mm: '%d मिणटां',
        h: 'एक वर',
        hh: '%d वरां',
        d: 'एक दीस',
        dd: '%d दीस',
        M: 'एक म्हयनो',
        MM: '%d म्हयने',
        y: 'एक वर्स',
        yy: '%d वर्सां',
    };

/**
 * @param {int} number
 * @param {boolean} withoutSuffix
 * @param {string} key
 * @param {boolean} isFuture
 * @returns {string}
 * @requires 0 <= number
 * @requires key === 's' || key === 'ss' || key === 'm' || key === 'mm' || key === 'h' || key === 'hh' || key === 'd' || key === 'dd' || key === 'M' || key === 'MM' || key === 'y' || key === 'yy'
 * @ensures d: implies(key === 'd', result === (isFuture ? 'एका दिसान' : 'एक दीस'))
 * @ensures ss: implies(key === 'ss' && isFuture, result === String(number) + ' सॅकंडांनी')
 * @ensures ssCase: implies(key === 'ss' && !isFuture, result === String(number) + ' सॅकंड')
 * @ensures mm: implies(key === 'mm' && isFuture, result === String(number) + ' मिणटांनी')
 * @ensures mmCase: implies(key === 'mm' && !isFuture, result === String(number) + ' मिणटां')
 * @ensures hh: implies(key === 'hh' && isFuture, result === String(number) + ' वरांनी')
 * @ensures hhCase: implies(key === 'hh' && !isFuture, result === String(number) + ' वरां')
 * @ensures dd: implies(key === 'dd' && isFuture, result === String(number) + ' दिसांनी')
 * @ensures ddCase: implies(key === 'dd' && !isFuture, result === String(number) + ' दीस')
 * @ensures MM: implies(key === 'MM' && isFuture, result === String(number) + ' म्हयन्यानी')
 * @ensures MMCase: implies(key === 'MM' && !isFuture, result === String(number) + ' म्हयने')
 * @ensures yy: implies(key === 'yy' && isFuture, result === String(number) + ' वर्सांनी')
 * @ensures yyCase: implies(key === 'yy' && !isFuture, result === String(number) + ' वर्सां')
 */
function processRelativeTime(number, withoutSuffix, key, isFuture) {
    var format = isFuture ? relativeForms[key] : caseForms[key];

    return format.replace('%d', String(number));
}

/**
 * @param {int} hour
 * @param {int} minute
 * @param {boolean} isLower
 * @returns {string}
 * @requires 0 <= hour && hour <= 23 && 0 <= minute && minute <= 59
 * @ensures known: result === 'राती' || result === 'सकाळीं' || result === 'दनपारां' || result === 'सांजे'
 * @ensures implies(result === 'राती', (hour < 4 || hour >= 16))
 * @ensures implies(result === 'सकाळीं', hour < 12)
 * @ensures implies(result === 'दनपारां', hour >= 12)
 * @ensures implies(result === 'सांजे', hour >= 12)
 */
function meridiem(hour, minute, isLower) {
    if (hour < 4) {
        return 'राती';
    } else if (hour < 12) {
        return 'सकाळीं';
    } else if (hour < 16) {
        return 'दनपारां';
    } else if (hour < 20) {
        return 'सांजे';
    } else {
        return 'राती';
    }
}

/**
 * @param {int} hour
 * @param {string} meridiem
 * @returns {int | undefined}
 * @requires 1 <= hour && hour <= 12
 * @requires meridiem === 'राती' || meridiem === 'सकाळीं' || meridiem === 'दनपारां' || meridiem === 'सांजे'
 * @ensures sameHour: result !== undefined && 0 <= result && result <= 23 && result % 12 === hour % 12
 * @ensures implies(meridiem === 'राती' && ((hour % 12 >= 0 && hour % 12 <= 3) || (hour % 12 >= 8 && hour % 12 <= 11)), result !== undefined && ((result >= 0 && result <= 3) || (result >= 20 && result <= 23)))
 * @ensures implies(meridiem === 'सकाळीं' && ((hour % 12 >= 4 && hour % 12 <= 11)), result !== undefined && ((result >= 4 && result <= 11)))
 * @ensures implies(meridiem === 'दनपारां' && ((hour % 12 >= 0 && hour % 12 <= 3)), result !== undefined && ((result >= 12 && result <= 15)))
 * @ensures implies(meridiem === 'सांजे' && ((hour % 12 >= 4 && hour % 12 <= 7)), result !== undefined && ((result >= 16 && result <= 19)))
 */
function meridiemHour(hour, meridiem) {
    if (hour === 12) {
        hour = 0;
    }
    if (meridiem === 'राती') {
        return hour < 4 ? hour : hour + 12;
    } else if (meridiem === 'सकाळीं') {
        return hour;
    } else if (meridiem === 'दनपारां') {
        return hour > 12 ? hour : hour + 12;
    } else if (meridiem === 'सांजे') {
        return hour + 12;
    }
}

/**
 * @param {int} number
 * @param {string} period
 * @returns {string | number}
 * @requires 0 <= number
 * @ensures date: implies(period === 'D', result === String(number) + 'वेर')
 * @ensures plain: implies(period !== 'D', result === number)
 */
function ordinal(number, period) {
    switch (period) {
        // the ordinal 'वेर' only applies to day of the month
        case 'D':
            return number + 'वेर';
        default:
        case 'M':
        case 'Q':
        case 'DDD':
        case 'd':
        case 'w':
        case 'W':
            return number;
    }
}

export default moment.defineLocale('gom-deva', {
    months: {
        standalone:
            'जानेवारी_फेब्रुवारी_मार्च_एप्रील_मे_जून_जुलय_ऑगस्ट_सप्टेंबर_ऑक्टोबर_नोव्हेंबर_डिसेंबर'.split(
                '_'
            ),
        format: 'जानेवारीच्या_फेब्रुवारीच्या_मार्चाच्या_एप्रीलाच्या_मेयाच्या_जूनाच्या_जुलयाच्या_ऑगस्टाच्या_सप्टेंबराच्या_ऑक्टोबराच्या_नोव्हेंबराच्या_डिसेंबराच्या'.split(
            '_'
        ),
        isFormat: /MMMM(\s)+D[oD]?/,
    },
    monthsShort:
        'जाने._फेब्रु._मार्च_एप्री._मे_जून_जुल._ऑग._सप्टें._ऑक्टो._नोव्हें._डिसें.'.split(
            '_'
        ),
    monthsParseExact: true,
    weekdays: 'आयतार_सोमार_मंगळार_बुधवार_बिरेस्तार_सुक्रार_शेनवार'.split('_'),
    weekdaysShort: 'आयत._सोम._मंगळ._बुध._ब्रेस्त._सुक्र._शेन.'.split('_'),
    weekdaysMin: 'आ_सो_मं_बु_ब्रे_सु_शे'.split('_'),
    weekdaysParseExact: true,
    longDateFormat: {
        LT: 'A h:mm [वाजतां]',
        LTS: 'A h:mm:ss [वाजतां]',
        L: 'DD-MM-YYYY',
        LL: 'D MMMM YYYY',
        LLL: 'D MMMM YYYY A h:mm [वाजतां]',
        LLLL: 'dddd, MMMM Do, YYYY, A h:mm [वाजतां]',
        llll: 'ddd, D MMM YYYY, A h:mm [वाजतां]',
    },
    calendar: {
        sameDay: '[आयज] LT',
        nextDay: '[फाल्यां] LT',
        nextWeek: '[फुडलो] dddd[,] LT',
        lastDay: '[काल] LT',
        lastWeek: '[फाटलो] dddd[,] LT',
        sameElse: 'L',
    },
    relativeTime: {
        future: '%s',
        past: '%s आदीं',
        s: processRelativeTime,
        ss: processRelativeTime,
        m: processRelativeTime,
        mm: processRelativeTime,
        h: processRelativeTime,
        hh: processRelativeTime,
        d: processRelativeTime,
        dd: processRelativeTime,
        M: processRelativeTime,
        MM: processRelativeTime,
        y: processRelativeTime,
        yy: processRelativeTime,
    },
    dayOfMonthOrdinalParse: /\d{1,2}(वेर)/,
    ordinal: ordinal,
    week: {
        dow: 0, // Sunday is the first day of the week
        doy: 3, // The week that contains Jan 4th is the first week of the year (7 + 0 - 4)
    },
    meridiemParse: /राती|सकाळीं|दनपारां|सांजे/,
    meridiemHour: meridiemHour,
    meridiem: meridiem,
});
