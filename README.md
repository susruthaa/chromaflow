# ChromaFlow — Color Palette Generator & Live Previewer

A modern, lightweight **Color Palette Generator** built for simple, clean web design. Generate harmonious 5-color palettes, copy HEX codes with one click, preview them live on a realistic sample webpage, and get tailored palette recommendations from any website URL.

---

## Features

* **Harmonious 5-Color Generation:** Instantly creates balanced palettes mapped to real UI roles: **Primary Brand, Secondary/Accent, Background, Surface/Card, and Text**.
* **Harmony Rules:** Switch between *Analogous, Complementary, Triadic, Monochromatic, Pastel,* and *Earthy* styles.
* **Lock & Shuffle:** Lock individual swatches to keep your favorites while pressing the **Spacebar** (or clicking Generate) to shuffle the rest.
* **One-Click Copy:** Click any swatch or HEX code to copy it to your clipboard with an instant toast notification.
* **WCAG Contrast Indicator:** Displays a live contrast ratio badge comparing your Text color against your Background color so readability stays front and center.
* **Live Sample Webpage Preview:** Watch your palette update in real time across a realistic mini-webpage featuring a navbar, hero section with CTAs, 3-card feature grid, and footer.
* **Website URL Palette Recommender:** Paste a website URL to analyze its domain/category and get a recommended palette with a brief explanation—complete with a 1-click **"Apply to Preview"** button and a graceful fallback selector if CORS blocks direct fetching.
* **Light / Dark Preview Toggle:** Test how your colors behave in both light and dark UI modes.

---

## Sample Palette (Default Clean Theme)

| Role | Color Name | HEX Code | Purpose |
| :--- | :--- | :--- | :--- |
| **Background** | Alabaster White | `#F8FAFC` | Main page canvas |
| **Surface / Card** | Pure White | `#FFFFFF` | Cards, navbars, modals |
| **Text** | Slate Charcoal | `#0F172A` | Headings & readable body copy |
| **Primary Brand** | Royal Indigo | `#4F46E5` | Main buttons, links, active states |
| **Secondary / Accent** | Soft Teal | `#0D9488` | Highlights, badges, secondary CTAs |

---

## Getting Started

### 1. Clone the repository
```bash
git clone [https://github.com/your-username/chromaflow-palette-generator.git](https://github.com/your-username/chromaflow-palette-generator.git)
cd chromaflow-palette-generator

2. Run the project
If built with plain HTML/CSS/JS: Simply open index.html in your browser (or use the Live Server extension in VS Code).

If built with Vite / React:
npm install
npm run dev
