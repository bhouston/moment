# VerifyScript contracts

This branch adds [VerifyScript](https://verifyscript.org) contracts to the
calculations and locales of Moment.js. Check them with the release that the
study used:

```sh
npx verifyscript@0.0.22 check --isolated $(grep -rl '@ensures' src)
```

Expected result: 393 verified functions and no diagnostics.

## What the checks cover

- **Dates.** Leap years, days in a month and year, ISO weekdays, week numbers,
  two-digit years, the first field that is out of range, and conversions between
  days and months.
- **Time zones.** The minutes of an offset, its sign and its limits.
- **Parsing helpers.** Rounding toward zero, unit names, hours of a 12-hour
  clock, English meridiem markers, literal text in formats and the separators of
  locale names.
- **Locales.** Ordinals, plural forms, relative time, day periods in both
  directions, native digits and calendar phrases.

The contracts do not cover the `Moment`, `Duration` and `Locale` methods, the
parser and formatter as a whole, or the state that is shared between modules.

## What the contracts require

Some `@requires` tags name limits that callers of Moment.js can exceed:

- `meridiemHour` needs an hour from 1 to 12 in 24 locales: bn, bn-bd, bo,
  gom-deva, gom-latn, gu, hi, id, jv, kn, ml, ms, ms-my, ne, pa-in, ss, ta, te,
  tg, ug-cn, zh-cn, zh-hk, zh-mo and zh-tw.
- `ordinal` excludes numbers that end in 40 in az, tk and tr, tens above 100 in
  kk and ky, and numbers above 100 that end in 12, 13 or 30 in tg. It needs a
  number of at most 101 in af, fy, nl and nl-be.
- The plural forms need a number of at most 20 in bs, hr and me, 100 in sl, and
  110 in lt. The numbers of tlh are below 1000. The relative time of et excludes
  the unit `ss`, and ru excludes weeks before and after a time.
- The hour of a calendar phrase is not 13 in es-do and es-us.
- `normalizeLocale` needs a name with at most one underscore, and `isoWeekdayOf`
  needs a weekday from 0 to 6.
- The offset helpers need two digits for hours and minutes.

## Rewrites

VerifyScript reads contracts on function declarations, so checked callbacks and
methods are named functions. Some calculations are functions of their own, some
lookup tables are constants of the module, and the exports of
`src/lib/units/constants.js` are declared with `const`. The public functions use
the new code.
