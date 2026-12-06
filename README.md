# Viva Party Co.

Mobile-first party rental website for Viva Party Co. in Dallas–Fort Worth.

## Party packages

The homepage includes a confetti hero and three selectable inquiry categories: Tables & Chairs, Frozen Drink Party, and Build Your Own Party. Update their names, descriptions and highlights in `partyPackages` in `app/site-config.ts` once the final bundles are known. These are quote starting points; quantities, inventory and prices are not promised.

Package selection carries into the quote form. The form prepares a text message containing the selected package and event details; the customer must send it using their messaging app. It does not submit a booking, reserve inventory, collect payment, or send a message automatically. Editing the form or changing the selected package invalidates the previously prepared message.

The `/margarita-machine-rental` route retains its drink-focused hero and advertising metadata. Existing contact links remain available.

## Local development

```bash
npm install
npm run dev
```

Production validation:

```bash
npm run lint
npm test
```

## Easy business updates

Business name, phone number, service area, pricing and core site data live in `app/site-config.ts`.

Gallery items in `app/components/Gallery.tsx` are intentionally labeled demo slots. Replace them with authentic Viva photography and video as it becomes available. No fake customer events or reviews ship with the site.

## Lead form connection

The quote form validates details and prepares a message for the customer to send by text. It does not store or automatically submit leads. If automatic submission is added later, connect `AvailabilityForm.tsx` to a real API route or form/email provider; only after the provider confirms success should the UI show a sent state and fire `availability_form_submit`.

Recommended environment placeholders are documented in `.env.example`.

## Analytics

The site writes clean events to `window.dataLayer`:

- `phone_call_click`
- `text_message_click`
- `availability_form_start`
- `party_package_select`
- `party_quote_prepared` (the message is prepared, not sent)
- `availability_form_submit` (reserved for a future confirmed backend success)
- `gallery_view`
- `pricing_view`

Add a valid Google Tag Manager container ID before enabling tracking. No fake IDs are included.
