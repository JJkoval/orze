[English](README.md) | [Polski](README.pl.md)

# Orze

Orze is an independent educational programming project. It demonstrates calendar calculations related to the validity periods of drivers’ psychological examination certificates in Poland. The browser calculator takes a driver’s birth date and examination date and displays a modeled expiry date in day, month, year order.

## Intended use and limitations

Orze is an auxiliary calculator for educational and informational use in the Polish context. It does not model requirements in other jurisdictions. It provides no psychological, medical or legal advice and has no official status or endorsement. It does not replace applicable legislation, professional expertise, independent calculations or the individual assessment of an authorized psychologist.

Independently verify every result using another appropriate and reliable calculation method. Repeating the calculation in Orze does not count as independent verification. Do not treat Orze’s results as authoritative or use them to determine or enter dates in official psychological examination certificates.

The accuracy of the calculations and their compliance with current legislation have not been independently established. The author gives no guarantee of accuracy, completeness, currency or fitness for a particular purpose. To the extent permitted by applicable law, the author disclaims liability for errors, incorrect results, reliance on the application and consequences of its use.

## Run and use Orze

1. Open [index.html](index.html) from a local copy of the repository in a browser with JavaScript enabled. The page loads its external dependencies over the internet.
2. Set the birth and examination dates using the date pickers or the compact text fields (`YYYYMMDD`). The text fields show the default dates and update when you edit the pickers. Years above 9999 can be entered in the picker and leave the text field blank. Check both dates before calculating.
3. Select **Licz** (Calculate). Both dates must be valid, and the examination cannot be before birth. If the calculator displays a message, correct the indicated date and select **Licz** again. Editing either date clears the previous result.

## Intended validity rules

The examples and rules below describe the calculation model Orze is intended to demonstrate.

The standard validity period is **60 calendar months** from the examination. For a driver examined **before their 60th birthday**, the expiry is the earlier of that standard date and the date the driver reaches **62 years and 6 months**. This transitional rule shortens the certificate only when the standard expiry would exceed that age milestone.

For an examination **on or after the 60th birthday**, the validity period is **30 calendar months** from the examination. The transitional cap applies only to examinations before that birthday.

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

## Implementation and limitations

Orze is a static HTML, CSS, and JavaScript page. It runs in the browser without a build step or a backend, loads Bootstrap 4.3.1 for styling, and uses Moment.js for date parsing and arithmetic. The Moment.js URL is unversioned. The markup is in [index.html](index.html), the styles are in [css/style.css](css/style.css), and the logic is in [js/script.js](js/script.js).

- On the exact 60th birthday, the current calculation still uses the transitional branch. The displayed date can differ from the intended result depending on the birthday convention for drivers born on February 29. Month-end arithmetic and the treatment of February 29 still require clarification.

## License

Orze’s original code and documentation are available under the [MIT License](LICENSE). The intended-use guidance describes the calculator’s purpose and suitability. The MIT License governs reuse of Orze’s code and documentation.

Orze loads [Bootstrap 4.3.1 CSS](https://github.com/twbs/bootstrap/blob/v4.3.1/LICENSE) and [Moment.js with locales](https://github.com/moment/moment/blob/develop/LICENSE) from external URLs. These libraries are covered by their respective upstream MIT licenses.
