# BrewLab Roasters & Pour-Over Guide

A three-page editorial website for a fictional Shanghai specialty-coffee micro-roastery and pour-over learning lab. The site combines a traceable single-origin library, a working brew calculator, a four-stage V60 method, and a tasting-room invitation in one coherent, image-led design system.

**Live site:** `https://i6.cims.nyu.edu/yh5831/`  
**Repository:** `https://github.com/LibbyStarr10/brewlab-roasters`

---

## 1. Project Overview

**BrewLab Roasters** is a three-page editorial website for a specialty coffee micro-roastery and pour-over learning lab. It is built for home brewers, cafe guests, and curious beginners who want:

- clear provenance for the coffee they brew;
- a repeatable pour-over recipe rather than vague advice;
- practical extraction guidance;
- a sense of a real place, with people, hours, and a tasting table.

The site is entirely static: HTML5, CSS3, Bootstrap 5.3.3, Bootstrap Icons, and jQuery 3.7.1. There is no build step. All nine coffee photographs, the custom brand label, and the local webfonts are bundled in the project.

### Pages

| Page | Purpose |
| --- | --- |
| `index.html` | Editorial cover, roastery metrics, interactive brew workbench, current lots |
| `beans.html` | Full-width lot lookbook, process filters, tasting flight, origin comparison |
| `guide.html` | Image-led V60 method, extraction targets, troubleshooting, tasting-room inquiry |

---

## 2. Design Direction — “The Coffee Label”

The visual system is built around the custom BrewLab badge. It is designed as a print-led coffee poster rather than a generic card-based template: full-bleed photographs, heavy display type, cream and espresso fields, copper and pistachio colour blocking, hard offset shadows, and a subtle print grain over the whole page.

### 2.1 Colour System

| Token | Hex | Role |
| --- | --- | --- |
| Cream | `#F1E9DC` | Base paper |
| Chalk | `#FBF5E9` | Cards, labels, counter surfaces |
| Stone | `#E4D9C8` | Muted bands and secondary surfaces |
| Ink | `#17120E` | Primary text and rules |
| Ink soft | `#4F463C` | Body copy |
| Ink faint | `#7B6F60` | Captions and meta labels |
| Espresso | `#2A1B13` | Dark workbench, guide invitation, footer |
| Copper | `#A55A36` | Brand accent, buttons, metrics, first lot |
| Copper deep | `#7E3F24` | Contrast accents on pistachio and light surfaces |
| Pistachio | `#C9D2B2` | Lookbook band and comparison table |
| Hairline | `#D6C7B2` | Fine rules |
| Hairline strong | `#B9A88F` | Input and table rules |

The palette is intentionally warm and limited. Copper carries the brand and calls to action; pistachio provides the single fresh contrast; espresso gives the calculator and invitation a room of their own. Light text on copper uses chalk at full strength so small labels remain readable.

### 2.2 Typography

| Role | Family | Weights | Use |
| --- | --- | --- | --- |
| Display | **Fraunces** | 700–800, 700 italic | Headlines, lot titles, numerals, wordmark, pull captions |
| Body / UI | **DM Sans** | 400, 500, 700 | Paragraphs, navigation, buttons, form labels |
| Technical | **JetBrains Mono** | 400, 500 | Eyebrows, specs, ratios, timers, tables, image cues |

Fraunces was chosen deliberately for its sturdy, soft serif construction. At 800 the strokes stay legible at poster sizes, unlike a high-contrast display face. The site uses tight display leading, oversized numerals, italic emphasis, mono marginalia, and a controlled long-copy measure.

### 2.3 Composition

- **Full-bleed cover.** A split poster: label stamp, stacked headline, serif lead, copper print button, and craft points on cream, against a full-height photograph running to the viewport edge with a copper spine, vertical place label, and batch sticker.
- **Copper ledger.** The metrics become an asymmetric full-width band with a giant 93°C.
- **Espresso workbench.** The calculator is a full-bleed dark section: cream graph-paper control sheet with a copper “01” tab, overlapped by a copper readout card with a dark “02” tab. The readout splits water/schedule from timer/balance.
- **Pistachio lookbook.** Three current lots become full-width image panels with cream caption cards overlapping the photographs.
- **Lot spreads.** The Bean Library is not a card grid. Each lot is a full-width, alternating image/text spread: a full-height photograph on one side and a large typographic body on the other. The first body is copper; the rest alternate espresso and cream.
- **Image-led method.** The V60 photograph becomes a full-bleed left panel against a cream timeline; standards are a copper band; the page closes on an espresso invitation with a cream form and copper tasting-room card.
- **Label footer.** The badge returns above a heavy colophon wordmark and espresso link columns.
- **Print details.** Fixed grain overlay, hard offset shadows, ruled bands, ghost numerals, transparent label stamps, and crop-like alignment replace generic shadows and rounded cards.

### 2.4 Images and Brand Label

- `images/label.jpg` is the brand label artwork.
- `images/label-logo.png` is a transparent cutout used in the masthead, cover, and footer.
- Nine coffee photographs are used across Home, the Bean Library, and the Brew Guide. Each has descriptive alt text and a provenance cue; bean cards use per-image `object-position` so faces, drying beds, and horizons stay readable at every crop.
- The badge functions as a recurring print stamp across the cover, masthead, and footer.

---

## 3. Features by Page

### 3.1 Home (`index.html`)

- Full-bleed cover with transparent label stamp, live batch sticker, and two calls to action.
- Copper metrics band: 93°C ideal brew temperature, 18 direct-trade lots, 48-hour dispatch window, with count-up animation (instant under reduced motion).
- Interactive brew calculator:
  - six bean presets;
  - dose 10–40 g;
  - ratio 1:13.0–1:17.5 in 0.5 steps;
  - water temperature 85–96°C;
  - live water total, bloom water, grind guidance, and three-stage schedule;
  - live clarity/body balance bars and dial-in zone.
- Live pour-over stopwatch with Start / Pause / Resume / Reset, stage switching at 0:45 and 1:30, pour cues, and a 2:45 completion state.
- Three-lot pistachio lookbook with overlapping cream caption cards.
- Gear-guide modal listing the four-piece starter bench.

### 3.2 Bean Library (`beans.html`)

- Six full-width, alternating image/text lot spreads with a huge italic index, farm, varietal, process, roast, sensory highlight, slash-separated notes, segmented acidity/body meters, starting recipe, brew tip, and text-link actions.
- Process filters (All / Washed / Natural / Honey) and full-text search across origin, varietal, farm, process, roast, visual cue, highlight, description, and notes.
- Personal tasting flight: save, remove, clear, collapsible tray, count, button states, and polite screen-reader announcements.
- Reusable roast-log modal with harvest window, development-time ratio, suggested grind, brew temperature, and a roaster’s cupping note.
- Pistachio origin comparison table with elevation, process, primary notes, ratio/temperature, and grind.

### 3.3 Brew Guide (`guide.html`)

- Image-led four-stage V60 method: rinse and preheat, bloom, spiraling main pour, gentle swirl and drawdown. Steps are buttons with active state, `aria-pressed`, and contextual guidance.
- Full-width copper extraction targets: water chemistry, target extraction yield, filter and flow.
- Numbered troubleshooting accordion covering sourness, bitterness, water minerals, and post-roast rest.
- Cupping / wholesale inquiry form:
  - labelled fields, required states, email/date validation;
  - future-date floor;
  - flavour checkboxes;
  - 250-character counter;
  - inline error alert, success alert, and inquiry summary.
- Espresso invitation section with a cream form card and copper tasting-room card; opening-hours table and keyless OpenStreetMap embed.

---

## 4. Interactions (jQuery 3.7.1)

- Random coffee-science tip with dismiss.
- Animated metric counters.
- Bean preset selection, dose/ratio/temperature sliders, and live brew schedule.
- Brew stopwatch with a single interval, pause/resume, reset, and completion state.
- Live catalog rendering, process filtering, search, and empty state.
- Tasting-flight save/remove/clear and collapsible tray.
- Roast-log modal populated from `js/data.js`.
- Four-stage timeline with contextual tips.
- Form validation, character counter, error/success alerts, and summary.
- Scroll-aware masthead, mobile-menu auto-close, and back-to-top control.
- All behavior is scoped in an IIFE; dynamic text is escaped before insertion.

---

## 5. Accessibility and Responsive Design

### Accessibility

- Skip-to-content link on all pages.
- Semantic landmarks, heading order, figure/figcaption, table captions, and form labels.
- `aria-live` regions scoped to the status that changed, not whole catalogs.
- `aria-expanded`, `aria-pressed`, `aria-invalid`, `aria-valuenow`, timer roles, and iframe titles.
- Visible focus rings that adapt to light, copper, and dark surfaces.
- `prefers-reduced-motion` disables counters, fades, slides, and smooth scrolling.
- Descriptive alt text and a clear inquiry-form disclosure.

### Responsive

- Desktop full-bleed compositions up to the 1440px container cap.
- Calculator stack below 1280px; lookbook stacks below 1024px.
- Portrait tablets collapse the masthead, cover, guide spread, and lot spreads below 992px.
- Mobile cover, stacked metrics, single-column calculator readout, and one-column lot spreads below 768px.
- Type, padding, and action layouts tighten below 576/420px.
- The origin comparison table becomes horizontally scrollable on narrow screens.

---

## 6. Project Structure

```text
brewlab-roasters/
├── index.html
├── beans.html
├── guide.html
├── README.md
├── css/
│   └── style.css
├── fonts/
│   ├── Fraunces-Variable.ttf
│   ├── Fraunces-Italic-Variable.ttf
│   ├── DMSans-Variable.ttf
│   ├── JetBrainsMono-Variable.ttf
│   ├── OFL-Fraunces.txt
│   ├── OFL-DMSans.txt
│   └── OFL-JetBrainsMono.txt
├── js/
│   ├── data.js
│   └── main.js
└── images/
    ├── label.jpg
    ├── label-logo.png
    ├── hero-pourover.jpg
    ├── bean-ethiopia.jpg
    ├── bean-colombia.jpg
    ├── bean-panama.jpg
    ├── bean-kenya.jpg
    ├── bean-guatemala.jpg
    ├── bean-costa-rica.jpg
    ├── brew-v60-steps.jpg
    └── tasting-room.jpg
```

---

## 7. Run Locally

1. Open a terminal in the project root.
2. Start a static server:

   ```bash
   python3 -m http.server 8000
   ```

   or use VS Code Live Server.
3. Visit `http://localhost:8000/`.
4. Test all three pages at desktop, tablet, and phone widths.

Opening `index.html` directly also works, but a local server is recommended for consistent font and map behavior.

### Fonts

The four used TTFs are bundled and declared at the top of `css/style.css`. Google Fonts is retained as a fallback. The local files are:

- Fraunces Variable / Italic
- DM Sans Variable
- JetBrains Mono Variable

All three families are SIL Open Font License 1.1. The `OFL-*.txt` files are the licence texts, not font files; keep them with the binaries or move them to a dedicated `licenses/` folder.

### Images

Keep the lowercase filenames exactly as shown. Bean cards read `image`, `imageAlt`, `visualCue`, and `highlight` from `js/data.js`; the visual cue is searchable. `label.jpg` is the original brand label; `label-logo.png` is the transparent cutout used by the interface.
---

## 8. Data and Content

`js/data.js` is the single source for:

- six coffee lots (origin, farm, process, roast, elevation, varietal, notes, ratio, temperature, acidity/body, image, alt text, provenance cue, sensory highlight, brew tip, harvest, DTR, grind, cupping note);
- five coffee-science tips used by the rotating strip.

The six lots are Ethiopia Worka Sakaro, Colombia El Diviso, Panama Finca Hartmann, Kenya Othaya AA, Guatemala Bella Vista, and Costa Rica La Candelilla.

---

## 9. Content and Demo Limitations

- The inquiry form is a front-end demonstration. It displays a local confirmation and summary but does not send email or reserve a seat.
- The OpenStreetMap embed shows the general West Bund area rather than a specific street address.
- Bean provenance, roast metrics, and cupping notes are original editorial content created for this concept rather than live commercial telemetry.
- The clarity/body percentages are an illustrative dial-in heuristic, not measured TDS or extraction yield.
- The “live roast batch” sticker and roastery metrics serve as editorial storytelling rather than real-time production data.

---

## 10. Credits

- Design, copywriting, and front-end development: project author.
- Brand badge & coffee photography: curated and prepared by the project author.
- Fonts: Fraunces, DM Sans, and JetBrains Mono under the SIL Open Font License 1.1.
- Framework and libraries: Bootstrap 5.3.3, Bootstrap Icons 1.11.3, jQuery 3.7.1.
- Map: OpenStreetMap contributors.