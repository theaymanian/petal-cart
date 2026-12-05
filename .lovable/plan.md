# Adam Flowers storefront redesign

## User-facing changes
- Replace the current restrained storefront presentation with a distinctive editorial flower-atelier look and a short, silent looping floral video in the home header. Keep a still-image fallback and respect reduced-motion settings.
- Add a responsive Shop mega menu that surfaces every saved category with a representative flower image and product count; provide a compact equivalent on mobile.
- Add seeded Red, Blue, Blush, and Ivory flower collections while preserving the existing occasion categories. Give each collection its own full-page background treatment on the shop and matching product detail pages.
- Make homepage category discovery visual and direct shoppers into the matching collection.

## Technical details
- Add optional color-theme metadata to categories and use semantic CSS/Tailwind tokens for the collection surfaces and accents.
- Add new seed categories/products through a one-time additive localStorage migration. Preserve existing admin edits and do not overwrite or repeatedly restore user-managed data.
- Store generated media in project assets; the hero video will be muted, looping, inline, and paired with a still fallback.
- Verify collection links, product detail themes, mobile/desktop menu behavior, and persistence after refresh.
