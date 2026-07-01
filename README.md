# Trilogix Website

Official website for **Trilogix** — a CPRI Approved Electrical Panel Manufacturing & Automation Company (SSI Unit) based in Hyderabad.

Built with plain **HTML, CSS and JavaScript** (no build step required).

## Structure

```
├─ index.html          # Home page (Hero, Products, Services, Gallery, About, Contact)
├─ products.html       # Detailed product descriptions
├─ css/styles.css      # Styles (responsive)
├─ js/main.js          # Menu, contact form, footer year
└─ assets/images/
   ├─ logo.png         # Company logo
   └─ products/        # Product & gallery images (SVG placeholders — replace with real photos)
```

## Products

PCC · MCC · PLC · APFC · Fire Hydrant · IP54 Control · Distribution · AC Drive panels.

## Run locally

```bash
python -m http.server 8080
# then open http://localhost:8080
```

## Replacing sample images

1. Add your photos to `assets/images/products/` (JPG or PNG).
2. Update the matching `src="..."` paths in `index.html` and `products.html`.

## Deploy (GitHub Pages)

Repo **Settings → Pages → Branch: `main` / root**. The site publishes automatically.

## Contact

Mr. Ch. V. Siva Kumar — info@trilogix.in / sivakumar@trilogix.in
Mobile: 9849390393 / 8297319593 / 9502517308
