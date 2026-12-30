//! moment.js locale configuration
//! locale : Tamil [ta]
//! author : Arjunkumar Krishnamoorthy : https://github.com/tk120404

import moment from '../moment';

/** @type {Record<string, string>} */
const symbolMap = {
        1: '௧',
        2: '௨',
        3: '௩',
        4: '௪',
        5: '௫',
        6: '௬',
        7: '௭',
        8: '௮',
        9: '௯',
        0: '௦',
    },
    /** @type {Record<string, string>} */
    numberMap = {
        '௧': '1',
        '௨': '2',
        '௩': '3',
        '௪': '4',
        '௫': '5',
        '௬': '6',
        '௭': '7',
        '௮': '8',
        '௯': '9',
        '௦': '0',
    };

/**
 * @param {int} hour
 * @param {int} minute
 * @param {boolean} isLower
 * @returns {string}
 * @requires 0 <= hour && hour <= 23 && 0 <= minute && minute <= 59
 * @ensures known: result === ' யாமம்' || result === ' வைகறை' || result === ' காலை' || result === ' நண்பகல்' || result === ' எற்பாடு' || result === ' மாலை'
 * @ensures implies(result === ' யாமம்', (hour < 2 || hour >= 14))
 * @ensures implies(result === ' வைகறை', hour < 12)
 * @ensures implies(result === ' காலை', hour < 12)
 * @ensures implies(result === ' நண்பகல்', (hour >= 10 && hour < 22))
 * @ensures implies(result === ' எற்பாடு', hour >= 12)
 * @ensures implies(result === ' மாலை', hour >= 12)
 */
function meridiem(hour, minute, isLower) {
    if (hour < 2) {
        return ' யாமம்';
    } else if (hour < 6) {
        return ' வைகறை'; // வைகறை
    } else if (hour < 10) {
        return ' காலை'; // காலை
    } else if (hour < 14) {
        return ' நண்பகல்'; // நண்பகல்
    } else if (hour < 18) {
        return ' எற்பாடு'; // எற்பாடு
    } else if (hour < 22) {
        return ' மாலை'; // மாலை
    } else {
        return ' யாமம்';
    }
}

/**
 * @param {int} hour
 * @param {string} meridiem
 * @returns {int | undefined}
 * @requires 1 <= hour && hour <= 12
 * @requires meridiem === 'யாமம்' || meridiem === 'வைகறை' || meridiem === 'காலை' || meridiem === 'நண்பகல்' || meridiem === 'எற்பாடு' || meridiem === 'மாலை'
 * @ensures sameHour: result !== undefined && 0 <= result && result <= 23 && result % 12 === hour % 12
 * @ensures implies(meridiem === 'யாமம்' && ((hour % 12 >= 0 && hour % 12 <= 1) || (hour % 12 >= 10 && hour % 12 <= 11)), result !== undefined && ((result >= 0 && result <= 1) || (result >= 22 && result <= 23)))
 * @ensures implies(meridiem === 'வைகறை' && ((hour % 12 >= 2 && hour % 12 <= 5)), result !== undefined && ((result >= 2 && result <= 5)))
 * @ensures implies(meridiem === 'காலை' && ((hour % 12 >= 6 && hour % 12 <= 9)), result !== undefined && ((result >= 6 && result <= 9)))
 * @ensures implies(meridiem === 'நண்பகல்' && ((hour % 12 >= 0 && hour % 12 <= 1) || (hour % 12 >= 10 && hour % 12 <= 11)), result !== undefined && ((result >= 10 && result <= 13)))
 * @ensures implies(meridiem === 'எற்பாடு' && ((hour % 12 >= 2 && hour % 12 <= 5)), result !== undefined && ((result >= 14 && result <= 17)))
 * @ensures implies(meridiem === 'மாலை' && ((hour % 12 >= 6 && hour % 12 <= 9)), result !== undefined && ((result >= 18 && result <= 21)))
 */
function meridiemHour(hour, meridiem) {
    if (hour === 12) {
        hour = 0;
    }
    if (meridiem === 'யாமம்') {
        return hour < 2 ? hour : hour + 12;
    } else if (meridiem === 'வைகறை' || meridiem === 'காலை') {
        return hour;
    } else if (meridiem === 'நண்பகல்') {
        return hour >= 10 ? hour : hour + 12;
    } else {
        return hour + 12;
    }
}

/**
 * @param {string} match
 * @returns {string}
 * @requires match === '௦' || match === '௧' || match === '௨' || match === '௩' || match === '௪' || match === '௫' || match === '௬' || match === '௭' || match === '௮' || match === '௯'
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

/**
 * @param {int} number
 * @returns {string}
 * @requires 0 <= number
 * @ensures suffix: result === String(number) + 'வது'
 */
function ordinal(number) {
    return number + 'வது';
}

export default moment.defineLocale('ta', {
    months: 'ஜனவரி_பிப்ரவரி_மார்ச்_ஏப்ரல்_மே_ஜூன்_ஜூலை_ஆகஸ்ட்_செப்டெம்பர்_அக்டோபர்_நவம்பர்_டிசம்பர்'.split(
        '_'
    ),
    monthsShort:
        'ஜனவரி_பிப்ரவரி_மார்ச்_ஏப்ரல்_மே_ஜூன்_ஜூலை_ஆகஸ்ட்_செப்டெம்பர்_அக்டோபர்_நவம்பர்_டிசம்பர்'.split(
            '_'
        ),
    weekdays:
        'ஞாயிற்றுக்கிழமை_திங்கட்கிழமை_செவ்வாய்கிழமை_புதன்கிழமை_வியாழக்கிழமை_வெள்ளிக்கிழமை_சனிக்கிழமை'.split(
            '_'
        ),
    weekdaysShort: 'ஞாயிறு_திங்கள்_செவ்வாய்_புதன்_வியாழன்_வெள்ளி_சனி'.split(
        '_'
    ),
    weekdaysMin: 'ஞா_தி_செ_பு_வி_வெ_ச'.split('_'),
    longDateFormat: {
        LT: 'HH:mm',
        LTS: 'HH:mm:ss',
        L: 'DD/MM/YYYY',
        LL: 'D MMMM YYYY',
        LLL: 'D MMMM YYYY, HH:mm',
        LLLL: 'dddd, D MMMM YYYY, HH:mm',
    },
    calendar: {
        sameDay: '[இன்று] LT',
        nextDay: '[நாளை] LT',
        nextWeek: 'dddd, LT',
        lastDay: '[நேற்று] LT',
        lastWeek: '[கடந்த வாரம்] dddd, LT',
        sameElse: 'L',
    },
    relativeTime: {
        future: '%s இல்',
        past: '%s முன்',
        s: 'ஒரு சில விநாடிகள்',
        ss: '%d விநாடிகள்',
        m: 'ஒரு நிமிடம்',
        mm: '%d நிமிடங்கள்',
        h: 'ஒரு மணி நேரம்',
        hh: '%d மணி நேரம்',
        d: 'ஒரு நாள்',
        dd: '%d நாட்கள்',
        M: 'ஒரு மாதம்',
        MM: '%d மாதங்கள்',
        y: 'ஒரு வருடம்',
        yy: '%d ஆண்டுகள்',
    },
    dayOfMonthOrdinalParse: /\d{1,2}வது/,
    ordinal: ordinal,
    preparse: function (string) {
        return string.replace(/[௧௨௩௪௫௬௭௮௯௦]/g, toAsciiDigit);
    },
    postformat: function (string) {
        return string.replace(/\d/g, toLocalDigit);
    },
    // refer http://ta.wikipedia.org/s/1er1
    meridiemParse: /யாமம்|வைகறை|காலை|நண்பகல்|எற்பாடு|மாலை/,
    meridiem: meridiem,
    meridiemHour: meridiemHour,
    week: {
        dow: 0, // Sunday is the first day of the week.
        doy: 6, // The week that contains Jan 6th is the first week of the year.
    },
});
