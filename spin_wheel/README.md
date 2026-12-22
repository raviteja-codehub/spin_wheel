# INVENTUM 2K27

INVENTUM 2K27 is the technical fest of the Department of CSE (AI&ML) at Anil Neerukonda Institute of Technology & Sciences (ANITS), Visakhapatnam.
This mobile-first, single-page website introduces the fest and its Spin the Wheel event. Registration is handled externally through Google Forms.

## Project structure

| File/folder | Purpose |
| --- | --- |
| `index.html` | Accessible one-page layout: navigation, fest introduction, event, wheel, rules, prizes, registration and contacts. |
| `style.css` | Red, maroon, black and gold theme; wheel presentation; responsive layouts, animations and reduced-motion behavior. |
| `script.js` | Central `CONFIG` values, canvas wheel drawing/spinning, navigation, scroll reveals and optional registration counter. |
| `images/` | Add optional image assets here, then set the matching `CONFIG.images` path. Available slots: college logo, department logo, event poster and hero background. Empty slots stay hidden. |
| `plan.md` | Ordered implementation checklist and completion status. |

## How the wheel works

1. The six wheel slices are drawn from `CONFIG.wheelCategories`.
2. Press **Spin the Wheel** to randomly select one category and one sample task.
3. The wheel rotates to place the selected slice under the fixed pointer.
4. A result dialog shows the selected category and task. The website demo does not score or store game results.

```mermaid
flowchart TD
    A[Open Spin the Wheel] --> B[Draw six configured categories]
    B --> C[Press Spin]
    C --> D[Choose random category and sample task]
    D --> E[Rotate wheel to selected slice]
    E --> F[Show category and task in result dialog]
```

## Page structure

```mermaid
flowchart TD
    A[Sticky navigation] --> B[INVENTUM 2K27 hero]
    B --> C[About ANITS and CSE AI&ML]
    C --> D[Featured event card]
    D --> E[Spin the Wheel event and interactive wheel]
    E --> F[Three game levels]
    F --> G[Rules and eligibility]
    G --> H[Prizes and certificates]
    H --> I[Google Forms registration and optional count]
    I --> J[Coordinator contacts]
```

## Registration flow

The site links to Google Forms; it does not collect, store or send registration details itself. The optional counter is disabled until a published CSV URL is configured.

```mermaid
flowchart LR
    A[Website registration button] --> B[Google Form]
    B --> C[Organizer-owned Google Sheet]
    C --> D[Published count-only CSV]
    D --> E[Website displays numeric count]
```

For privacy, publish a count-only/aggregate CSV rather than a response sheet containing names or phone numbers. The counter fetches the published CSV in the visitor's browser and displays the number of non-empty data rows (excluding the header).

## Updating event information

Edit the `CONFIG` object near the top of `script.js`:

- **Form URL:** `CONFIG.event.formUrl`
- **Registration fee:** `CONFIG.event.fee`. A TODO comment records conflicting source amounts (₹50 per person versus ₹30 single / ₹60 group); confirm before publishing.
- **Cash prizes:** `CONFIG.event.prizes.winner` and `CONFIG.event.prizes.runnerUp`. Their TODO comment records both conflicting source amounts; confirm before publishing.
- **Date/time and venue:** `CONFIG.event.date`, `CONFIG.event.time` and `CONFIG.event.venue`.
- **Countdown:** set `CONFIG.event.countdownAt` as an ISO date/time with timezone offset (`2027-01-07T09:30:00+05:30` is the current event start).
- **QR code:** it encodes `CONFIG.event.formUrl`; adjust `CONFIG.qr.size` and `CONFIG.qr.fileName` for its resolution and downloaded filename. The page uses the pinned qrcodejs library from cdnjs.
- **Sound:** adjust the ticking and landing tone settings in `CONFIG.sound`. Audio is created only after the visitor starts a spin; the mute control silences it.
- **Sharing:** edit `CONFIG.event.whatsAppShareText`. Set `CONFIG.event.siteUrl` to the published URL, or leave it blank to share the current page URL. The Copy link button copies the same site URL.
- **Wheel categories and sample tasks:** edit each entry in `CONFIG.wheelCategories`. Keep six entries to match the six numbered wheel slices.
- **Live counter:** set `CONFIG.event.registrationCounterCsvUrl` to the published CSV URL. Leave it empty to keep the counter hidden.
- **Contacts, rules, levels and image asset paths:** edit their corresponding `CONFIG` properties.
- **Image slots:** add each file under `images/`, then set the corresponding `CONFIG.images` path. The default paths are blank to avoid broken-image requests until assets are supplied.

The display currently includes provisional fee/prize values. Confirm those values before sharing the site publicly.

## Run and publish

1. Open `index.html` in a modern browser. No build step, framework, backend or database is needed.
2. To publish for free, upload the folder to a static hosting service such as GitHub Pages, Netlify or Cloudflare Pages. Use the project folder as the site root.
3. Before publishing, verify the Google Form URL, confirm the fee/prizes, and ensure any published counter CSV contains no personal response data.
