# DANJUMA ULLAGE CALCULATOR (Web)

Live at: **https://jumaasmart.github.io/tank-calculator/**

A small offline-capable web app for comparing chart and actual tank readings per compartment.
Supports Ullage (×75) and Liquid Height (×7.5), an editable multiplier, up to 12 compartments,
and works with no internet after the first load.

## Install it on a phone

- **Android:** open the URL in Chrome → menu → **Install app / Add to Home screen**.
- **iPhone:** open the URL in Safari → **Share** → **Add to Home Screen**.

It then behaves like a normal app and opens full-screen.

## Using it

- Pick **Ullage** or **Liquid height (LH)**.
- Enter chart and arrival/loading readings per compartment. Differences and results update instantly.
- Use **Load example** to try it, **Add compartment** for more rows, and **Copy results** to paste a summary.
- Readings are saved automatically in the browser's local storage. Clear them with **Clear**.

No data is sent anywhere by the calculator itself — there is no backend and no account.
Optional privacy analytics can be enabled in `analytics.js` by filling in a GoatCounter code
or Plausible domain. Until you do that, nothing is tracked.

## Files

- `index.html` — the entire app (HTML, CSS, JavaScript)
- `manifest.webmanifest` — PWA install metadata
- `sw.js` — offline cache
- `analytics.js` — optional privacy analytics config (empty by default)
- `icon-192.png`, `icon-512.png` — install icons

Native iOS/Android versions live in the `tank-calculator-app` project.
