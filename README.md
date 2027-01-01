# SVS Ready Mix Concrete website

React 19, Vite, Tailwind CSS 4 and Lucide icons.

## Run it

```bash
npm install
npm run dev      # local preview
npm run build    # finished site in /dist, upload this folder to any web host
```

## Change the business details

Everything factual is in `src/data/company.js`: phone numbers, WhatsApp number, email, address, GSTIN and map search.

- **Company profile PDF:** put the file in `/public` and set `profilePdf: './file-name.pdf'`. The button changes from "Ask for the profile" to "Download PDF".
- **Customer feedback:** add genuine entries to `testimonials`. The block stays hidden while the list is empty.
- **Text in English and Tamil:** `src/data/content.js`. Have a Tamil speaker at SVS read the Tamil text before launch.

## Replace the pictures with real photographs

The pictures are 3D illustrations. For each one, replace both files in `/public/images`, keeping the names:

| File | Size | Used for |
| --- | --- | --- |
| `NAME.webp` | 1200 x 800 | large screens |
| `NAME-sm.webp` | 640 x 427 | phones |

Names: `truck`, `pour`, `plant`, `foundation`, `commercial`, `house`, `infra`, `drum`.
When all are real photographs, change `gallery.note` in `content.js`.

## The lorry animation

`/public/film` holds the frames on picture sheets (`lg` normally, `sm` for slow or data-saving connections) and `src/data/film.json` lists them.
`src/components/Hero.jsx` plays the arrival, keeps the drum turning, then follows the scroll for the pour.
`src/components/loader` is the loading page, all React and SVG: `usePour` is the concrete physics, `PouringLogo` the mould, `LoadingScreen` the stages.
Visitors who ask their device for reduced motion get a still picture and no loading page.

## Before going live

1. Check the Google map pin. The map searches for the address, so confirm it points to the yard.
2. Send a test enquiry from a phone and check it reaches +91 72008 77007.
3. Set the real domain in `index.html` (`og:url`, `og:image`).
4. Remove the `noindex` line in `index.html` so Google can list the site.
