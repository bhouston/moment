//! moment.js locale configuration
//! locale : Talossan [tzl]
//! author : Robin van der Vliet : https://github.com/robin0van0der0v
//! author : Iustì Canun

import moment from '../moment';

// After the year there should be a slash and the amount of years since December 26, 1979 in Roman numerals.
// This is currently too difficult (maybe even impossible) to add.
function meridiem(hours, minutes, isLower) {
    if (hours > 11) {
        return isLower ? "d'o" : "D'O";
    } else {
        return isLower ? "d'a" : "D'A";
    }
}

function isPM(input) {
    return "d'o" === input.toLowerCase();
}

export default moment.defineLocale('tzl', {
    months: 'Januar_Fevraglh_Març_Avrïu_Mai_Gün_Julia_Guscht_Setemvar_Listopäts_Noemvar_Zecemvar'.split(
        '_'
    ),
    monthsShort: 'Jan_Fev_Mar_Avr_Mai_Gün_Jul_Gus_Set_Lis_Noe_Zec'.split('_'),
    weekdays: 'Súladi_Lúneçi_Maitzi_Márcuri_Xhúadi_Viénerçi_Sáturi'.split('_'),
    weekdaysShort: 'Súl_Lún_Mai_Már_Xhú_Vié_Sát'.split('_'),
    weekdaysMin: 'Sú_Lú_Ma_Má_Xh_Vi_Sá'.split('_'),
    longDateFormat: {
        LT: 'HH.mm',
        LTS: 'HH.mm.ss',
        L: 'DD.MM.YYYY',
        LL: 'D. MMMM [dallas] YYYY',
        LLL: 'D. MMMM [dallas] YYYY HH.mm',
        LLLL: 'dddd, [li] D. MMMM [dallas] YYYY HH.mm',
    },
    meridiemParse: /d\'o|d\'a/i,
    isPM: isPM,
    meridiem: meridiem,
    calendar: {
        sameDay: '[oxhi à] LT',
        nextDay: '[demà à] LT',
        nextWeek: 'dddd [à] LT',
        lastDay: '[ieiri à] LT',
        lastWeek: '[sür el] dddd [lasteu à] LT',
        sameElse: 'L',
    },
    relativeTime: {
        future: 'osprei %s',
        past: 'ja%s',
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
    dayOfMonthOrdinalParse: /\d{1,2}\./,
    ordinal: '%d.',
    week: {
        dow: 1, // Monday is the first day of the week.
        doy: 4, // The week that contains Jan 4th is the first week of the year.
    },
});

const relativeForms = {
        s: 'viensas secunds',
        ss: '%d secunds',
        m: "'n míut",
        mm: '%d míuts',
        h: "'n þora",
        hh: '%d þoras',
        d: "'n ziua",
        dd: '%d ziuas',
        M: "'n mes",
        MM: '%d mesen',
        y: "'n ar",
        yy: '%d ars',
    },
    caseForms = {
        s: "'iensas secunds",
        ss: '%d secunds',
        m: "'iens míut",
        mm: '%d míuts',
        h: "'iensa þora",
        hh: '%d þoras',
        d: "'iensa ziua",
        dd: '%d ziuas',
        M: "'iens mes",
        MM: '%d mesen',
        y: "'iens ar",
        yy: '%d ars',
    };

function processRelativeTime(number, withoutSuffix, key, isFuture) {
    var format =
        isFuture || withoutSuffix ? relativeForms[key] : caseForms[key];

    return format.replace('%d', String(number));
}
