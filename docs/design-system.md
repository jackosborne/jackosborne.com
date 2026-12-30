# Jack Osborne Portfolio Design System

> Status: baseline derived from the homepage and About page on August 6, 2026.
> Blog patterns reviewed against the October 9–10, 2026 changes, including navigation, optional artwork, age notices, metadata, supplement, pagination, and editorial links.
> This document records the design language already present in the site and turns it into guidance for future pages. Where the implementation is still exploratory, that is called out explicitly.

## Source of truth

This document is the human- and AI-readable source of truth for design intent, usage, and constraints. The canonical, machine-readable values are defined in [`src/_/css/tokens.css`](../src/_/css/tokens.css). When this document and the CSS differ on an exact value, `tokens.css` governs the rendered site and the discrepancy should be resolved by updating this document.

- Global and semantic token values belong in `tokens.css`, not in component styles.
- Component-specific custom properties stay with their component unless they become reusable across the site.
- Project identity colors remain local to project content and must not become global interface accents.
- An approved change to a reusable token or pattern must update both the implementation and the relevant guidance here.

<!-- DESIGN-TOKENS:START -->
## Generated token reference

This section is generated from `src/_/css/tokens.css`. Do not edit it manually. Change the CSS tokens, then run `npm run tokens:docs`.

| Token | Light/default | Dark override |
|---|---|---|
| `--font-base` | `-apple-system, BlinkMacSystemFont, "Inter Web", "Inter Fallback", "Helvetica Neue", Arial, sans-serif` | — |
| `--font-display` | `var(--font-base)` | — |
| `--font-mono` | `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace` | — |
| `--font-size-xs` | `0.75rem` | — |
| `--font-size-sm` | `0.875rem` | — |
| `--font-size-base` | `1rem` | — |
| `--font-size-md` | `1.25rem` | — |
| `--font-size-lg` | `1.875rem` | — |
| `--font-size-hero` | `clamp(2.125rem, 5vw, 3rem)` | — |
| `--font-size-product-title` | `clamp(1.375rem, 2.4vw, 1.75rem)` | — |
| `--font-size-card-label` | `1rem` | — |
| `--font-size-prose` | `1.0625rem` | — |
| `--font-size-lead` | `1.125rem` | — |
| `--font-size-utility` | `0.875rem` | — |
| `--line-height-xs` | `1.45` | — |
| `--line-height-base` | `1.5` | — |
| `--line-height-relaxed` | `1.625` | — |
| `--line-height-md` | `1.25` | — |
| `--line-height-xl` | `1.1` | — |
| `--line-height-display` | `0.98` | — |
| `--font-weight-normal` | `400` | — |
| `--font-weight-medium` | `500` | — |
| `--font-weight-semibold` | `600` | — |
| `--tracking-sm` | `0.01em` | — |
| `--tracking-base` | `0` | — |
| `--tracking-lg` | `-0.02em` | — |
| `--tracking-xl` | `-0.025em` | — |
| `--color-dark-ink` | `#ffffff` | — |
| `--color-dark-ink-muted` | `#abb0bb` | — |
| `--color-dark-stage` | `#3e4045` | — |
| `--color-dark-stage-hover` | `#494c52` | — |
| `--color-canvas` | `#ffffff` | `#24262a` |
| `--color-ink` | `#111111` | `var(--color-dark-ink)` |
| `--color-ink-muted` | `#6e6e73` | `var(--color-dark-ink-muted)` |
| `--color-stage` | `#f5f5f7` | `var(--color-dark-stage)` |
| `--color-stage-hover` | `#ebebed` | `var(--color-dark-stage-hover)` |
| `--color-divider` | `rgba(17, 17, 17, 0.08)` | `rgba(255, 255, 255, 0.12)` |
| `--color-image-surface` | `#fafafa` | `#2b2d32` |
| `--color-focus` | `#333333` | `#ffffff` |
| `--color-white-glass` | `rgba(255, 255, 255, 0.92)` | `rgba(36, 38, 42, 0.92)` |
| `--color-subtle-fill` | `rgba(0, 0, 0, 0.06)` | `rgba(255, 255, 255, 0.1)` |
| `--color-subtle-fill-hover` | `rgba(0, 0, 0, 0.1)` | `rgba(255, 255, 255, 0.16)` |
| `--focus-ring-width` | `2px` | — |
| `--focus-ring-offset` | `3px` | — |
| `--link-decoration-thickness` | `1px` | — |
| `--link-underline-offset` | `0.14em` | — |
| `--floating-control-inset` | `0.35rem` | — |
| `--floating-control-inset-mobile` | `0.25rem` | — |
| `--floating-control-button-padding` | `0.85rem 1.2rem` | — |
| `--floating-control-button-padding-mobile` | `0.8rem 1rem` | — |
| `--floating-control-button-height` | `2.75rem` | — |
| `--color-link` | `var(--color-ink-muted)` | `var(--color-ink-muted)` |
| `--color-link-visited` | `var(--color-ink-muted)` | `var(--color-ink-muted)` |
| `--color-link-hover` | `var(--color-ink)` | `var(--color-ink)` |
| `--color-link-active` | `var(--color-ink)` | `var(--color-ink)` |
| `--color-callout-bg` | `#fff7e5` | `#3a3424` |
| `--color-callout-text` | `#513e10` | `#e8d9b0` |
| `--color-callout-icon` | `#ffa000` | `#ffb703` |
| `--color-brand-fsqcityguide` | `#f94877` | — |
| `--color-brand-fsqswarm` | `#ffa633` | — |
| `--space-1` | `8px` | — |
| `--space-2` | `16px` | — |
| `--space-3` | `24px` | — |
| `--space-4` | `32px` | — |
| `--space-5` | `40px` | — |
| `--space-6` | `48px` | — |
| `--space-7` | `56px` | — |
| `--space-9` | `72px` | — |
| `--space-12` | `96px` | — |
| `--space-16` | `128px` | — |
| `--spacing-unit` | `var(--space-1)` | — |
| `--anchor-offset` | `var(--space-4)` | — |
| `--layout-gap` | `0.625rem` | — |
| `--radius-xsmall` | `4px` | — |
| `--radius-small` | `12px` | — |
| `--radius-card-mobile` | `24px` | — |
| `--radius-card` | `32px` | — |
| `--radius-pill` | `999px` | — |
| `--ease-expressive` | `cubic-bezier(0.16, 1, 0.3, 1)` | — |
| `--ease-media` | `cubic-bezier(0.22, 1, 0.36, 1)` | — |
| `--duration-instant` | `120ms` | — |
| `--duration-fast` | `180ms` | — |
| `--duration-base` | `300ms` | — |
| `--duration-slow` | `420ms` | — |
| `--duration-entrance` | `1000ms` | — |
| `--scale-surface-press` | `0.99` | — |
| `--scale-control-press` | `0.97` | — |
| `--audio-blur` | `12px` | — |
| `--audio-sat` | `1.35` | `1.2` |
| `--audio-bright` | `1.05` | `0.95` |
| `--audio-fill` | `color-mix(in oklab, canvas 24%, transparent)` | `color-mix(in oklab, canvasText 14%, transparent)` |
| `--audio-milk` | `color-mix(in oklab, canvas 16%, transparent)` | `color-mix(in oklab, canvasText 10%, transparent)` |
| `--audio-stroke` | `color-mix(in oklab, canvasText 8%, transparent)` | `color-mix(in oklab, canvasText 40%, transparent)` |
<!-- DESIGN-TOKENS:END -->

## Design intent

The portfolio is a quiet, image-led record of product design work. Its interface should feel precise, personal, and editorial: generous space, direct language, strong product imagery, and very little decorative UI.

Use semibold (`600`) for semantic `<strong>` emphasis so important prose is clearly distinguishable from normal body text. Reserve medium (`500`) for quieter interface emphasis and established roles such as monospaced `.mono` content.

The work is the visual focus. Navigation and supporting copy recede; project stages act like neutral gallery walls. The visual language borrows the restraint and typographic confidence of Apple product pages, but it is not an Apple replica. The portfolio's distinct character comes from its chronological case-study structure, warm personal copy, large rounded canvases, and the Greenock topographic motif.

### Core principles

1. **Let the work lead.** Product imagery should carry more visual weight than labels, controls, or ornament.
2. **Use space as structure.** Separate major ideas with generous vertical rhythm instead of rules, background bands, or extra chrome.
3. **Keep the frame neutral.** White, near-black text, and a soft cool gray create the gallery around the work. Product artwork supplies most of the color.
4. **Be understated, not anonymous.** The Greenock topography, first-person biography, and career chronology give the minimal system a specific voice.
5. **Prefer a few deliberate behaviors.** Page entrance, project hover, and the topographic reveal are enough. Motion should clarify focus and reward attention.
6. **Stay accessible by default.** Preserve semantic headings, visible keyboard focus, reduced-motion support, readable type, and useful alternative text.

## Content design

The site's writing should feel like the person behind the work: thoughtful, direct, candid, and quietly confident. It should explain without performing expertise and be personal without becoming self-promotional.

Concise is a writing discipline, not a requirement that every passage be short. Interface and introductory copy should be compact; essays may take the space needed to develop an idea.

### Voice

- **Direct:** Say the important thing early and prefer plain language.
- **Warm:** Write like a person, not a company or a personal brand.
- **Reflective:** Show the reasoning, uncertainty, and lessons behind the work.
- **Precise:** Use concrete details and distinguish personal contribution from team outcomes.
- **Understated:** Let the work establish credibility. Avoid inflated claims, promotional language, and unnecessary superlatives.

### Tone by context

The tone may change with the reader's needs, but the underlying voice should remain recognizable.

| Context | Tone |
|---|---|
| Homepage and navigation | Concise, welcoming, assured |
| Case studies | Clear, evidence-led, reflective |
| About and personal writing | Candid, conversational, thoughtful |
| Instructions and controls | Brief, literal, action-oriented |
| Empty or unavailable states | Human and lightly playful when appropriate |
| Errors | Calm, specific, and helpful |

### Interface copy

- Use sentence case for headings, buttons, navigation, and labels.
- Begin action labels with a specific verb, such as “View project,” “Read article,” or “Filter tickets.”
- Prefer the action itself over procedural labels such as “Submit,” “Confirm,” or “Continue.”
- Avoid “Click here,” “Learn more,” and other labels that lose meaning outside their immediate visual context.
- Keep labels as short as clarity allows. Do not impose a character limit when it would make the wording vague.
- Use contractions where they sound natural.
- Do not use exclamation marks to manufacture enthusiasm.

### Errors and unavailable content

When the site needs to explain a problem:

1. State what happened in plain language.
2. Explain the cause when it is known and useful.
3. Give the reader a clear next action.
4. Do not blame the reader or expose implementation details.

For example: “The map couldn't be loaded. Check your connection and try again.”

### Case studies

- Write in the first person when describing personal decisions or contributions.
- Use “we” only for genuinely collaborative work.
- Explain the problem and constraints before presenting the solution.
- Describe decisions and tradeoffs, not only finished screens.
- Support outcome claims with evidence where available.
- Do not imply sole ownership of team work.
- Prefer specific results over promotional adjectives.

### Terminology

- Use the official capitalization of names and products, including Foursquare, City Guide, Swarm, Labs, Savewise, and Work With Me.
- Use “case study” for a detailed account of a project's context, process, and outcome. Use “project” for the work itself or for a shorter portfolio entry.
- Avoid promotional shorthand such as “world-class,” “revolutionary,” “pixel-perfect,” and “delightful” unless it appears in a quotation or is supported by a specific, meaningful claim.
- Keep the glossary evidence-based. Add a preferred term when inconsistent language creates ambiguity; do not build a speculative list of forbidden words.

## Foundations

### Color

Use the generated token reference above for exact light and dark values. The guidance below defines how those semantic colors should be used.

- White is the page canvas. Soft off-white is reserved for image surfaces and media compositions that need subtle separation from the page.
- Near-black is used for primary text; avoid pure black for large text fields.
- Muted gray is used for timelines, descriptions, navigation, and footer content.
- Soft gray is the default project stage and subtle divider color.
- There is no global brand accent. Color belongs primarily to project identities and imagery.
- Do not introduce decorative gradients or colored section backgrounds without a content reason.

Project colors are local, not global tokens. Current examples include Savewise near-black, Labs green, Swarm orange, and City Guide pink. They may appear in product logos and artwork but should not leak into shared navigation or controls.

### Dark mode

Dark mode follows the operating-system preference through `prefers-color-scheme: dark`. Components must consume semantic color tokens rather than testing the theme or embedding separate light and dark values.

- Canvas, ink, muted ink, stages, dividers, image surfaces, focus, links, callouts, subtle fills, and audio surfaces have dark-theme equivalents in `tokens.css`.
- Maintain the same hierarchy and restraint in both themes; dark mode is not a separate visual identity.
- Project-owned colors may need local contrast adjustments, but their meaning and ownership do not change.
- New semantic colors require both light and dark values unless their contrast has been verified unchanged in both themes.

### Typography

Use the system San Francisco family on Apple platforms. Everywhere else (Windows, Android, Linux), use self-hosted Inter, declared as `Inter Web` in `style.css`: Inter 4, Latin subset, one variable file with weight and optical-size axes, `font-display: swap`, and a `size-adjust` tuned so it sets close to San Francisco. Apple devices match the system font first and never download the file. An italic file covers real italics and only downloads on pages that use them. `Inter Fallback` is local Arial with metric overrides, so text keeps its layout while Inter loads; recalculate its values if Inter's `size-adjust` changes. Don't preload either file, because a preload would make Apple devices download it too. Helvetica Neue and Arial remain as last-resort fallbacks.

Use `--font-display` for display roles, `--font-base` for body and interface copy, and `--font-mono` only for genuinely monospaced content.

Long-form reading text (everything inside `.prose`: case studies, blog posts, About, Work With Me) uses `--font-size-prose`, 17px, from 641px up, and the 16px base size on phones, where a larger size would leave too few words per line. Lead text (page introductions, the About lead, a post's first paragraph and standalone case-study quotes) uses `--font-size-lead`: 18px on phones and 20px from 641px up, so it always sits clearly above the body. Interface text (header, footer, buttons, labels, card text) stays at 16px, and utility text at 14px. Inside `.prose`, `--prose-text` holds the current reading size, so a component that sets a smaller context (such as a figure) can return its own text to the reading size. Their canonical fallback stacks live in `tokens.css`.

The site currently uses a deliberately light weight ladder. Large statements are regular rather than bold; supporting labels use medium weight.

| Role | Size | Weight | Line height | Tracking | Use |
|---|---:|---:|---:|---:|---|
| Hero statement | `clamp(34px, 5vw, 48px)` | 400 | 1.08 | 0 | Homepage introduction |
| Page introduction | `clamp(18px, 1.5vw, 20px)` | 400 | 1.5 | 0 | Interior-page descriptions and opening paragraphs |
| Product title | `clamp(22px, 2.4vw, 28px)` | 500 | 1.1 | `-0.02em` | Company or product group |
| Body | 16px | 400 | 1.5 | 0 | Descriptions, details and footer |
| Card label | 16px | 500 | 1 | `-0.01em` | Project reveal label |
| Utility | 14px | 400–500 | 1.45 | 0 to `-0.01em` | Eyebrows and status |

Guidance:

- Keep hero copy concise enough to read as one composed statement.
- Use regular weight for large display text; bold type would make the interface feel more promotional than editorial.
- Use negative tracking only where it is already specified at display sizes.
- Aim for 45–65 characters per line in reading copy. Product descriptions currently cap at `56ch`.
- Preserve `text-wrap: pretty` on body copy and `text-wrap: balance` on H1–H4 (including the homepage hero) and figure captions, as progressive enhancement.
- Dates, years, timelines and timers use `font-variant-numeric: tabular-nums` so figures align and live counters do not shift width.
- Interior pages use one compact intro lockup: a 14px muted eyebrow directly above the H1 with no layout gap, followed by an optional `--font-size-lead` muted description (18px on phones, 20px from 641px) separated by 16px. Blog metadata is the mobile exception: below 768px, leave 12px (`calc(var(--space-1) * 1.5)`) between the date/reading time and title. About’s opening paragraph uses the same description role when no description appears in the header.
- Long-form pages may use the introduction size for their first paragraph, but subsequent body copy returns to the 16px body role.
- Dense, short-paragraph documents such as Work With Me use 20px medium-weight H2s so headings remain proportional to the surrounding copy.
- Case-study figure captions use the 12px monospaced utility treatment at medium weight with normal tracking, echoing numbered section labels without competing with the imagery. A caption's muted secondary line remains normal weight.

### Spacing

The underlying unit is 8px. Small component spacing uses 8, 16, 24, and 32px; composition spacing expands to 48, 56, 72, 96, 128, and 160px.

The canonical scale is `--space-1` through the selected composition steps in `tokens.css`: 8, 16, 24, 32, 40, 48, 56, 72, 96, 128, and 160px. Use the named token rather than repeating its literal value.

Use fluid spacing for large canvases:

- Card inset: `clamp(24px, 5vw, 72px)`
- Card label inset: `clamp(24px, 4vw, 56px)`
- Homepage project gap: 32px on tablet and desktop, 24px on mobile
- Homepage product-group gap: `clamp(64px, calc(12vw - 32px), 128px)` on tablet and desktop; 96px on mobile.

### Grid and page shell

- Maximum content width: `1320px`.
- Shared implementation grid: 24 equal tracks. Four-column compositions map onto it in six-track spans (`1–6`, `7–12`, `13–18`, `19–24`). This preserves quarter-width alignment while allowing six-column archives, asymmetric editorial layouts, and finer placement.
- New homepage compositions may be designed as four conceptual columns, but their Eleventy implementation should align to the 24-track grid rather than introducing a competing grid foundation.
- Desktop page gutter at 1280px and above: `96px`.
- Default/tablet page gutter: `32px`.
- Mobile grid at 640px and below: the header uses two columns. Main content and footer navigation collapse to one column.
- Use `.wrapper` as the shared 1320px width constraint. Header, main, and footer own the shared horizontal gutters: 32px by default and 96px from 1280px. The header switches from its stacked layout to its three-column layout at the same 1280px boundary; main top spacing changes from 96px to 128px there as well. This replaces the separate 1024px shell-spacing transition, avoiding an extra snap during resizing. Homepage component compositions retain their own 1024px breakpoint.
- Use the shared grid rather than introducing page-specific maximum widths without a clear editorial need.

Editorial reading width: shared page introductions, blog posts, case studies, About, the blog archive, the 404 message, and the PechaKucha content anchor share a centered `40rem` maximum reading width at every viewport size. Outer space yields before the reading column narrows; these text areas no longer switch between a half-grid column and full-width prose at 1140px. Introductions and bodies use `.grid.reading-layout`, with their text placed in its middle track. Artwork and case-study banners retain the wider page frame; editorial figures are centred at three widths. Use `.img` for inline media (40rem), `.img.wide` for photography or paired screenshots (60rem), and `.img.breakout` for detailed images that need the full page frame (up to 1320px). All three fit the available space and share the same spacing, corners and captions. Collection grids, the homepage, the check-in application, and the presentation carousel retain their own compositions.

The four-column composition governs alignment more than density; the 24-track implementation provides the placement resolution. Full-width hero and project content span all 24 tracks. A conceptual half-width spans 12 tracks, a quarter-width spans six, and archive layouts may use four-track spans to produce six columns.

### Shape and depth

| Token | Value | Use |
|---|---:|---|
| Small | 12px | Product logos |
| Card mobile | 24px | Project stages at 640px and below |
| Card desktop | 32px | Project stages above 640px |
| Pill | 999px | Get to know me, statuses, compact reveal labels |

Project stages are the dominant shape. Do not scatter rounded containers around ordinary text sections. Pills signal small actions or metadata, not general decoration.

Inline editorial links remain ordinary underlined text. Do not turn a prose link into a pill merely to increase emphasis. Pills are appropriate for compact standalone actions such as Get to know me, picker controls, and View full scan on a ticket reverse.

The shared interface is mostly flat. Avoid shadows on buttons, navigation, text, and project cards. A very soft shadow may be used on a freestanding product logo or an image that genuinely needs separation from its stage, but it should be rare and visually quiet.

## Composition

### Header

The header uses the same centered `40rem` reading column as editorial content, with flexible outer columns, 32px vertical padding on larger screens, and 24px on mobile. In the wide header, breadcrumbs and body text share one left edge. In the compact header, navigation forms a left-aligned group at the page gutter while the body retains its centered reading column.

- “Jack Osborne” occupies the left outer column on every page: a link home on interior pages, and non-interactive current-page text on the homepage. It replaced the earlier “Home” label so interior pages say whose site they are on; keep the label identical on every page.
- The current-page context occupies the central reading column and is generated from page metadata; case studies retain their full `Work / Company / Product / Project` hierarchy.
- On blog posts, “Blog” links to `/blog/` using the shared muted header-link styling and ink-colored underline on hover or keyboard focus. The following year, month, and post title remain non-interactive current-page text in the ink color. On the blog index, “Blog” remains non-interactive current-page text.
- Blog post metadata above the title shows the publication date followed by a middle dot and the estimated reading time (for example, “10th October 2026 · 19 min read”); use equal 8px (`--space-1`) gaps on either side of the dot and keep the dot with the reading time when wrapping. The header’s “Blog” link provides navigation back to the index.
- The email address occupies the right outer column.
- The homepage omits the current-page context.
- At 1280px and above, email/contact sits right-aligned on the final rail. The three-column header needs this width to fit the email beside the reading column.
- The header email is a copy action contained in a clipped, single-line reel. After activation, the address slides upward and “Email copied” follows from below with a short delay and restrained spring overshoot; the return is quicker and calmer after a brief pause. Keep the button width stable, retain a fixed accessible name, announce the result separately to screen readers, and replace the transition with an immediate state change when reduced motion is requested.
- Links inherit the surrounding type and use color rather than containers for hierarchy.
- From 641px through 1279px, Home and the email action share the top row, aligned left and right respectively. The current-page context sits in the row beneath with an 8px row gap, left-aligned directly beneath Home at the page gutter and using the available row width. This deliberately releases breadcrumb-to-body alignment in the compact layout; the body reading width is unchanged.
- At 640px and below, the header becomes a single left-aligned column on every page, including the homepage: email first, then a 24px (`--space-3`) gap before Home, then the current-page context when present with an 8px (`--space-1`) gap. Give the context the full available width and allow long titles to wrap, including unbroken words when necessary. Left-align the email copy confirmation as well as the address. Preserve the larger existing gap between navigation and page content; whitespace separates these groups without a divider.

### Homepage hero

The hero is a centered personal statement, not a product-marketing masthead. The header name is its visible subject, so the visible statement starts at the role (“Digital Product Designer with…”); “Jack Osborne is a ” stays in the H1 as visually hidden text, so search results and screen readers still get the full sentence. Don't show the name twice above the fold. It spans the grid, caps its line length at roughly `32ch`, and uses regular-weight display type.

The only primary action is a neutral pill beneath the statement. It reads “Get to know me” (sentence case, like every control) and leads to About, the only route there above the fold, so keep it. Jack chose this label on 29 December over “Read More”, “More about me” and Scots variants: it is the friendliest and covers whatever About grows into. Its current specification uses a 44px minimum height, 16px text, 16px horizontal padding, and the shared subtle-fill tokens. It follows the shared [hover and press](#hover-and-press) response for compact controls. Keep the control flat; it does not need elevation or a shadow.

The hero’s bottom spacing uses the homepage section spacing (96px, increasing to 128px on desktop), followed by the product header’s existing inset; avoid adding a second decorative spacer. Mobile retains its 112px hero bottom spacing.

On mobile, the hero becomes left-aligned and uses a 24px grid row gap between the introduction and action. This is intentional: the smaller viewport benefits from a more direct editorial reading pattern.

### Topographic signature

“Greenock, Scotland” may reveal a fixed, viewport-width topographic map on hover or keyboard focus. Treat this as a signature moment, not a reusable tooltip pattern.

- Above 640px, underline the location with 1.5px dots separated by 2px gaps. Fade them out over 175ms on hover or keyboard focus and restore them on exit. Change instantly under reduced motion.
- Center the coordinates 24px above the headline without shifting the hero. Fade the whole line in immediately while raising it 4px over 460ms. Fade out in place over 250ms. Disable both effects for reduced motion.
- The map is decorative and must remain hidden from assistive technology.
- Load the optimised SVG on first desktop hover or keyboard focus. Keep it for subsequent reveals. At 640px and below, skip the request.
- The Greenock landscape spans 4.4 miles at 97° rotation, 8° view angle, 2× height and an 8m contour interval. Lift the artwork by 41% of the terrain height and keep the lower bank at 8% opacity within the SVG.
- Soften the distant contours behind the navigation with a vertical mask that returns to full strength 168px from the top of the viewport.
- The SVG contains 18 elevation layers of smoothed contours in 12 animation groups. Give the two main ridges extra relief while keeping the shoreline fixed. Vary stroke width from 0.55 to 0.95 at the 1440px reference width and soften distant lines using median terrain depth. For the Long Turn entrance, rotate from 95° to 97° while lowering the view from 8.4° to 8° over 3.2s. Anchor the centre of the shoreline and use `cubic-bezier(0.22, 0.61, 0.36, 1)` for both movements. Hold the final view and freeze the camera on exit. With reduced motion, show the final composition immediately.
- Reveal the 5m shoreline on both banks over 175ms. Begin the 13m contours at 200ms, then stagger the remaining individual elevations through 45m by 35ms. Reveal the higher layers in pairs starting at 392, 462, 532, 602, 672 and 740ms. Each group after the shoreline fades in over 235ms using CSS `ease`, finishing at 975ms. Fade out together over 350ms and disable transitions for reduced motion.
- The dots and map share `--color-ink` at 20% opacity in light mode and 35% in dark mode. The terrain retains its depth gradients and masks.
- Disable the visual entirely on mobile, where hover is unavailable and the overlay would compete with content.
- Do not add other background illustrations that dilute this single personal motif.

### Product groups

Each career/product group follows the same hierarchy:

1. Product logo
2. Product or team name
3. Date range
4. One concise description
5. One or more project stages

On desktop, the header is centered and inset from the card edge. On mobile it becomes left-aligned and loses the artificial inset. Keep descriptions factual and outcome-oriented; one short paragraph is enough at this level.

Product groups are separated by large whitespace rather than rules. Preserve the chronological reading from newest to oldest unless a future version explicitly changes to a curated rather than historical portfolio.

### Interior page introductions

About, archives, articles, and case studies share the `.page-intro` contract. Use `partials/page-intro.html` for the standard eyebrow, title, and optional description structure; its caller block supports local additions such as the ticket filter. Eyebrow and H1 form a tight lockup with no artificial gap. Optional descriptive copy uses the page-introduction typography role and sits 16px below the title. Keep the description concise and use muted ink so the title remains primary.

Blog post metadata uses a 12px bottom margin below 768px to separate it from wrapping titles; desktop retains the tight lockup. This local spacing exception leaves the title-to-body spacing unchanged.

### Editorial links and archives

Text links use the global neutral link treatment: muted text and an understated underline, with ink-colored text and underline on hover or focus. Blog archive titles use this default treatment without full-row dividers, movement, or external-link icons. Do not automatically append a north-east arrow or external-link icon to blog body or supplement links; an external destination alone does not require extra visual chrome.

Default text links pair muted ink with a solid ink underline. Hover and focus bring both text and underline to ink; visited links retain muted text and shift the underline to muted ink. Blog body links, supplement song links, and post-pagination titles all inherit this shared treatment, including visited, hover, focus, and active states. Keep the underline at the token-defined 1px thickness across these states. Footer navigation, cards, and button-style links retain their established local treatments.

Blog posts end with an always-visible “Supplement” section, separated from the article by a subtle horizontal divider. Use a semantic heading followed by optional location, mood, and song rows; do not add a disclosure, chevron, or interactive heading. Reading time appears beside the publication date above the title. Newer/older navigation follows the supplement directly; Older occupies the left/back position and Newer occupies the right/forward position. Treat Older and Newer as non-interactive directional labels; only the destination post title is linked.

The homepage work section is built from `src/_data/work.js`: each product's header (logo, short name, timeline, description) followed by its case-study cards, rendered by `partials/work-card.html`. A study's `layout` picks its card (`phone`, `phone-half`, `device-row`, `watch-half`, `browser-half`, `split-stage`). Edit that one list to reorder, add or remove work; the Pattern Library's project-stage specimens use the same partial and data.

Case studies end with “More case studies from <product>”, after the project details: the other case studies in the same homepage group, each as a row with a square thumbnail (120px, 64px on phones) of its homepage card image on the stage colour, then a linked title with its `metaDesc` below in muted ink. The whole row is one click target (the title link stretches over it; the thumbnail is hidden from assistive technology). Phone thumbnails sit in from the top and bleed off the bottom like their homepage cards; browser thumbnails sit in from the top left and bleed off the right and bottom; watch thumbnails sit centred. Each thumbnail is derived from the study's homepage card in `src/_data/work.js`. The “Back to all work” pill follows the list. Groups and order come from `src/_data/work.js`, the same list that builds the homepage. A study left off the homepage shows the group matching its front-matter `product`, if any. Titles are ink with no underline at rest; the underline appears while the row is hovered (fine pointers) or the link has keyboard focus, together with the stage darkening. “Back to all work” is always a `.button-link` pill. When there is nothing to list, the section has no divider and shows a “More case studies” heading above the pill.

Blog body and supplement links open in the same tab by default, including external destinations such as YouTube. Let readers choose a new tab through their browser controls; do not add a blanket external-link script or `target="_blank"` rule. External destinations and new-tab behavior are separate concepts. If a future interaction specifically requires a new tab, communicate that behavior visibly and accessibly rather than relying on an arrow icon alone.

Within the supplement, labels remain muted while unlinked output values use primary ink. Linked song values use the global editorial link treatment, including its muted default text; do not override them to match unlinked values. Existing single-value song arrays remain plain text; add an optional second value to link the artist and song name:

```yaml
song: ["Robert Palmer - Simply Irresistible", "https://example.com/song"]
```

Numbered section labels and other small eyebrows use `<p class="section-label">`, not a heading, followed by their associated H2 or list. A label is not part of the document outline, so it must never skip heading levels (the page-introduction product eyebrow and “Footnotes” use it too). In Markdown, leave a blank line after the label so the following H2 is still parsed as Markdown. On case studies, an H2 immediately following a label uses a single 16px top margin and drops its usual section `padding-top`, keeping the pair related without collapsing it into the tight page-introduction treatment. Lists and all other headings retain their standard spacing. The page-introduction eyebrow and H1 remain unchanged.

Standalone prose blockquotes use the larger `--font-size-md` editorial treatment. On case studies, direct article blockquotes use the shared `--font-size-lead` size (18px on phones, 20px from 641px) with 1.5 line height, a 2px muted-ink left rule, and a 24px text inset. Their text mixes 85% muted ink with 15% primary ink for readable secondary emphasis. Keep the rule aligned to the reading column, omit extra bottom margin on the final paragraph, and retain the normal prose flow around the quotation. Blockquotes inside a `.quotes` review or testimonial grid use the regular body size and line height so several cards can be read together without competing with the surrounding case-study hierarchy. Cards stretch to the tallest item in each grid row. Text starts at the top and optional persona illustrations anchor at the bottom, separated from the text by at least 24px. Vertically stacked cards retain their natural height. Quote cards own their internal padding; generic prose-list spacing, including the last-item reset, does not apply inside `.quotes`.

Collection grids align comparable objects to a common baseline when practical. Reading covers align to the bottom edge of each grid row while captions flow below; natural cover proportions are preserved.

Blog posts without opening artwork or an age notice leave 40px (`--space-5`) between the title and muted opening paragraph. The opening paragraph flows into the body with the standard 24px paragraph spacing. Artwork and age notices retain their existing spacing. Dinkus separators use 96px (`--space-12`) above and below to mark a major narrative break. The Supplement uses `--project-chapter-space` before its divider, matching case-study chapters: 72px (`--space-9`) on smaller screens and 96px (`--space-12`) from 1024px. Retain its divider and internal spacing.

### Responsive imagery

Blog posts may opt into artwork with an `artwork.src` front-matter field. Render it as a separate figure inside the main landmark, between the page intro and article content, spanning the full wrapper width. Reuse the case-study banner treatment: a relatively positioned, clipped stage with `--color-stage` background and 24px (`--radius-card-mobile`) corners. Its height is `clamp(240px, 36vw, 480px)`, with centered `object-fit: cover` imagery; choose artwork that tolerates cropping. Optional captions sit below the stage. Leave 40px (`--space-5`) before the article. Omit the entire figure and its spacing when no source is supplied. Use the shared `responsiveImage` shortcode with the `wide` profile and wrapper-width sizes; `artwork.src` is a site-root path to a local asset under `src/`.

```yaml
artwork:
  src: /_/images/blog/example.jpg
  alt: "Describe the artwork when it conveys meaning"
  caption: "Optional plain-text caption or credit"
```

Use empty alt text (`alt: ""`) for purely decorative artwork. Omit `caption` when it is unnecessary. Existing posts remain artwork-free until they explicitly opt in.

Meaningful local raster images use the shared `responsiveImage` Nunjucks shortcode. The shortcode generates intrinsic dimensions, responsive source candidates, modern formats, fallback formats, lazy loading, and asynchronous decoding. Do not reference generated filenames directly; they are build output rather than authored assets.

- CSS remains responsible for an image's displayed dimensions, crop, and position. The shortcode's `sizes` value must describe that existing layout to the browser; it must not be used as a substitute for layout CSS.
- Select the named image profile whose candidate widths and formats match the asset's role. Exact profile definitions belong in `eleventy.config.js`, not in this document.
- Never enlarge a generated candidate beyond its source image. Preserve the original source asset for future processing and for explicit full-resolution links such as ticket scans.
- Use WebP with JPEG fallback for opaque photographic or scanned imagery. Use WebP with PNG fallback when transparency must be preserved.
- Lazy loading and asynchronous decoding are the default. Above-the-fold or deliberately preloaded imagery may override loading priority when measurement identifies it as part of the initial experience.
- SVG assets remain vector files. Preserve animated GIFs unless a deliberate video or animation replacement is approved. Assess remote imagery individually; leave an already resized third-party CDN asset remote when local processing would make builds slower or less reliable without a meaningful delivery benefit.
- Meaningful images require alt text describing what they communicate. Decorative or duplicate imagery uses empty alt text.
- When the same source appears in layouts of different widths, reuse its existing profile but provide a `sizes` value for each occurrence. The browser may then select different candidates without duplicating the authored source.

Case-study prose imagery is processed automatically by the project layout. Standalone images and vertical `.multi.col` stacks use the full prose-width profile; horizontal `.multi.row` groups use profiles matched to their one-, two-, three-, or four-up layout. Keep authored image markup and grouping classes semantic and preserve the source assets in each project's `content` folder.

Case-study content, highlights, and homepage work cards can use theme-specific artwork. Keep the template or page reference at the parent path, such as `content/screenshot.png`, and place the variants in `content/light/screenshot.png` and `content/dark/screenshot.png`. The same convention applies under `highlights` and `card`. Eleventy checks for matching filenames, including the extension, at build time. A light file supplies the default in both themes unless a matching dark file is present, in which case the browser selects the dark artwork when the operating system prefers dark mode. When there is no light file, the original file at the parent path supplies both themes. Use the same aspect ratio and alt text for both variants.

Animated case-study banners use the shared `responsiveBannerImage` shortcode. Preserve each frame's complete 2560 × 1904 transparent canvas—its whitespace and transparency are part of the composition and must never be trimmed. Generate 640, 1280, 1920, and 2560px candidates with WebP and transparent PNG fallback. The first frame retains high fetch priority, the next two load eagerly, and later frames retain lazy-loading markup. Keep frame order, opacity animation, controls, aspect ratio, and positioning independent from image delivery. Keep the current frame visible until the next frame's `decode()` promise resolves; network completion alone does not guarantee that Chromium can paint a responsive source without flashing. The loader remains until the first frame is decoded. Under `prefers-reduced-motion: reduce`, begin paused on the decoded first frame and allow explicit playback through the existing control.

### Project stages

The project stage is the principal reusable visual component.

Base behavior:

- Soft gray background, clipped overflow, and no visible border.
- Stage height is fluid across viewport widths: use the minimum of the mobile `4 / 5` proportional height, `calc(35vw + 316px)`, 888px, and `82svh`. This preserves phone-sized mobile proportions and avoids a portrait-to-landscape snap at 641px.
- Full-width cards span both project columns; paired cards become half-width at 1024px and retain square proportions capped at `82svh`. This is an intentional structural reflow. Full-width single-phone sizing tapers from the available padded height toward the desktop target between 1024px and 1280px.
- Gallery rows use 32px gaps on tablet and desktop and 24px on mobile; product groups use 64–128px separation on tablet and desktop and 96px on mobile.
- Images use `object-fit: contain` unless a browser or intentionally bleeding artwork requires a crop.

Supported compositions:

- `single-phone`: one horizontally and vertically centered phone. Desktop paired single-phone and device-row compositions share a phone height derived from the half-width stage minus its vertical padding. Full-width single phones settle at 12% taller on desktop, capped at the padded stage height, to balance their wider canvas.
- `device-row`: three phones on desktop, simplified to the center phone on smaller screens.
- `wide-browser`: complete browser or laptop artwork centered within equal stage padding.
- `browser-preview`: cropped browser content filling the available stage.
- `split-stage`: one framed browser with the phone inset on its right edge (Savewise). The browser keeps the label's clearance (label inset + label height + 12px) on every side, so the hover chip never sits on the screenshot and the stage keeps an even margin; it never bleeds off the stage. `.work-card__composition` is full width at 3:2, capped at the available height: where the stage is wider than 3:2 the browser widens to fill it and crops from the bottom of the page (`object-fit: cover`, top aligned), always keeping its window bar. The phone sits inside the browser, 3% from its right edge and 5% from its bottom, at 80% of its height, clear of the page's navigation. At 640px and below the browser is hidden and the phone shows alone, centered and sized like a single-phone card, because the browser is too small to read on a phone.
- `image-bleed`: artwork fills the stage without internal padding.
- `half`: square desktop card paired with a sibling.

Choose the composition that best communicates the work; do not use variants merely to create visual variety.

### Link previews

Pages share one of two kinds of preview image. Pages that are not case studies use the name card, `/_/images/misc/social-card.png`: 2400 × 1260, on the dark canvas, with Jack's name, the role line and the domain. Each case study names one image with `socialImage` in its front matter (usually its homepage card image) and describes it with `socialImageAlt`. The build (`scripts/social-preview.js`) turns that image into a 2400 × 1260 JPEG on `--color-dark-stage`, so apps never crop or squash a device. Tall phones (410px wide at 1x) and tall web-page screenshots (880px wide) sit 64px in from the top and run off the bottom, as on the homepage. Other devices are capped at 440px tall so a watch matches a phone. Other artwork is trimmed to its visible pixels and scaled to fit inside 64px of padding, always centred horizontally; if it bleeds off the top or bottom of its source, it stays flush with that edge. Alt text describes the image, not the page title, which apps already show beside it.

### About page

The About page uses the same shell but shifts to a more editorial typographic composition:

- A small muted eyebrow on the first column.
- Biographical copy spanning the two middle columns.
- Compact factual details below a subtle hairline.

On mobile, all About content becomes a single reading column. The visual system remains quiet so personality comes from the writing.

### Footer

Use whitespace to separate the footer from the page. Leave the top edge borderless. Use the same navigation layout on every page, including full-width collections and the homepage. The footer follows the header's edges, so its links always start on the text's left edge when they sit beside Home:

- From 920px: Home in the left margin, Explore on the left edge of the 40rem reading column, and Contact on the outer right edge. Space Explore, Utilities, Elsewhere and Contact with equal gaps between them.
- From 744px to 919px: the same five columns, with equal gaps between all of them. The margin is too narrow to keep Home beside the reading column, so Explore sits clearly to the right of its edge.
- Below 744px: everything stacks at the page gutter.

The groups:

- Home stays at the outer left edge, aligned with the name in the header and the copyright. It reads “Home” here, because it sits among other page links; the header keeps the name.
- Explore groups About and Blog.
- Utilities groups RSS, Sitemap and Pattern Library.
- Elsewhere lists LinkedIn, Twitter and GitHub in that order.
- Contact holds the full email address alone, on the outer right edge, in line with the header email and Back to top. It copies the address with the same confirmation as the header, through `partials/copy-email.html`. It returns to the left edge below 744px.

At rest, only the current page uses primary ink. All other links, including the email address, use muted ink. Hover brings links to primary ink and adds an underline.

On desktop, align “© 2005–[current year] Jack Osborne” with Home in the bottom row. Align Back to top and its arrow to the right edge of that row, on the same text baseline as the copyright. Use a 16px arrow with a 1.75-unit stroke in its 22-unit viewBox and a 4px gap after the label. Extend the link’s tap area vertically to 44px without shifting the visible label. Use regular 16px text throughout the footer, including the monospaced copyright years. Keep the bottom row muted with 32px bottom padding at every width. Leave 72px below navigation on desktop.

When stacked, order the groups Home, Explore, Utilities, Elsewhere and Contact, with 24px between them. Keep 8px between links within each group at every width. At 640px and below, use 24px top padding, left-align Back to top 24px below Contact and place the copyright 24px below it, aligned to the same edge. Do not convert the footer into cards or a large colored band.

## Interaction and motion

Motion should be calm and focused.

### Durations

Use the duration tokens rather than literal times: `--duration-instant` (120ms) for pressed feedback and tiny state changes, `--duration-fast` (180ms) for color, opacity and small movements, `--duration-base` (300ms) for card and panel transitions, `--duration-slow` (420ms) for larger movements and expressive reveals, and `--duration-entrance` (1000ms) only for the homepage entrance. Delays, linear progress indicators and looping spinners may keep literal values.

### Page entrance

- The header never animates; it is present from first paint on every page.
- Homepage only: main content uses a 1000ms (`--duration-entrance`) fade-and-rise from 24px with a very slight scale change, after a 160ms delay.
- The entrance plays only for visitors arriving from outside the site. An inline script in the base layout adds `html.skip-entrance` before first paint when `document.referrer` is same-origin or the navigation is a reload or Back/Forward, and the homepage CSS then removes the animation. No cookies or storage are used.
- Use the existing expressive ease: `cubic-bezier(.16, 1, .3, 1)`.
- Run entrance motion only above 640px and only when reduced motion is not requested.

### Hover and press

Every rounded, filled surface that can be clicked responds the same way, with one change per state. Hover and keyboard focus shift the fill one step. Pressing settles the shape inward. Nothing moves on hover. This covers homepage cards, `.button-link`, the play/pause button on case-study banners, the PechaKucha arrows and the buttons inside the floating bar.

| | Fill on hover and focus | Scale when pressed | Duration |
|---|---|---:|---:|
| Large surface (card) | `--color-stage` to `--color-stage-hover` | `--scale-surface-press` (0.99) | `--duration-base` |
| Compact control (`.button-link`, PechaKucha arrows, `.floating-bar__button`) | `--color-subtle-fill` to `--color-subtle-fill-hover` (stage tokens for the arrows; the floating bar keeps its own fills) | `--scale-control-press` (0.97) | `--duration-fast` |

- Use `ease-in-out` for both, and `--duration-instant` on the way into the pressed state. The ratios differ because the same percentage moves a large card much further than a pill.
- The hover fill is slightly darker in light mode and slightly lighter in dark mode.
- Touch gets the pressed state. Reduced motion keeps the fill change and drops the scaling.
- Case-study banners are the exception among large surfaces. The banner never changes colour or scales, so attention stays on the artwork. Only the play/pause button responds: hovering anywhere on the banner strengthens its fill, and pressing anywhere scales it. Do not add a separate state for hovering the button itself.

### Project hover and focus

- Cards use the large-surface response above. Keep artwork fixed relative to the card.
- Hover-capable pointers and keyboard focus reveal the bottom-left project label with a 4px upward entrance. Touch cards retain native single-tap navigation and use the shared pressed state; do not require a first tap to reveal a label.
- Keyboard focus uses a 3px dark outline with a 6px offset.
- Disabled/coming-soon projects do not scale or reveal a project label; they may show a persistent muted status pill.

Project labels are hidden at rest and reveal on pointer hover or keyboard focus. On touch screens (`hover: none`) they are always visible, because a phone can't hover and the card would otherwise be an unlabelled screenshot (Jack, 29 December; chosen over persistent captions under each card). Under reduced motion, reveal labels immediately without translating them, suppress the pressed scale, and preserve focus and color feedback. Keep responsive image hints synchronized with the rendered device size, including the central image retained when multi-phone rows collapse.

### Scroll response

Cards may scale subtly as part of a scroll-linked effect, provided the motion remains secondary to the content and is disabled under `prefers-reduced-motion`. Avoid parallax or multiple competing transforms.

## Responsive behavior

### Mobile: 0–640px

- Page gutter remains 32px.
- Header stacks email, Home, and optional current-page context, all left-aligned. Separate email from Home by 24px and Home from context by 8px; preserve the larger navigation-to-content gap. Use the same order on the homepage.
- Hero and product headings become left-aligned.
- Hero type follows the global H1 scale: `clamp(34px, 5vw, 48px)`.
- Project cards follow the fluid stage-height rule above, beginning with portrait `4 / 5` proportions and a 24px radius.
- Project gap tightens to 24px.
- Three-phone rows simplify to the central phone. Savewise retains its shared browser-and-phone composition.
- Topography is hidden.
- Footer navigation is one column (up to 743px).

### Tablet: 641–1023px

- Project cards use the fluid stage-height rule and 32px radius.
- Projects remain in a single column.
- Device rows simplify where the full composition would become illegible.
- Preserve generous card padding via the fluid card inset token.

### Desktop: 1024px and above

- Page gutters expand to 96px at 1280px; the 1024–1279px range retains 32px gutters.
- Full-width stages follow the fluid height rule with an 888px / 82svh cap.
- The project grid supports two square half-width stages.
- Device rows may show three phones.
- Major section spacing grows to the large rhythm values.

There is currently no separate wide-screen breakpoint: content locks at 1320px and outer margins absorb additional width.

The existing Eleventy styles also use `540px`, `768px`, and `1140px` breakpoints. Preserve those behaviors during migration. New work should prefer the target `640px` and `1024px` boundaries, using an additional breakpoint only when the content demonstrates a real layout failure. Breakpoints are content decisions, not a scale to use automatically.

## Accessibility and content rules

- Keep the skip link functional and visibly reveal it on focus.
- Use native links for navigable project cards and buttons only for in-page actions.
- Every interactive project card needs a descriptive `aria-label` or equivalent accessible name.
- Replace placeholder image alt text such as `alt="text"`. Decorative duplicate imagery should use empty alt text; meaningful project imagery should describe what the image communicates.
- Maintain at least a 44px touch target for primary mobile actions. Get to know me has a minimum height of 44px.
- Never encode project availability through opacity alone; pair it with clear text such as “Coming soon.”
- Honor `prefers-reduced-motion` for entrance, scroll, hover, and topographic effects.
- Keep visible focus treatment on every interactive element, not only project cards.
- Every in-page jump lands `--anchor-offset` (32px) from the top of the window: table of contents links, footnotes, their return links and linked headings. It is set once, on headings and `:target` in `style.css`; don't add per-page offsets. The browser measures to the target's box, so put the space above a target outside it: as a margin, or as padding on the block before. If a target must carry its own top padding, as prose headings do, subtract that padding from its `scroll-margin-top`. Targets too close to the end of a page stop where the page does.
- Links and form controls use `touch-action: manipulation`, which removes double-tap zoom delay on touch devices without disabling pinch zoom.
- The `theme-color` meta tags match `--color-canvas` in each theme (`#ffffff` light, `#24262a` dark). Update them together if the canvas changes.

## Do and don't

### Do

- Use neutral shared surfaces and allow project artwork to provide color.
- Keep large statements regular-weight and concise.
- Align new pages to the 1320px, four-column shell.
- Use generous vertical whitespace between career chapters.
- Present devices at a scale where their interface can be understood.
- Simplify multi-device compositions on small screens.
- Reuse the topographic motif sparingly as a personal signature.

### Don't

- Add a global accent color without a content or interaction reason.
- Turn every piece of content into a rounded card.
- Add shadows, gradients, glass effects, or borders as generic decoration.
- introduce a second grid or arbitrary maximum width when the shared shell works.
- Use heavy display weights or dense blocks of centered body copy.
- Animate every element independently.
- Force desktop device arrangements onto mobile.
- Treat project-specific logo colors as site-wide theme colors.

## Implementation guide

The new homepage is the target visual direction. The Eleventy project is the migration host and contains mature layouts and specialized experiences that must continue working while the new system is introduced. Do not describe target classes as already implemented in Eleventy, and do not treat every existing selector as a reusable design-system component.

### Component status

- **Implemented:** present in the Eleventy project and safe to reuse for its documented purpose.
- **Target:** approved direction from the new homepage or About prototype, but not yet migrated into Eleventy.
- **Local:** intentionally scoped to one page or feature; reuse its ideas only after an explicit decision to generalize it.
- **Provisional:** implemented or prototyped, but its API or visual treatment is not settled.
- **Legacy:** required by existing content; preserve during migration but do not use as the basis for new work.

### Current and target inventory

| Component | Canonical selector | Source | Status and guidance |
|---|---|---|---|
| Page width constraint | `.wrapper` | `style.css` | Implemented; full available width up to 1320px, inside the shared header/main/footer gutters. |
| Shared layout grid | `.grid` | `style.css` | Implemented; retain the 24-track desktop grid and express four-column compositions as six-track spans. |
| Grid helpers | `.grid-cols-4`, `.grid-cols-6`, `.row-start-7`, `.row-end-19` | `style.css` | Implemented; use only when their track behavior matches the content. |
| Wide editorial figure | `.reading-layout .wide` | `style.css` | Centres media up to 60rem within the page frame, as on the About portrait. |
| Grid-width content breakout | `.breakout` | `style.css` | Implemented; expands content from the centred reading column to the surrounding 24-track grid without reaching the viewport edge. Retains horizontal overflow for wide tables on smaller screens. |
| Editorial table | `.prose table`, `.data-table` | `style.css` | Implemented and reusable; Markdown tables inherit the prose contract, while standalone tables opt in with `.data-table`. Includes quiet borders, generous cells, and alternating row surfaces by default; case studies use the header surface and horizontal-divider treatment documented below. |
| Editorial figure | `.prose figure.img` | `style.css` | Implemented and reusable; use the `.bg` wrapper for the shared stage surface and pair captions with an optional muted secondary `<span>`. Combine with `.breakout` for grid-width media. |
| Site header and navigation | `.site-header`, `.site-nav`, `header[role="banner"]` | `style.css` | Implemented; uses the 24-track Home/context/email composition with a dynamic current-page hierarchy. |
| Copy confirmation | `.email__feedback`, `.copy-status` | `style.css`, `partials/copy-email.html`, `header.js` | Implemented as a vertical text transition within the header and footer email actions, paired with a polite visually hidden live region. |
| Site footer | `.site-footer`, `footer[role="contentinfo"]` | `style.css` | Implemented. |
| Interior page introduction | `.page-intro` | `style.css`, `partials/page-intro.html` | Implemented; use the macro for the standard structure and its caller block for local additions. |
| Homepage introduction | `.hero` | `home.css` | Implemented from the new homepage prototype. |
| Neutral homepage action | `.button-link.hero__cta` | `style.css`, `home.css` | Get to know me uses the shared `.button-link` pill (44px minimum height, subtle fill, medium weight, line-height 1); `.hero__cta` only places it in the hero. Keep it flat without a shadow. |
| Topographic reveal | `.topography-trigger`, `.topography-map` | `home.css` | Implemented for the homepage location text. Keep it specific to the homepage. |
| Career/product group | `.product`, `.product__header` | `home.css` | Implemented; homepage-specific until another page demonstrates reuse. |
| Homepage project grid | `.product__projects` | `home.css` | Implemented as a responsive one/two-column composition within the 1320px homepage container. |
| Homepage project stage | `.work-card` | `home.css` | Linked cards use responsive project imagery. The entire card uses the shared large-surface hover and press response. |
| Stage compositions | `.work-card--*` | `home.css` | The pattern library shares the Hypertrending, Website and Savewise card templates with the homepage and displays the selected card’s rendered HTML. |
| Project label | `.work-card__text` | `home.css` | Linked cards retain descriptive accessible names. Project labels reveal on hover-capable pointers and keyboard focus, hidden at rest; on touch screens (`hover: none`) they are always visible. Position them at the bottom-left with a fluid 24–32px inset, separate from centered artwork, and use a subtle 4px entrance. |
| Availability status | `.product__status` | `home.css` | Implemented as quiet metadata beside the timeline when a case study is unavailable; do not style it as an action or overlay it on project imagery. |
| Existing case-study banner | `#case-study .banner` | `project.css` | Legacy/implemented; preserve separately until a deliberate case-study migration. Animated banners never change colour or scale; only the play/pause button responds. |
| Callout | `.callout` | `style.css` | Implemented and reusable for short contextual notices. |
| Table of contents | `.toc`, `tableOfContents` | `style.css`, `partials/table-of-contents.html`, `table-of-contents.js` | Shared by the Pattern Library and Work With Me: a sticky rail with the current section underlined from 1140px, and a vertical list in the page below that. |
| Blog supplement | `.post-details` | `style.css` | Always-visible editorial metadata with a divider, heading, and optional location, mood, and song rows. |
| Project details | `.content-meta .project-detail` | `style.css` | Implemented for case-study details: always-visible labelled groups, no disclosure. |
| Floating controls | `.floating-bar`, `.floating-bar__button` | `style.css`, `partials/floating-bar.html` | Shared narration, record picker and ticket-filter shell; optional primary/selected buttons, progress and horizontal scrolling. |
| Audio player | `.post-audio` | `narration.css` | Local. |
| Record cards and picker | `.record-card`, `.records-picker__*` | `records.css` | Local to the records experience. |
| Ticket cards | `.ticket-card` | `tickets.css` | Local to the tickets archive. |
| PechaKucha slider | `.slider-*` | `pechakucha.css` | Local to the presentation experience. |
| Check-in map modules | `.module`, `.venue`, map selectors | `checkins.css` | Local to the check-ins experience. |
| Pattern library specimens | `.pattern-*` | `pattern-library.css` | Public living reference; specimens consume the production tokens and shared components rather than redefining them. |

### Shared component contracts

#### Callout

Status: Implemented and reusable. Use `.callout` for a short contextual notice inside editorial content.

- Consume the `--color-callout-*` tokens and inherit link color.
- An icon is optional and should be decorative unless it communicates information not present in the text.
- Keep the message brief; do not use callouts as generic cards or stack several consecutively.
- Blog post age warnings use a 24px (`--space-3`) bottom margin to group the notice with the opening paragraph, while preserving the spacing from the title above.

#### Table of contents

Status: Implemented and reusable. Use the `tableOfContents` macro in `partials/table-of-contents.html` for long pages with distinct sections, and load `/_/js/table-of-contents.min.js` on the same page. One piece of markup covers both placements.

- From 1140px it sits in the left gutter, starts level with the content and sticks at `--anchor-offset` (32px) from the top of the window, level with the section a link lands on. Links are muted without underlines; the section being read is ink with an underline, as are hover and keyboard focus.
- Below 1140px it is a “Table of contents” label above a vertical list with em-dash markers and ordinary underlined links, wherever the macro is placed in the page. It scrolls away with the text. Do not turn it into a horizontal or sticky bar.
- The script marks the current link with `aria-current`, which also carries the styling. A section becomes current once it passes 30% of the window height (240px at most); nothing is current while the reader is still above the first section.
- The label is always “Table of contents”, without a number, and the links are unnumbered even where the section headings have numbers. The page's own stylesheet sets the space around the list.

#### Homepage work card

Status: Implemented. The work card is the principal homepage project-stage component and remains local to `home.css` until another page demonstrates a stable reuse case.

- Use a native link when the entire card navigates and give it a descriptive accessible name.
- Use `.work-card--disabled` only for unavailable work and pair it with visible status text.
- Composition modifiers control media arrangement, not decorative variety.
- Preserve focus-visible, reduced-motion, and responsive simplification behavior.
- Do not replace or restyle `#case-study .banner` as part of the homepage migration.

#### Floating controls

Narration, the records picker, and ticket-year filters use the same `floatingBar` caller macro in `partials/floating-bar.html` and the same `.floating-bar` CSS in `style.css`. The component owns the frosted shell, inner spacing, optional progress fill, button geometry, hover/pressed/focus/disabled states, dark appearance and reduced-motion handling.

- Use `.floating-bar__button` for neutral actions and `.floating-bar__button--primary` for the persistent blue primary action. Ticket filters use `.is-active` plus synchronized `aria-pressed` for the selected year.
- Spacing follows the narration player through `--floating-control-*`: 0.35rem glass inset and 0.85rem × 1.2rem button padding; at 720px and below use 0.25rem and 0.8rem × 1rem. All buttons retain a 2.75rem minimum height. Let labels determine their width.
- Use `.floating-bar-dock` for sticky bottom placement on records and audio. Ticket filters remain in their page introduction and use `.floating-bar--scroll` with `.floating-bar__inner--scroll` for native horizontal scrolling. Do not add a second layer of toolbar padding.
- Tickets adds a local overflow cue: keep the shell full-width and aligned to its content column. When all years cannot fit, adjust the inter-button gap to end the viewport halfway through the next year, choosing the nonnegative gap closest to the shared inset. Preserve the shared content-sized buttons, native scrolling and keyboard access. Recalculate spacing on container resizing and font readiness; do not add chevrons, fades or a scroll-hint animation. This behavior belongs only to the ticket page.
- The glass shell never moves, on any page. Its buttons use the shared compact-control response: colour on hover, `--scale-control-press` when pressed. The blue primary and selected fill darkens on hover in both themes, which keeps its white label readable.
- Keep page-specific composition local: record selection feedback, audio icons/playback state, and ticket-filter placement. The record control remains a single compact row containing the content-sized pick action and, after selection, a “Clear” button with full-opacity ink text and a background mixing 50% semantic subtle fill with transparency (full subtle fill on pointer hover). Retain shared button padding and height; do not use an icon-only glass segment. Do not repeat the album title or collection count in the floating control.
- Mark the chosen record with a semantic ink outline around its sleeve: white in dark mode and dark ink in light mode. Retain the full-opacity selected artwork, dimming of other albums and scroll-to-selection behavior. Do not add a Selected badge or blue selection border; blue remains scoped to the floating action buttons. Announce the artist, album and optional year through a separate polite status region. Clearing removes the outline and returns focus to the pick action. Keep the shell pill-shaped in both states at every width.
- The optional progress layer uses `.floating-bar__progress`; narration retains its JS hook. Playback and random selection remain separate page behaviors.
- Glass, shadow and blue-gradient buttons are scoped floating-control exceptions, not a general site accent or default prose button. Hover color is gated to fine hover-capable pointers; reduced motion drops the pressed scale and keeps immediate color feedback.

### Controls and interaction taxonomy

- Use links for navigation and buttons for in-page actions.
- There is not yet one universal visual button component. Narration, records and ticket filters share the floating-control component, while retaining their page behavior. Do not substitute `.floating-bar__button`, `.slider-btn`, or `.ticket-card__trigger` indiscriminately for one another.
- Icon-only buttons need an accessible name and a minimum 44px touch target, including any invisible hit-area extension.
- New controls require default, hover, active, focus-visible, and disabled states where applicable.
- Shared disabled controls use the native `disabled` attribute (or `aria-disabled="true"` when native disabling is unavailable), retain their semantics, use a not-allowed cursor, and reduce to 45% opacity.
- Ticket triggers are semantic button wrappers around the ticket artwork only, not a reusable visual button. The reverse-side details are a sibling of the trigger, connected with `aria-controls` and kept `inert` while closed, so the full-scan link is never nested inside the button or reachable when hidden. Closing details that contain focus returns focus to the trigger.
- `.button-link` uses the shared compact-control hover and press response; reduced motion keeps the color change without movement.
- Extra-wide ticket scans use the local `.ticket--wide` variant, which contains the full artwork inside a `3 / 2` surface so the card remains usable within the masonry archive and has sufficient depth for its reverse-side details.
- Slider buttons are compact circular controls local to PechaKucha. They and the presentation-mode buttons use the shared compact-control hover and press response; a disabled arrow does not respond.
- The blue floating-control gradient is a scoped exception, not permission to introduce blue throughout shared navigation or calls to action.

### State conventions

- Prefer native states and attributes such as `disabled`, `hidden`, `open`, `aria-current`, and `aria-expanded`.
- Use `.is-*` for temporary component state, including `.is-active`, `.is-open`, `.is-picked`, and `.is-playing`.
- Use `.has-*` for a capability or contained feature, such as `.has-controls`.
- JavaScript state must remain understandable in the rendered HTML and available to assistive technology.
- Avoid inventing a second name for an established equivalent state.

### Scoped visual systems

The floating narration player keeps its blue play/pause button and frosted outer progress track. Completed progress uses semantic primary ink at 28% opacity against the remaining glass track, making playback position clearer in both themes without changing the button fill or its label contrast.

Record sleeves and vinyl motion, ticket flipping and paper treatments, frosted audio controls, the records picker, PechaKucha scrolling, and the check-in map are content-specific visual systems. Keep their selectors and implementation in their existing page stylesheets. They may depart from the quiet global shell when that behavior serves their content, but they must not redefine shared typography, navigation, page surfaces, or default controls.

PechaKucha presentation mode uses a local black viewing surface and the same slide content as the browsing view. Fill a stable 16:9 stage with proportionally scaled images (`object-fit: cover`); slight edge cropping is intentional to avoid letterboxing with the shared 32px desktop / 24px mobile card radii. Reserve a consistent footer height so asset proportions and caption length never shift the stage or caption baseline between slides. Keep a 24px gap below the stage; captions align to its left edge in regular system body type with a maximum 60ch measure. Place the compact, fixed-width slide count between the previous and next arrows at the right of the caption row. Presentation mode is available from 768px upward; smaller viewports use the original vertical slide list. Crossing below that breakpoint closes an open presentation and focuses its current slide in the list. Keep the close button top-right, aligned with the stage’s right edge. Controls and muted copy use the fixed dark palette tokens regardless of the operating-system theme; retain the black backdrop. Use consistent stroke icons in 44px circular controls. Opening and image changes may fade over 180ms, only when reduced motion is not requested; decode replacement images before displaying them. Show loading feedback while pending; failed or timed-out loads offer a keyboard-accessible retry action while keeping the caption and navigation available. Keep Escape dismissal, dialog focus containment, and focus restoration to the originating slide. Announce each loaded slide number and caption through one polite status region without moving navigation focus. Make the caption keyboard-focusable and scrollable, preserving native caption scrolling keys. Browsing arrows use 44px targets and move instantly when reduced motion is requested. Slide triggers use a two-tone inset focus indicator so keyboard focus remains visible over varied imagery.

### CSS architecture

- Exact global and semantic values belong in `tokens.css`.
- Resets, global typography, the site shell, utilities, and genuinely shared components belong in `style.css`.
- Homepage-only migration styles should begin in `home.css`. Promote a pattern to `style.css` only after it is reused and its component contract is stable.
- Page-specific components stay in their corresponding stylesheet.
- Do not add page-level `:root` systems when an existing semantic token can express the requirement.
- Prefer tokens over raw colors and repeated measurements. A deliberate, content-owned visual exception may keep local values when promoting them would imply false global reuse.
- Any new shared interaction must be reviewed in light and dark modes, with keyboard input, at relevant responsive widths, and under `prefers-reduced-motion`.
- Migration work should preserve existing case-study and archive behavior unless that area is explicitly in scope.

### Pattern library maintenance

The public pattern library is the rendered reference for the implemented system; it is not a parallel source of styling truth. `tokens.css`, shared component CSS, shared templates, and this document remain canonical.

The page opens with a short “How this is built” section (`.pattern-built`): the stack, the token source and its sync check, the shared-partial contract, build-time images, the pre-ship checks and the no-tracking stance. Keep it factual, and update it when any of those change.

- Render production HTML, macros, utilities, and component selectors whenever a specimen represents an implemented pattern. Do not recreate their visual rules with `.pattern-*` classes.
- Keep `pattern-library.css` limited to specimen framing, labels, navigation, switchers, code presentation, and simulations of states that browsers cannot reliably force for documentation, such as visited or focus-visible.
- Simulated states must consume the same semantic tokens and interaction geometry as their production pseudo-classes.
- Exact values belong in `tokens.css`. After changing a token, run `npm run tokens:docs` so the generated reference in this document remains synchronized.
- When a local pattern becomes stable and reusable, move its contract to `style.css`, add it to the component inventory, and make the pattern library consume that shared implementation.
- Keep page-specific visual systems out of the public library until reuse establishes a stable contract. A local example may inform a future shared pattern without becoming one automatically.
- Copyable examples must show the current production class names, semantic elements, native attributes, and expected nesting. Update the corresponding contract assertion when adding or changing an example.
- New interactive specimens must include applicable default, hover, active, visited, focus-visible, disabled, keyboard, responsive, dark-mode, and reduced-motion behavior.
- Run `npm run patterns:check` after changing shared components or specimens. The production build runs both `tokens:check` and `patterns:check` and must fail when documented contracts drift from their canonical implementation.

## Known gaps and next decisions

1. **Maintain the shared page shell.** Keep the 1320px `.wrapper` constraint and the common header/main/footer gutters synchronized.
2. **Validate responsive boundaries.** Preserve justified legacy 540/768/1140 behaviors, prefer 640/1024 for new homepage composition, and keep only breakpoints caused by actual content failures.
3. **Audit component adoption.** Continue moving calculated spacing and one-off values toward canonical tokens where that improves clarity without flattening content-specific systems.
4. **Review new project imagery.** Check that each composition leaves room for the bottom-left label on hover and keyboard focus.
5. **Complete interaction states.** Continue reviewing active and pressed feedback for touch when adding homepage projects.
6. **Review image semantics.** All current generated images have `alt` attributes; confirm whether individual case-study screenshots are meaningful or decorative as their content is reviewed.
7. **Improve animated-banner request sequencing.** Responsive banner sources are implemented, but absolutely positioned frames may all be considered visible by the browser despite native lazy-loading attributes. Measure initial transfer and consider explicitly requesting upcoming frames shortly before the animation needs them.
8. **Validate typography cross-platform.** Review Helvetica Neue/system rendering on Windows and Android before choosing whether to introduce an open-source fallback such as Inter.

## Portfolio-specific direction

The system favors restraint, image priority, confident system typography, low interface density, and disciplined motion. These qualities support the work without becoming a borrowed brand language or a generic product-marketing system.

For this portfolio, the defining rules are neutral chrome, regular-weight personal statements, rounded project stages, project-owned color, a chronological editorial structure, and one topographic signature. Future work should be judged against those rules first.

### Case-study composition rhythm

Case studies keep the shared page introduction and centered reading width. Numbered chapters begin after 72px on smaller screens and 96px from 1024px; their label-to-H2 gap remains 16px. When introductory prose precedes the first numbered chapter, use a smaller 48px pause before that chapter to group it with the introduction. Unnumbered H2 sections use a single 56px top margin with no additional heading padding. Paragraph spacing remains 24px.

Inline image-and-caption groups follow the standard 24px prose rhythm before and after the figure, without an additional media-specific pause. Captions retain their existing 8px inset and monospaced typography. Keep narrative and inline images within the centered reading column by default. Wide opening media—the existing banner or optional Highlights gallery—provides the primary expansive visual moment. Use the existing `.breakout` class selectively where content requires extra space: typically tables and `.quotes` groups containing personas or App Store reviews. An inline image may exceptionally break out when its detail needs the additional width, as in the City Guide search-filtering case study; this is a content-driven exception rather than the default screenshot treatment. Existing banners can remain while Highlights galleries are introduced gradually across case studies.

From 1024px, leave 56px between the page introduction and opening banner or Highlights gallery. Preserve the existing title-to-description spacing. The intended composition uses either a banner or a Highlights gallery as opening media, with Highlights replacing the banner as each study is migrated.

Project details sit between the opening media and the written article, always visible (no disclosures): 56px below the media with no rule above, and one rule below them with 48px before the first paragraph. They run Team, Role, Release, Press. Each group (`projectDetail` macro, `partials/project-detail.html`) is a muted `--font-size-sm` label 8px above its content, with 24px padding and a fine rule between groups. End matter shares that rhythm: the footnote divider and the More case studies divider each sit 48px below the preceding content.

- **Team** entries in front matter are `{name, role}`. Each person is a name in ink with the role in muted ink beneath it, never side by side, in two columns where the column allows (16rem minimum) and one on phones. The template sorts the list (`teamOrder` filter): Jack first, then product managers, engineering managers, design and writing partners, then Android, iOS, frontend and backend engineers, by surname within each group. Do not invent a teammate's role, and leave levels off for everyone, Jack included. Plain-name lists still render as a comma list.
- **Role** (front matter `responsibilities`) stays a comma list with muted commas.
- **Release** joins platform and year on one line, such as "Android & iOS · 2018"; work that never shipped sets `prototype: true` and reads "Prototype · iOS · 2018". The year keeps the regular weight of the line, dots and commas are muted, and the ampersand stays ink.

Add a `highlights` list to case-study front matter with one entry per row. Full-width rows take `url` and `alt` directly and default to `width: full`. For a two-image row, set `width: half` and list the two slots under `images`, each with its own `url` and `alt`. Use `{}` for an empty slot in that list. Consecutive flat `width: half` entries from older drafts still pair from 1024px. The gallery follows the overview, uses the shared 1320px frame and 24px gaps, and stacks every image at full available width below 1024px. Use 16:9 stages for full-width entries and 4:3 stages for half-width entries, with 24px corners and artwork contained without cropping. Omit the `url` from an entry to preview an empty stage while preparing artwork. An empty or omitted list falls back to the banner.

Case-study animated banners retain their 400ms image-sequence cadence and click-to-pause behavior. The whole banner is one click target. The banner itself never changes; the play/pause button shifts its fill when the banner is hovered and scales by `--scale-control-press` wherever the press lands. Provide a 48px native play/pause button once the first image is ready, with an action label, decorative icons and visible keyboard focus. Its fill mixes `--color-ink` into `--color-stage`, 8% at rest and 15% on hover or focus, which reads like `.button-link` but stays opaque over artwork. With a mouse, it is hidden while the sequence plays and fades in when the banner is hovered. It stays visible on touch devices, on keyboard focus, and whenever the sequence is paused. Hide playback controls for a single image. Decode the currently selected responsive source before replacing a visible frame; retain the current frame on failure, and try subsequent frames. Use a sequential timer so decoding cannot overlap frame changes, suspend cycling in background tabs, and start paused when reduced motion is requested. Enabling reduced motion while viewing pauses playback; users can explicitly resume. Avoid forcing a compositor layer for every frame.

Inline media supports both flush artwork and explicit surfaces. Keep `.multi.row` and `.multi.col` for arrangement, including nested compositions. Apply `.media-surface` to an item that needs the neutral stage background, 8px corners, and clipping; row membership must not add that treatment implicitly. Existing `.bg` additionally supplies the shared subtle border, and `.padding` independently supplies an 8px inset. Preserve those distinctions when editing existing artwork: a surface does not automatically require padding, and flush artwork does not require an outer stage. Keep figure alignment, layout gaps, and captions consistent across treatments.

Research findings and App Store reviews share `.quotes`: a responsive grid with 16px gaps, fitting up to four columns in the page frame and naturally filling three columns when only three items exist. Columns have a 240px minimum where space permits and collapse to the available width on small screens. Do not render empty placeholder cards. Cards use the neutral stage surface, 12px corners, no outline, and 24px padding. Align card tops and text starts; use 8px between the title and supporting text. Review ratings sit separately above the title with an 8px gap and a readable star-count label. Keep body typography and existing persona artwork; do not add decorative quotation marks or hover behavior to these static content units.

For worked examples that add up, use `.reward-stack` rather than side-by-side cards, which read as alternatives to choose between. It is one neutral stage container with 12px corners inside the 40rem reading column, with rows separated by fine dividers, 24px side padding and 16px above and below each row. Each row holds a decorative 24px monochrome icon, a title, and its amount at the right edge, level with the title. Supporting text sits directly beneath and runs the full width under the amount. Amounts are semibold to match the title on their row, with tabular figures so they line up like a receipt; plus signs stay regular weight in the supporting-text ink. Close with a total row at `--font-size-md` semibold, set apart by size rather than weight. Keep every amount in text and hide the SVGs from assistive technology. The caption gives only the assumptions. Reserve `blockquote` for quoted material.

Quote-card supporting text and review ratings mix 85% muted ink with 15% primary ink in sRGB, scoped to `.quotes`, for stronger contrast on the stage surface in both themes. Titles retain primary ink. Persona SVGs are decorative: the `personasvg` shortcode marks them `aria-hidden="true"` and `focusable="false"`; the written finding carries the meaning.

Case-study tables use one subtle outer border with 12px corners and no inner frame padding. Use a neutral stage header, medium-weight column labels, primary-ink body text, 16px cell padding, and top-aligned content. Separate body rows with fine horizontal dividers rather than alternating rounded fills. Feature comparisons keep compact, centered yes/no columns. Wide breakout comparisons reserve more first-column width from 768px so issue labels remain scannable. Contained and breakout tables share this treatment.

From 1024px, case-study column headers stay on one line and establish their column’s minimum width. Yes/no comparison columns remain compact using an intrinsic, header-driven width rather than a fixed width. Body cells continue wrapping; below 1024px, headers may wrap to preserve space.

Existing inline breakout imagery receives responsive image widths and `sizes` matched to the wider page frame, including the number of images in each row. Contained imagery retains its existing image profile.
