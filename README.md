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

## Trip detail pages

Each catalogue card opens a separate page in `trips/`. The pages contain a
photo gallery, trip description, highlights, what to expect, practical notes
and a WhatsApp enquiry link. The language choice is shared across pages on
the same browser. The pages also work as direct links.

Edit the corresponding HTML file in `trips/` to update a detail page. Bilingual
text is stored in the `data-en` and `data-ar` attributes. Shared styling is in
`theme.css` and `details.css`. Gallery and language controls are in
`detail.js`. Each gallery uses the main photo and two additional WebP files
from `photos/`. Confirm the itinerary and arrangements with the operator
before making specific promises to customers. The temporary photos still
require permission from their respective rights holders for commercial reuse.

## Homepage photograph

The site background photograph is by [Amkwi2014](https://commons.wikimedia.org/wiki/File:Sunset_over_the_Nile.jpg), licensed under [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). It has been converted to WebP, cropped and blurred for desktop and mobile backgrounds. The photograph and its adaptations remain under CC BY-SA 3.0. Attribution is shown in the homepage hero.
