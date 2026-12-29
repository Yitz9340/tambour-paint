# Tambour fan colours, unofficial tool

A small offline-first web app for picking colours from a Tambour fan deck and working out
how much paint and primer to buy. Personal tool. It is not made, approved or endorsed by
Tambour, and it carries no Tambour logo.

## What it does

- Search 1,655 colours by code (partial codes work, 1557 finds 1557P) or by English name.
- Colour detail: large swatch, code, English name, hex, Hebrew name where Tambour publishes one.
- Two colours side by side.
- A flat room diagram with five assignable surfaces: walls, door wall, door, ceiling, trim.
- A photo view: choose or shoot a photo of a room, then tap or drag on a surface and the app
  fills that area and swaps in the Tambour colour, keeping the photo's light and shade. Separate
  areas for walls, door wall, door, ceiling and trim, a colour tolerance, and undo per gesture.
  The photo stays on the device: no upload, no server, and it works with no signal.
- Saved palettes, stored on the device.
- A paint calculator: wall, ceiling, door and trim areas, coats, litres of topcoat and primer,
  and how many cans at the sizes the shop sells.
- Shopping list you can copy or save.

## Data

- Colours: `colours.json`, verified against Tambour fan data on 28 December 2026.
- Coverage: `products.json`, from Tambour technical sheets read the same day. Each product
  carries the URL of its sheet.

Coverage rules applied: a topcoat figure on the sheet is per litre for the two-coat system,
primer figures are per single coat, a practical factor of 0.75 is applied, and Supercryl M.D
covers about half on a textured surface.

## Running it

It is a static site. Serve the folder over HTTP, for example `python3 -m http.server`, and open
`index.html`. The service worker caches everything on the first load, so it then works with no
network. On Android, use "Add to home screen".

No accounts, no analytics, no tracking, no external requests. The photo view runs entirely in
the browser on a canvas; nothing is uploaded.
