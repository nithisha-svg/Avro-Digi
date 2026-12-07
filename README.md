# Avro — Creative Digital Marketing Studio

A React + Vite rebuild of the Wix Studio agency-style landing page, adapted to the
NEXO content and Avro identity.

## Run

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Design system

| Token      | Value     |
| ---------- | --------- |
| Paper      | `#F2F2ED` |
| Indigo     | `#534F9C` |
| Mint       | `#C6F9D5` |
| Forest     | `#014B43` |
| Sky        | `#8FBFFF` |
| Teal       | `#099078` |

Type: Wix Madefor Display / Wix Madefor Text (Google Fonts).

## Sections

1. Preloader + sticky header
2. Hero — rotating 3D image cubes, giant wordmark loop
3. Statement / marquee
4. Who We Are — glass stat cubes over a photo mosaic (“numbers” style)
5. Services — scroll-driven 3D cuboid + stacked colour panels
6. Why Choose NEXO — 3D tilt card grid
7. Work — image cards with pointer tilt
8. Process — sticky intro + numbered steps
9. Contact — details + animated form
10. Footer

## Where to edit

- `src/data.js` — brand/logo names, nav, services, reasons, work, steps
- `src/components/` — one component per section
- `src/styles/` — `base`, `sections`, `services`, `hero`, `numbers` CSS
- `public/img/` — local imagery (replace with real client work)

## Notes

- `LOGO` is **Avro** (nav, preloader, footer wordmark); `BRAND` is **NEXO** for copy.
  Change both in `src/data.js` if you want one single name.
- The contact form is front-end only — connect it to your endpoint or Formspree.
- Images are locally stored, unedited and un-tinted (Pexels placeholders).
- Add `?np=1` to the URL to skip the intro preloader (useful while designing).
