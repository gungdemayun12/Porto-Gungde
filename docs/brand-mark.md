# GD brand mark

The portfolio keeps its green identity with a solid mint tile (`#54E8AC`) and dark green GD lettering (`#092B20`). Letter-to-tile contrast is 9.81:1. The two letters use filled vector paths, open counters, and no fonts, filters, gradients, or fine outlines.

The signature is the compact, squared GD pair. The direction is precise and approachable: energy 2, rhythm 1, motion 1. This is a focused brand refinement, not a site redesign.

`public/favicon.svg` is the single source for navbar, mobile menu, footer, and browser SVG favicon. Navbar and mobile menu display it at 40px; the quieter footer uses 32px.

Regenerate raster fallbacks with:

```sh
node scripts/generate-brand-icons.mjs
```

The existing Sharp dependency generates 16px, 32px, and 48px PNGs, a multi-frame ICO, and a 180px Apple touch icon. `index.html` declares the browser variants explicitly. Existing historical logo files remain unreferenced rather than being deleted.

Contact remains the primary complete social/contact directory. The footer now keeps useful section links, copyright, and back-to-top instead of repeating contact details, social icons, availability, and marketing copy. Mobile menu shortcuts remain for visitors navigating on a phone.

Language defaults to English regardless of browser locale. An explicit stored `id` preference is respected; unknown values and unavailable storage fall back to English. The document language follows the active language. Static title, description, and social metadata remain English.
