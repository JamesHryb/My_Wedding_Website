# James & Akanksha — Wedding Website

A single-page wedding website for **21st August 2027** at **Cragwood Hotel, Lake District**.

Plain HTML, CSS and JavaScript with no build step. RSVPs are sent through [Formspree](https://formspree.io/).

## Sections

- **Hero**: names, photo and a live countdown to the wedding day
- **Our Story**: how we met
- **Event Details**: ceremony, reception and accommodation
- **RSVP**: name, email, attendance, party size, dietary needs, song request and comments
- **Travel**: where to stay, getting there and things to do
- **FAQ**: collapsible questions and answers

## Project structure

```
Wedding/
├── index.html      # Page content
├── style.css       # Styles (colour palette in :root custom properties)
├── script.js       # Countdown, navigation, FAQ accordion, RSVP submission
├── Photos/         # ja-lago.jpg (hero), ja-engaged.jpg (story)
└── README.md
```

## Running locally

Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
```

## Configuration

| What | Where |
|---|---|
| **Contact email / phone** | `CONTACT` at the top of `script.js` (blank values stay hidden) |
| **Cragwood rooms remaining** | The number in `<span id="cragwood-rooms">` in `index.html` (set it to `0` to show "Fully booked") |
| Other accommodation | The `stay-table` in the Where to Stay section of `index.html` |
| Formspree endpoint | `action` attribute on `#rsvp-form` in `index.html` |
| Countdown target (ceremony time) | `WEDDING_DATE` at the top of `script.js` |
| Colours | `:root` custom properties in `style.css` |
| Fonts | Google Fonts link in `index.html` (Cormorant Garamond, Great Vibes, Raleway) |
| Link preview image | `og:image` / `og:url` comment in the `<head>` of `index.html` (needs the live URL) |

The page has `<meta name="robots" content="noindex, nofollow">` so it does not appear in search results.

## To do before release

- [ ] Add the Formspree form ID
- [ ] Add contact details
- [ ] Add `og:url` / `og:image` once the site is live

## Deployment

The simplest option is GitHub Pages: push to `main`, then go to **Settings → Pages** and choose the `main` branch as the source.
