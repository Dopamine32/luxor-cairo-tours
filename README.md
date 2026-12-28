# Cairo & Giza Tours

A bilingual, mobile-friendly catalogue of six independent Cairo and Giza experiences.

## Website

Open `index.html` in a browser. The page has no build step. Its local photos are in the `photos/` folder. English is the default language. The language buttons switch all catalogue content and the WhatsApp enquiry messages.

## Edit the catalogue

In `index.html`, edit the `trips` array for the English and Arabic names, locations and descriptions. Edit `labels` for page headings and interface text. The WhatsApp number is in `bookingUrl` and must use international digits without a plus sign or spaces.

## Publish

The live site is https://dopamine32.github.io/luxor-cairo-tours/

GitHub Pages publishes the root of the `main` branch of this repository. Changes to `index.html` appear after the Pages deployment completes. Keep the repository name and Pages URL unchanged to keep the printed QR codes working.

WhatsApp links prepare a message for the visitor to review and send. The site does not collect payments or confirm reservations.

## Temporary photos

The WebP photos in `photos/` are temporary images sourced from GetYourGuide
activity listings. The source links are displayed under each card and stored
in `photoSources` in `index.html`. Attribution does not grant reuse rights.
Confirm permission from the respective rights holders before commercial use.
Replace each file with your own licensed photo using the same filename
(`fayoum.webp`, `dinner.webp`, `felucca.webp`, `quad.webp`, `camel.webp`,
`khan.webp`). Then update or remove the corresponding source link in
`index.html` and publish the changes. An illustration appears if a photo fails
to load.

## Appearance

The catalogue uses a dark theme by default. Theme colors are defined in the CSS variables at the top of `index.html`. The QR points to the same Pages URL.
