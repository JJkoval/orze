[English](README.md) | [Polski](README.pl.md)

# Orze

Orze is an independent educational programming project. It demonstrates calendar calculations related to the validity periods of drivers’ psychological examination certificates in Poland. The browser calculator takes a driver’s birth date and examination date and displays a modeled expiry date in day, month, year order.

## Intended use and limitations

Orze is an auxiliary calculator for educational and informational use in the Polish context. It does not model requirements in other jurisdictions. It provides no psychological, medical or legal advice and has no official status or endorsement. It does not replace applicable legislation, professional expertise, independent calculations or the individual assessment of an authorized psychologist.

Independently verify every result using another appropriate and reliable calculation method. Repeating the calculation in Orze does not count as independent verification. Do not treat Orze’s results as authoritative or use them to determine or enter dates in official psychological examination certificates.

The accuracy of the calculations and their compliance with current legislation have not been independently established. The author gives no guarantee of accuracy, completeness, currency or fitness for a particular purpose. To the extent permitted by applicable law, the author disclaims liability for errors, incorrect results, reliance on the application and consequences of its use.

## Run and use Orze

1. Open [index.html](index.html) from a local copy of the repository in a browser with JavaScript enabled. The calculator and its styles load from the local files and work without an internet connection.
2. Set the birth and examination dates using **Kalendarz** or the compact text fields (`YYYYMMDD`). The Polish picker lets you choose a year, month, and day from `0001-01-01` through `275760-09-13`. Compact fields accept years 0001 through 9999 and remain blank for later picker years. On startup, the examination defaults to the browser's local date and birth defaults to 690 calendar months earlier.
3. Select **Licz** (Calculate). Both dates must be valid, and the examination cannot be before birth. If the calculator displays a message, correct the indicated date and select **Licz** again. Editing either date clears the previous result.

## Intended validity rules

The examples and rules below describe the calculation model Orze is intended to demonstrate.

The standard validity period is **60 calendar months** from the examination. For a driver examined **before their 60th birthday**, the expiry is the earlier of that standard date and the date the driver reaches **62 years and 6 months**. This transitional rule shortens the certificate only when the standard expiry would exceed that age milestone.

For an examination **on or after the 60th birthday**, the validity period is **30 calendar months** from the examination. The transitional cap applies only to examinations before that birthday.

Calendar-month addition keeps the original day when it exists in the target month and otherwise uses that month's last day. Under this model, a February 29 birth reaches the 60th birthday on February 28 in a non-leap year. The transitional cap is 30 calendar months after that modeled 60th birthday. Expiry is displayed in day, month, year order and can extend beyond the picker range.

| Exact age on examination day | Intended validity |
| --- | ---: |
| 25 years | 60 months |
| 50 years | 60 months |
| 57 years and 6 months | 60 months |
| 58 years | 54 months |
| 59 years | 42 months |
| 59 years and 6 months | 36 months |
| 60 years | 30 months |
| 68 years | 30 months |

For example, a driver born on 15 January 1964 and examined on 15 January 2022 would reach the standard five-year expiry on 15 January 2027. The transitional rule shortens the validity to 54 months, with an expiry on 15 July 2026.

## Implementation and tests

Orze is a static HTML, CSS, and JavaScript page with no build step or backend. [js/expiry.js](js/expiry.js) handles Gregorian calendar dates and expiry. [js/script.js](js/script.js) connects the calculation to the form.

Run the calendar tests from the repository directory with `node --test test/expiry.test.cjs`.

### Asset versions

When releasing a stylesheet or script change, or an HTML change that depends on a different version of either, increment `v` on the stylesheet and all five script URLs in [index.html](index.html). Use the same new number on all six URLs and keep the query suffixes on the relative local paths. Never reuse a published version number for different asset contents.

Before publishing, open the calculator from a local copy and check that calculation, year selection, and theme switching work. After publishing, check that the served HTML names the new version and that all six versioned responses match the intended release files. The new URLs take effect when the browser loads the updated HTML.

## License

Orze’s original code and documentation are available under the [MIT License](LICENSE). The intended-use guidance describes the calculator’s purpose and suitability. The MIT License governs reuse of Orze’s code and documentation.
