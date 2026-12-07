# Bundle Builder

A React prototype of a multi-step security-system bundle builder: a four-step accordion on the left and a live "Your security system" review panel on the right. Built from the supplied Figma file and `project_requirement.md`.

## Tech stack

- React 19 + JavaScript (no TypeScript)
- Vite
- Plain CSS (one stylesheet, `src/index.css`)
- Local JSON data (`src/data/products.json`)
- Browser `localStorage` for "Save my system for later"

No other runtime dependencies (no router, state library, CSS framework or HTTP client).

## Run it

```bash
npm install
npm run dev      # development server (default http://localhost:5173)
npm run build    # production build into dist/
npm run preview  # serve the production build locally
npm run lint     # ESLint
```

## Project structure

```
src/
  App.jsx                  all shopper state (quantities, active variants, open step) + save logic
  index.css                design tokens, layout, components, responsive rules
  data/products.json       steps, products, variants, prices, review config, seed state
  utils/
    catalog.js             reads the JSON, resolves image/icon files, quantity keys
    pricing.js             review lines, totals, savings, price formatting (all in cents)
    storage.js             save / load / validate the saved system in localStorage
  components/
    Builder.jsx            the four steps
    StepSection.jsx        one accordion step (header, count, chevron, Next button)
    ProductCard.jsx        one card, rendered from a product object
    VariantSelector.jsx    colour chips
    ReviewPanel.jsx        the right-hand summary, total, checkout, save link
    ReviewLine.jsx         one review line
    common/                pieces shared by cards and review lines
      QuantityStepper.jsx  the +/- control used on cards and review lines
      PriceBox.jsx         struck compare price + active price
      Icons.jsx            chevron, plus, minus
  assets/images/           product images exported from Figma
  assets/icons/            step, delivery and plan icons exported from Figma as SVG
```

## Important implementation decisions

- **One source of truth.** `App.jsx` holds `quantities` as a flat object keyed by `"productId:variantId"` (or just `productId` for products without variants). Cards and review lines both read and write it, so they can never disagree.
- **Variants.** Each variant has its own key, so Red/Blue-style quantities are independent. `activeVariants` only records which chip is selected; the card stepper reads/writes the active variant's key. Every key above zero becomes its own review line.
- **JSON-driven.** No per-product markup. One `ProductCard` renders every product; optional fields (badge, description, variants, compare price) decide which elements appear.
- **Money in cents.** Sums are done in integer cents, then formatted.
- **Totals.** Total = sum of line prices (the plan's monthly price included, as in the design: `$187.89`). The struck-through price = sum of compare-at prices (or the price where there is none). Savings = difference. Shipping is shown as `$5.99 → FREE` and is not part of the sums (this reproduces Figma's `$238.81 / $187.89 / $50.92`).
- **Save for later.** Clicking the link writes `{ quantities, activeVariants, openStepId }` to `localStorage`. On load, saved data is validated against the catalog (unknown keys are ignored) and used instead of the seed state.
- **Layout vs. Figma.** The two-column 1440 frame (768px builder + 399px review) is the desktop layout. Between 701px and 1239px the layout follows the wide Figma frame: the review panel sits under the builder with two inner columns, and the product cards become vertical cards in a row (they wrap when the screen is too narrow for five). Below 700px everything is a single column, matching the 390px frame.

## Decisions made where Figma/the requirements were silent

- **Pan v3 price.** Figma shows `$39.98 / $34.98` on its card but `$57.98 / $47.98` for quantity 2 in the review. To load looking exactly like Figma, the product has card prices (`price`, `compareAtPrice`) and separate review unit prices (`reviewPrice`, `reviewCompareAtPrice`). This is the only product where they differ.
- **Steps 2–4 content.** Figma only designs step 1 expanded. Steps 2–4 reuse the same card with the only real data available (the review-panel items). Per-unit prices there are derived from Figma's line totals (e.g. Motion Sensor `$59.98 / 2 = $29.99`). No descriptions or badges were invented.
- **Plan card.** The plan can only be 0 or 1 (`maxQuantity: 1`), using the existing stepper. The Sense Hub is `required`, so its steppers are disabled (as in the review panel in Figma).
- **Last step.** Step 4 has no "Next" button since there is no step 5.
- **Review variant names.** A line shows the colour (e.g. "Wyze Cam v4 – Black") only when needed to tell lines apart or when it is not the default colour, so the initial state matches Figma.
- **Feedback messages.** A small status line under "Save my system for later" confirms a save and the (placeholder) checkout click.
- **"as low as $19.19/mo".** The financing formula is not specified, so this text is static data in the JSON and does not change with the total.

## Tradeoffs / unfinished

- **Fonts.** Every font file in `src/assets/fonts` is its own font family (`Gilroy Light/Regular/Regular Italic/Medium/SemiBold/Bold/Heavy` and `TT Norms Pro Thin/Light/Normal/Medium/DemiBold/Bold/ExtraBold/Black`), declared with `@font-face` at the top of `index.css`. `:root` holds one variable per weight (`--font-medium`, `--font-semibold`, `--font-italic`, `--font-ttnorms-bold`, ...) and each rule that needs a weight uses that variable instead of `font-weight`. The TT Norms Pro files supplied are the Serif Trial family, so the Checkout button uses Gilroy Bold (`--font-bold`) to stay sans-serif like the Figma button.
- **Icon colours.** The +/- and chevron colours come from Figma style tokens that are not stored in the file; `#525963` (a colour used in the file) is used.
- **"Learn More"** links have no destination in the design, so they do nothing.
- **Cam v4 minus button.** Figma draws it in the disabled style at quantity 1. In the app the disabled style is used at quantity 0 only (the logical state).
- The wide Figma frame is 1213px; on real screens the vertical cards flow in an auto-fit grid, so fewer than five fit per row on narrow tablets.
- Verified manually in Chrome (interactions, persistence, 1440 / 768 / 390 widths, console clean). There are no automated tests.
