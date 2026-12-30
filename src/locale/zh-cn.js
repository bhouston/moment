//! moment.js locale configuration
//! locale : Chinese (China) [zh-cn]
//! author : suupic : https://github.com/suupic
//! author : Zeno Zeng : https://github.com/zenozeng
//! author : uu109 : https://github.com/uu109

import moment from '../moment';

/**
 * @param {int} hour
 * @param {int} minute
 * @param {boolean} isLower
 * @returns {string}
 * @requires 0 <= hour && hour <= 23 && 0 <= minute && minute <= 59
 * @ensures known: result === '凌晨' || result === '早上' || result === '上午' || result === '中午' || result === '下午' || result === '晚上'
 * @ensures implies(result === '凌晨', hour < 12)
 * @ensures implies(result === '早上', hour < 12)
 * @ensures implies(result === '上午', hour < 12)
 * @ensures implies(result === '中午', (hour >= 11 && hour < 23))
 * @ensures implies(result === '下午', hour >= 12)
 * @ensures implies(result === '晚上', hour >= 12)
 */
function meridiem(hour, minute, isLower) {
    var hm = hour * 100 + minute;
    if (hm < 600) {
        return '凌晨';
    } else if (hm < 900) {
        return '早上';
    } else if (hm < 1130) {
        return '上午';
    } else if (hm < 1230) {
        return '中午';
    } else if (hm < 1800) {
        return '下午';
    } else {
        return '晚上';
    }
}

/**
 * @param {int} hour
 * @param {string} meridiem
 * @returns {int | undefined}
 * @requires 1 <= hour && hour <= 12
 * @requires meridiem === '凌晨' || meridiem === '早上' || meridiem === '上午' || meridiem === '中午' || meridiem === '下午' || meridiem === '晚上'
 * @ensures sameHour: result !== undefined && 0 <= result && result <= 23 && result % 12 === hour % 12
 * @ensures implies(meridiem === '凌晨' && ((hour % 12 >= 0 && hour % 12 <= 5)), result !== undefined && ((result >= 0 && result <= 5)))
 * @ensures implies(meridiem === '早上' && ((hour % 12 >= 6 && hour % 12 <= 8)), result !== undefined && ((result >= 6 && result <= 8)))
 * @ensures implies(meridiem === '上午' && ((hour % 12 >= 9 && hour % 12 <= 11)), result !== undefined && ((result >= 9 && result <= 11)))
 * @ensures implies(meridiem === '中午' && (hour % 12 === 0 || hour % 12 === 11), result !== undefined && ((result >= 11 && result <= 12)))
 * @ensures implies(meridiem === '下午' && ((hour % 12 >= 0 && hour % 12 <= 5)), result !== undefined && ((result >= 12 && result <= 17)))
 * @ensures implies(meridiem === '晚上' && ((hour % 12 >= 6 && hour % 12 <= 11)), result !== undefined && ((result >= 18 && result <= 23)))
 */
function meridiemHour(hour, meridiem) {
    if (hour === 12) {
        hour = 0;
    }
    if (meridiem === '凌晨' || meridiem === '早上' || meridiem === '上午') {
        return hour;
    } else if (meridiem === '下午' || meridiem === '晚上') {
        return hour + 12;
    } else {
        // '中午'
        return hour >= 11 ? hour : hour + 12;
    }
}

/**
 * @param {int} number
 * @param {string} period
 * @returns {string | number}
 * @requires 0 <= number
 * @ensures day: implies(period === 'd' || period === 'D' || period === 'DDD', result === String(number) + '日')
 * @ensures month: implies(period === 'M', result === String(number) + '月')
 * @ensures week: implies(period === 'w' || period === 'W', result === String(number) + '周')
 * @ensures plain: implies(period === 'Q' || period === 'y', result === number)
 */
function ordinal(number, period) {
    switch (period) {
        case 'd':
        case 'D':
        case 'DDD':
            return number + '日';
        case 'M':
            return number + '月';
        case 'w':
        case 'W':
            return number + '周';
        default:
            return number;
    }
}

export default moment.defineLocale('zh-cn', {
    months: '一月_二月_三月_四月_五月_六月_七月_八月_九月_十月_十一月_十二月'.split(
        '_'
    ),
    monthsShort: '1月_2月_3月_4月_5月_6月_7月_8月_9月_10月_11月_12月'.split(
        '_'
    ),
    weekdays: '星期日_星期一_星期二_星期三_星期四_星期五_星期六'.split('_'),
    weekdaysShort: '周日_周一_周二_周三_周四_周五_周六'.split('_'),
    weekdaysMin: '日_一_二_三_四_五_六'.split('_'),
    longDateFormat: {
        LT: 'HH:mm',
        LTS: 'HH:mm:ss',
        L: 'YYYY/MM/DD',
        LL: 'YYYY年M月D日',
        LLL: 'YYYY年M月D日Ah点mm分',
        LLLL: 'YYYY年M月D日ddddAh点mm分',
        l: 'YYYY/M/D',
        ll: 'YYYY年M月D日',
        lll: 'YYYY年M月D日 HH:mm',
        llll: 'YYYY年M月D日dddd HH:mm',
    },
    meridiemParse: /凌晨|早上|上午|中午|下午|晚上/,
    meridiemHour: meridiemHour,
    meridiem: meridiem,
    calendar: {
        sameDay: '[今天]LT',
        nextDay: '[明天]LT',
        nextWeek: function (now) {
            if (now.week() !== this.week()) {
                return '[下]dddLT';
            } else {
                return '[本]dddLT';
            }
        },
        lastDay: '[昨天]LT',
        lastWeek: function (now) {
            if (this.week() !== now.week()) {
                return '[上]dddLT';
            } else {
                return '[本]dddLT';
            }
        },
        sameElse: 'L',
    },
    dayOfMonthOrdinalParse: /\d{1,2}(日|月|周)/,
    ordinal: ordinal,
    relativeTime: {
        future: '%s后',
        past: '%s前',
        s: '几秒',
        ss: '%d 秒',
        m: '1 分钟',
        mm: '%d 分钟',
        h: '1 小时',
        hh: '%d 小时',
        d: '1 天',
        dd: '%d 天',
        w: '1 周',
        ww: '%d 周',
        M: '1 个月',
        MM: '%d 个月',
        y: '1 年',
        yy: '%d 年',
    },
    week: {
        // GB/T 7408-1994《数据元和交换格式·信息交换·日期和时间表示法》与ISO 8601:1988等效
        dow: 1, // Monday is the first day of the week.
        doy: 4, // The week that contains Jan 4th is the first week of the year.
    },
});
