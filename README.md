# Viva Party Co.

Party rental website preview for Viva Party Co. in Dallas–Fort Worth. Changes are reviewed on a feature branch before merging into `main`. Deployment requires a separate user request.

## Brand

`public/viva-logo.png` is the exact original logo supplied by Viva. Do not redraw, replace or recolor it. The page uses warm cream backgrounds, black lettering and green, yellow and coral accents. Header, footer, favicon and social image use the supplied logo.

## Rentals and inquiries

The homepage has direct category navigation, real equipment photos, ten inquiry categories, three selectable party package starting points, a commitment section, gallery and a review section ready for actual customer comments. Categories and packages live in `app/site-config.ts`.

All categories are open for inquiries; Viva personally confirms available inventory, model, quantities and pricing. Inspiration photos do not imply that Viva owns those exact items. Photos and source credits are in the footer. The `.svg` photo files contain real JPEG photographs, not vector drawings or generated artwork.

Package and category selection carry into the quote form. The form prepares a text message containing event details; the visitor must send it using their messaging app. It does not reserve inventory, collect payment, store leads or send messages automatically. Editing fields or changing either selection clears a previously prepared message.

Only add real approved customer comments to `customerReviews`; the initial array is empty.

## Local preview

```bash
npm ci
npm run dev -- --host 127.0.0.1 --port 4173
```

Use the Local URL printed by the server. This draft includes `noindex, nofollow, noarchive` metadata and response headers, plus a robots exclusion. Those are indexing requests, not access protection. Merging does not authorize deployment.

Validation:

```bash
npm run lint -- --ignore-pattern worker-configuration.d.ts
npm test
```

The test command builds the app and checks server-rendered pages, inquiry controls and indexing headers. The `/margarita-machine-rental` route retains its focused drink-machine page.
