# Template 8 → Emergent (Funnel Builder), 1:1

Same method as the earlier templates: give the builder the **files**, not a link.
Make it **copy** the code instead of redesigning, and work through **one section
per message**, checking each one against a screenshot.

The ready-to-paste messages are in `EMERGENT-MESSAGES.md`.

## What makes this page easy to get wrong

- **Section 06 is 216 KB**: the same illustration is embedded 9 times. It comes
  as a ready-made React file (`sections/06-community-benefits.jsx`) that the
  builder copies instead of retyping.
- **The benefit cards stack while you scroll** (`position: sticky`). Any
  `overflow: hidden` around them breaks it.
- **Picture viewer**: clicking a gallery picture opens a full-screen viewer with
  arrows, thumbnails and a close button.
- **YouTube video** in "About The Company": it stays a plain iframe.
- **The dark red newsletter card** belongs to section 10 but overlaps up into
  section 09, so it shows in both sections' screenshots.
- **Mobile menu**: the ☰ icon opens the menu over the page, and it resets if the
  window is widened while it's open.
- **Buttons are `<a>` tags without an `href`** (22 of them), and 4 nav links have
  an empty one. The messages say to keep them as they are.
- The page's styles are set on `<body id="igs9">` (Oswald). Message 1 tells the
  builder to put that id on the body and drop its own body styles.
- The "Made with TagMango" badge is **fixed to the bottom-right corner** of the
  screen, over the page.

## Changed from the original (looks the same)

- **The hero photo** was a 24 MB, 8,495 px wide file shown about 600 px wide.
  The bundle has it at 2,001 px wide (0.6 MB), with one CSS rule
  (`#iatm2{aspect-ratio:8495/5663}`) that keeps its box exactly the same size.
- **The picture viewer's script** was on the page 8 times, once per picture. The
  bundle has it once; it behaves the same.
- **Fonts**: only Oswald, Open Sans, Inter and Sora are used, so 935 unused
  `@font-face` rules were dropped.
- The page-view tracking script was removed.

## What's in this folder

| Path | What it is |
|---|---|
| `index.html` | The full page, with the TagMango page-view tracking script removed. |
| `css/page.css` | Every style on the page, in the original order (unused fonts removed). |
| `css/base.css` | The shared styles: font files, resets and classes used in more than one section. |
| `sections/01-…12-….html` | The page split into 12 parts (10 sections, the picture viewer and the badge). Each has only its own CSS, plus its own menu / viewer script, and opens correctly by itself. `06-community-benefits.jsx` is the ready-made React version of 06. |
| `screenshots/desktop/*.png` | Each section at 1440 px wide. `00-full-page.png` is the whole page, `11-image-lightbox.png` is the viewer open. |
| `screenshots/mobile/*.png` | The same at 390 px wide, which is the phone layout. |
| `assets/` | Every image (18), with clean names (the old names started with `-`). |
| `assets/svg/` | The illustration from section 06 and the "Made with TagMango" badge as separate files. |
| `js/` | The page's behaviours: mobile menu, menu reset on resize, the picture viewer, AOS start-up, and UTM-parameter forwarding. |

The 12 parts: 01-nav-and-hero, 02-about-the-company, 03-about-the-creator, 04-limited-time-offer, 05-speakers, 06-community-benefits, 07-gallery, 08-testimonials, 09-whats-new, 10-newsletter-and-footer, 11-image-lightbox, 12-made-with-tagmango-badge.

Kept exactly as the original loads them, although nothing on the page uses
them: Animate.css, the AOS animation library (no element has a `data-aos`
attribute), the Vimeo player script (there are no Vimeo videos), and the `skia`
font stylesheet. The big pictures in the viewer and the background pictures in
the CSS still load from TagMango's server, as in the original.

The source is the template's live file on tagmango.com (the same page you
saved), with the images from your saved folder.

Checked before handing over:
- `index.html` renders pixel-identical to the original template at 1440 px and
  390 px: same height (11,379 px and 18,730 px), 0% of pixels different
  (the YouTube player is left out of the comparison).
- Every section gives every element the same computed styles as the original.
- The menu, the picture viewer (all 8 pictures), the stacking cards and the UTM
  forwarding behave exactly like the original.
- The ready-made React file for section 06 renders exactly the same markup as the
  source.
- The section files open on their own with their scripts running. A section
  opened on its own can differ slightly in text smoothing, because in the full
  page it starts part-way through a pixel.

## Step 0: get the files into the builder

Put this folder in a **public GitHub repo** (77 files, so GitHub's web upload
takes them in one go). In the messages, replace `<SOURCE>` with the repo link.

## If it drifts

- It changed the design: reply *"Compare again with
  screenshots/desktop/NN-….png. Don't redesign. List the differences first, then
  fix only those."*
- Icons show as words (`circle`, `format_quote`): *"The Material icon
  stylesheets aren't loading. Use the same <link> tags as index.html."*
- Wrong font or text colour everywhere: *"Put id=\"igs9\" on the <body> tag as in
  index.html, and remove any body or #root styles the project template adds."*
- It forgot the rules (long chats do this): paste the rules block from
  Message 1 again.
- Something broke: ask it to fix that one section. Never say "start over".
- Its own "no differences found" isn't proof. Check the preview yourself at
  desktop and phone widths.
