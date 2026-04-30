# RieNevan Website (React + Tailwind CSS)

Responsive website implementation based on the provided Figma, built with React, TypeScript, Vite, and Tailwind CSS.

## Run Commands

- `npm install`
- `npm run dev`
- `npm run lint`
- `npm run build`
- `npm run preview`

## Route Map

- `/` - Homepage
- `/shop` - Product listing
- `/about` - About us
- `/product/:slug` - Product detail page

## Project Structure

- `src/layouts` - Shared shell (`Header`, `Footer`, `MainLayout`)
- `src/pages` - Route pages (`HomePage`, `ShopPage`, `AboutPage`, `ProductDetailPage`)
- `src/components` - Reusable UI and product components (`Button`, `Tag`, `SectionContainer`, `GridColumns`, `ProductCard`)
- `src/data` - Static JSON data and query helpers
- `src/types.ts` - Shared domain types

## Static Data Design

v1 uses local JSON under `src/data`:

- `products.json` - Product catalog details
- `collections.json` - Homepage collection sections
- `siteContent.json` - Hero, footer, and copy blocks
- `index.ts` - Helper accessors (`getProducts`, `getProductBySlug`, etc.)

## API Migration Path (Post-v1)

The data access layer is already isolated in `src/data/index.ts`. To move to real APIs:

1. Replace JSON imports with HTTP calls in data helper functions.
2. Keep function signatures stable (`getProducts`, `getProductBySlug`) to avoid page-level refactors.
3. Introduce loading/error states in pages after async fetch is added.
