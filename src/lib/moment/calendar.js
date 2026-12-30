import { createLocal } from '../create/local';
import { cloneWithOffset } from '../units/offset';
import isFunction from '../utils/is-function';
import { hooks } from '../utils/hooks';
import { isMomentInput } from '../utils/is-moment-input';
import isCalendarSpec from '../utils/is-calendar-spec';

/**
 * @param {number} diff
 * @returns {string}
 * @ensures today: (result === 'sameDay') === (0 <= diff && diff < 1)
 * @ensures tomorrow: (result === 'nextDay') === (1 <= diff && diff < 2)
 * @ensures yesterday: (result === 'lastDay') === (-1 <= diff && diff < 0)
 * @ensures nextSixDays: (result === 'nextWeek') === (2 <= diff && diff < 7)
 * @ensures lastSixDays: (result === 'lastWeek') === (-6 <= diff && diff < -1)
 * @ensures invalid: implies(Number.isNaN(diff), result === 'sameElse')
 */
function calendarFormatOfDays(diff) {
    return diff < -6
        ? 'sameElse'
        : diff < -1
          ? 'lastWeek'
          : diff < 0
            ? 'lastDay'
            : diff < 1
              ? 'sameDay'
              : diff < 2
                ? 'nextDay'
                : diff < 7
                  ? 'nextWeek'
                  : 'sameElse';
}

export function getCalendarFormat(myMoment, now) {
    return calendarFormatOfDays(myMoment.diff(now, 'days', true));
}

export function calendar(time, formats) {
    // Support for single parameter, formats only overload to the calendar function
    if (arguments.length === 1) {
        if (!arguments[0]) {
            time = undefined;
            formats = undefined;
        } else if (isMomentInput(arguments[0])) {
            time = arguments[0];
            formats = undefined;
        } else if (isCalendarSpec(arguments[0])) {
            formats = arguments[0];
            time = undefined;
        }
    }
    // We want to compare the start of today, vs this.
    // Getting start-of-today depends on whether we're local/utc/offset or not.
    var now = time || createLocal(),
        sod = cloneWithOffset(now, this).startOf('day'),
        format = hooks.calendarFormat(this, sod) || 'sameElse',
        output =
            formats &&
            (isFunction(formats[format])
                ? formats[format].call(this, now)
                : formats[format]);

    return this.format(
        output || this.localeData().calendar(format, this, createLocal(now))
    );
}
