# Arcvana Studio

Landing page for an architecture, interiors and construction studio, built with Next.js, TypeScript and Tailwind CSS.

## Getting started

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

| Command | What it does |
| --- | --- |
| `npm run dev` | development server |
| `npm run build` | production build |
| `npm run start` | serves the production build |
| `npm run lint` | ESLint |

## Where things are

| Path | What is there |
| --- | --- |
| `data/templates.json` | all text, links, images, icons and contact details |
| `types/templates.types.ts` | the types of that data |
| `app/globals.css` | the theme colours |
| `app/layout.tsx` | fonts, metadata, header and footer |
| `app/page.tsx` | the sections and their order |
| `components/common` | header and footer |
| `components/sections` | the sections of the page |
| `components/ui` | shared parts: icons, logo, buttons, headings, helpers |
| `public/images` | photos and the logo (dark and light) |

## Good to know

- **Text and contact details** are changed only in `data/templates.json`. The contact details are written once (`common.company.contactItems`); `common.Footer.contactIds` picks which of them the footer shows.
- **Icons** are stored by name. A new icon is first added to `components/ui/Icon.tsx`.
- **Section ids** in the data match the menu and footer links (`"#about"` → `"id": "about"`).
- **Colours** are variables in `app/globals.css`. The see-through ones (shadows, rings, photo fades) do not follow the main colours on their own, so change them too when the theme changes.

## Before going live

- The contact form does not send anything yet (`components/ui/useDummySubmit.ts`), although it shows a thank-you message.
- The address, phone number, e-mail and social links are placeholders.
- The figures ("12+ years", "10 yrs" warranty), projects and reviews need real content.
