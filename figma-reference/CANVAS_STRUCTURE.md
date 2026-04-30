# RieNevan Figma Canvas Structure

Source: https://www.figma.com/design/wChCT8uXO2wTDDdRVa44Sb/RieNevan?node-id=8119-3051
File key: `wChCT8uXO2wTDDdRVa44Sb`
Canvas node: `8119:3051` — "Prototype"

---

## Pages (Frames on canvas)

| Node ID       | Frame Name          | Width | Height | Route         |
|---------------|---------------------|-------|--------|---------------|
| 8818:15787    | Homepage            | 1440  | 6957   | /             |
| 8818:15708    | Cửa hàng            | 1440  | 1714   | /shop         |
| 8818:15651    | About us            | 1440  | 2797   | /about        |
| 8818:15619    | Sản phẩm-allwhite   | 1440  | 4657   | /product/:slug|
| 8892:4193     | Sản phẩm-ezrun      | 1440  | 4573   | /product/:slug|
| 8892:6984     | Sản phẩm-miditadi   | 1440  | 2705   | /product/:slug|

---

## Homepage Sections (8818:15787)

- Header (y=0, h=68)
- Hero / "1" (y=68, h=850) — node `8818:15788`
  - Grid full, Ellipse decoration, Component 42 (hero copy), QR element
- Section "1" (y=918, h=850) — editorial product showcase
- Section "2" (y=1768, h=850) — lifestyle imagery + product name
- Section "3" (y=2618, h=850) — MIDITADI collection, 3-col product grid, Button
- Carousel (y=3468, h=850) — slow scrolling carousel
- Section "4" (y=4318, h=850) — Snap Classic 2 collection, 3-col product grid
- "Đế giày" (y=5168, h=850) — sole technology showcase
- Section "6" (y=6018, h=612) — "Make Yourself" text animation block
- Footer (y=6626, h=331)

## Shop Page Sections (8818:15708)

- Header (y=0, h=68)
- Heading: "Tất cả sản phẩm" (x=20, y=144)
- Intro text (x=710, y=144) — right side
- Product grid (y=292, h=699) — 6×3 grid (233px squares each, 18 slots total)
- Footer (y=1383, h=331)

## Product Detail Sections (allwhite example, 8818:15619)

- Header (y=0, h=68)
- Left-table card instance (x=20, y=68, w=691, h=653)
- Card instance full-width (x=21, y=68, w=1399, h=653)
- Info block right side (x=710, y=720, w=711)
  - Product description text
  - Image frames (652px tall each)
- Footer (y=4326, h=331)

## About Page Sections (8818:15651)

- Header (y=0, h=68)
- Hero band with brand typography (y=220)
- Horizontal rule + corner markers (y=643, h=20)
- Editorial section (y=653, h=1138)
  - Full-width image block
  - Story text (Câu chuyện): "Rienevan sinh ra từ nhịp sống đường phố Việt Nam..."
  - CTA component
- Collaboration section (x=730, y=1823)
  - "[ Cộng tác ]" heading
  - Two-column collaboration text
- Video/image frame with decorative vectors (x=20, y=1839)
- Footer (y=2466, h=331)

---

## Reusable Instances

- `Header` — used on all pages, h=68
- `Footer` — used on all pages, h=331
- `Card` — full-width product hero card (w=1399, h=653)
- `Left-table` / `Right-table` — product image panel (w=691, h=653)
- `Button-new` — CTA button
- `Component 80` — story CTA link

---

## Footer Content (all pages)

- Tagline: "Crafted with Vision Connected by Culture"
- Links: Trang chủ / Cửa hàng / About us
- Socials: Instagram / Facebook / Shopee
- Contact: +84 777521722
- Policy: Chính sách đổi trả
