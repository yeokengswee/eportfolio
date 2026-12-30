# SUSS ePortfolio — GitHub Pages

Open index.html locally, or upload all contents of this folder to the root of your GitHub repository. Keep assets/ and assignments/ paths intact. Go to Settings > Pages > Deploy from a branch > main > /(root) > Save.

Nine course downloads link to original Word files. Review filenames, student identifiers, embedded images and supporting material, especially the PSS103 research appendices, before publishing. The HTML previews are excerpts. NCO212 links to the original PDF poster. PSS499 is ongoing and has no download.

## Logo sources
- SMBC: https://seeklogo.com/free-vector-logos/smbc
- FWD: https://www.trustpilot.com/review/fwd.co.id
- PwC: https://karriere.pwc.de/template-assets/images/logo-1200.png
- HMLF: https://hmlf.vn/ (organisation logo referenced in website metadata)

Company logos are shown for identification, not to imply endorsement.

## International experience photos

1. Put photos in the matching folder under `assets/images/` (`india`, `hong-kong`, `australia` or `vietnam`).
2. In `assets/images/photos.js`, replace the country's empty list with entries in display order. Match filename case exactly. For example:

```js
india: [
  { file: "pune.jpg", alt: "Pune city skyline", caption: "Pune, India" },
  { file: "visit.jpg", alt: "Group outside the Infosys campus" }
],
```

Captions are optional. Empty lists show sample illustrations. A single image hides the navigation controls. Click a photo for the uncropped view. Use the arrows, dots, keyboard arrow keys or swipe to browse. Press Escape or the close button to return.
