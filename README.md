# Rewuu Feedback Forms for Stripe

Rewuu is AI customer feedback software. **Rewuu Feedback Forms** is a Stripe Dashboard app that keeps a published Rewuu feedback form link one click away while you work with a customer in Stripe.

## What the app does

- Adds the **Rewuu Feedback Forms** panel to the Stripe Dashboard app drawer.
  - On the **Customer details** page, the panel opens in that customer's app drawer.
  - On every other Dashboard page, it opens in the dashboard-wide app drawer.
- **Form link** field: paste a published Rewuu feedback form link in the form `https://rewuu.com/f/<code>` (event links in the form `https://rewuu.com/e/<code>` are also accepted). Links are validated first: only HTTPS links on `rewuu.com` are accepted, and anything else is rejected with an inline message.
- **Open form** opens the validated link in a new tab.
- **Copy link** copies the validated link to your clipboard and shows "Copied to clipboard".
- **Create a form on Rewuu** opens https://rewuu.com/get-started so you can create a form in Rewuu and get its link.

## What the app does not do

- It does not create forms and does not call the Rewuu API or any other network endpoint. It has no backend.
- It requests no Stripe permissions and does not read, send or store customer data.
- It does not save the link between sessions. The field starts empty each time the panel is reopened; paste your link again.

The app is a plain React UI extension built with the Stripe Apps SDK. It makes no network requests; it uses only the Stripe extension SDK's clipboard helper and opens links in a new tab.

## Install and develop

Requirements:

- Node.js 22 or later (Stripe Apps requirement; this project was built and tested with Node 26).
- pnpm 10 or later.
- Stripe CLI 1.52.0 or later with the Apps plugin.

```bash
stripe login
stripe plugin install apps

pnpm install
pnpm check          # typecheck + lint + unit tests
stripe apps start   # preview the panel in the Stripe Dashboard
```

To prepare the upload bundle and upload the app to your Stripe account in test mode:

```bash
pnpm image          # writes .build/
stripe apps upload  # test mode by default; add --live for a live-mode upload
```

Publishing to the Stripe App Marketplace requires an activated live Stripe account and a review submission (<https://docs.stripe.com/stripe-apps/publish-app>).

## Project layout

```
stripe-app.yaml             app manifest (v2)
icons/icon.png              300x300 app icon
src/components/FeedbackLinkPanel.tsx  shared drawer panel UI
src/views/FeedbackLink.tsx  customer detail viewport wrapper
src/views/FeedbackLinkDefault.tsx  dashboard-wide drawer viewport wrapper
src/lib/formLink.ts         Rewuu form link validation
src/**/*.test.ts(x)         unit tests (vitest)
```

## Development history

See [CHANGELOG.md](CHANGELOG.md).

## License

MIT. See [LICENSE](LICENSE).

## Links

- Website: https://rewuu.com
- Create a form: https://rewuu.com/get-started
- Help: https://rewuu.com/help
- Privacy: https://rewuu.com/privacy
- Terms: https://rewuu.com/terms
- Support: support@rewuu.com
