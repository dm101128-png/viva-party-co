# Viva Party Co.

Mobile-first lead-generation website for Viva Party Co., DFW frozen drink machine specialists.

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

The availability form validates requests and offers direct call/text fallbacks, but intentionally does not pretend to submit a lead. Before launch, connect `AvailabilityForm.tsx` to a real API route or form/email provider. Only after the provider confirms success should the UI show a success state and fire `availability_form_submit`.

Recommended environment placeholders are documented in `.env.example`.

## Analytics

The site writes clean events to `window.dataLayer`:

- `phone_call_click`
- `text_message_click`
- `availability_form_start`
- `availability_form_submit` (reserved for a future confirmed backend success)
- `gallery_view`
- `pricing_view`

Add a valid Google Tag Manager container ID before enabling tracking. No fake IDs are included.
