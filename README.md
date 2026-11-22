# Unit Converter

A free unit converter for length, weight, temperature and volume. Convert both ways, swap units in one tap, and see the answer live as you type.

## Features

- **Four categories** — length (8 units), weight (7 units), temperature (°C/°F/K), volume (10 units)
- **Two-way conversion** — both boxes are editable; type on either side and the other converts
- **Swap button** — one tap flips the conversion direction
- **Live results** — no calculate button; the formula line shows the conversion as you type
- **Common conversions** — one-tap presets per category (e.g. 1 km → 1000 m, 0 °C → 32 °F)

## Examples

- 1 km = 1000 m
- 0 °C = 32 °F
- 1 kg ≈ 2.2046 lb
- 1 gallon ≈ 3.7854 litres

## Run locally

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Or just open `index.html` in a browser — there is no build step and no dependency beyond Google Fonts.

## Deploy

Static site — drop the folder on any static host (GitHub Pages, Netlify, Vercel) and it works.

## Tech

Plain HTML, CSS and JavaScript. Zero dependencies except Google Fonts.
