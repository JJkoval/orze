[English](README.md) | [Polski](README.pl.md)

# Orze

Orze is a browser calculator for drivers who need to determine when their psychological examination certificate expires. It uses the driver's date of birth and examination date to display the expiry date in day, month, year order.

## Run and use Orze

1. Open [index.html](index.html) from a local copy of the repository in a browser with JavaScript enabled. The page loads its external dependencies over the internet.
2. Set the birth and examination dates using the date pickers or the compact text fields (`YYYYMMDD`). Check both dates before calculating.
3. Select **Licz** (Calculate) to display the expiry date. Select it again after changing either date.

## Intended validity rules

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

- Missing or inconsistent dates can produce a plausible-looking expiry. Editing a date leaves the previous result visible until you calculate again.
- On the exact 60th birthday, the current calculation still uses the transitional branch. The displayed date can differ from the intended result depending on the birthday convention for drivers born on February 29. Month-end arithmetic and the treatment of February 29 still require clarification.
- The rules above describe Orze's intended behavior. Regulatory compliance has not been independently verified.
