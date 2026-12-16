# Changelog

All notable changes to Rewuu Feedback Forms for Stripe are recorded here.

## 1.0.0 — 2026-12-16

- First release.
- Adds a **Rewuu Feedback Forms** panel to the Stripe Dashboard app drawer, for the Customer details page and as the dashboard-wide default view.
- Validates published Rewuu feedback form links (`https://rewuu.com/f/<code>`) and event links (`https://rewuu.com/e/<code>`); rejects anything that isn't an HTTPS link on `rewuu.com`.
- Opens the validated form link in a new tab, copies it to the clipboard, and links to Rewuu so you can create a form.
- No backend, no network requests, no Stripe permissions, no stored data.
