# Editing the Inky Paws catalogue

Make ordinary content changes in `catalog-data.js`. Refresh the page after saving. Keep IDs unique and preserve JavaScript punctuation.

- **Section titles and introductions:** edit `sections[].title` and `intro`. Keep `id` and `slug` unchanged; slugs match page folders.
- **Subcategory titles and order:** edit `subcategories`. `sectionId` connects each group to a section. Teacher level names and descriptions are in `levels`.
- **Products and workshops:** edit `products`. `title`, `publisher`, `audience`, `shortDescription` (hover/focus), and `fullDescription` (detail view) control content. Leave unknown information blank. Keep workshop `level: null` until placement is decided; use `subcategoryId: "current-workshops"` for these cards. Later set `level` to a level ID to display a workshop in that group.
- **Images:** place an image in `assets/`, then set `image` to its project-root-relative path, for example `assets/my-cover.jpg`. Update `imageAlt` to describe it. All Year covers are shown in full with `object-fit: contain`. Seasonal promotional images use square frames; use square source images to keep the full artwork visible. Other product covers use 4:3 frames. Missing or broken images fall back to the neutral placeholder. Section covers also use `image` and `imageAlt`.
- **Add a product:** copy a product object in `products`, give it a unique `id`, set `sectionId` and `subcategoryId` to the appropriate IDs, and edit its content. Use `status: "active"` to display it. For winter products, use `sectionId: "winter-lessons"` and omit `subcategoryId` to list them under Resources. The autumn section keeps its own `activeProductIds` list.
- **Order:** change `order` on sections, subcategories, levels, or products. Lower numbers appear first.
- **Hide or restore:** set a product's `status` to `"hidden"` or `"draft"` to remove it from public grids and search. Restore with `"active"`. Keep old seasonal products in the data. For sections, `visible: false` hides the collection from the homepage and shop search while keeping its page and active products available at the direct URL. A hidden subcategory still hides its products.
- **Change the season:** set `visible: true` on the seasonal section to feature, and set the others to `false`. The first visible seasonal section by `order` appears in the homepage promotion. Each section supplies its own season label, introduction and artwork.

Normal updates do not require changes to `index.html`, the section `index.html` files, `catalog.js`, `catalog.css`, `site-shell.js`, or `site.css`. The latter two share the original header, typography, palette, and chat widget across catalogue pages. Creating an entirely new main section also requires a page folder using an existing section page as its template with the new `data-section` ID.

Preview from the repository folder with `python3 -m http.server 8000`, then open `http://localhost:8000`. GitHub Pages publishes the static files from the repository’s configured source branch.
