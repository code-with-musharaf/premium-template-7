# Messages to paste into the Funnel Builder (Emergent), in order

Replace `<SOURCE>` in message 1 with your GitHub repo link. Everything else is ready.
For each section message, also attach the two screenshots it names (from the `screenshots` folder).
Wait for the builder to finish and check the result before sending the next message.

---

## Message 1: rules + setup

```
I need a pixel-perfect 1:1 copy of an existing landing page. This is a COPY job, not a design job.

Source files (public GitHub repo): <SOURCE>
Download them with git clone. Do NOT open the link in a browser or screenshot tool and rebuild from what you see. Read the actual files. If you cannot download them, stop and tell me.

What's inside:
- index.html: the complete original page (the target)
- css/base.css: shared CSS (@font-face for Oswald, Open Sans, Inter and Sora, resets, shared classes)
- sections/01-…12-….html: the page split into 12 parts, each with only its own CSS in a <style> tag (and its own script, if it has one). 06 also comes as a ready-made .jsx
- screenshots/desktop/*.png (1440px) and screenshots/mobile/*.png (390px): how each section must look
- assets/: every image. js/: the page's behaviours (mobile menu, menu reset on resize, pop-up picture viewer, AOS init, UTM forwarding)

Rules for the whole job:
1. Do not redesign, improve, modernise or simplify anything. Same text, images, spacing, colours, fonts and breakpoints.
2. Keep every CSS rule exactly as written. Do not convert to Tailwind, do not rename classes or ids, do not round numbers, do not drop @media rules.
3. Keep every element, including the Material icons (they are words inside <span class="material-icons …"> or <i class="material-icons …">, keep them as text), the Font Awesome 6.5 icons and inline <svg> elements (keep them inline, never turn them into <img>).
4. Keep every attribute as in the source: an <a> without href stays without href (never add href="#"), an empty href stays empty, target="_blank" stays.
5. Use the files in assets/. Never use placeholders or stock images.
6. Load the same <link> tags as the <head> of index.html: Font Awesome 6.5.0 from cdnjs, the Google Material Icons / Material Symbols stylesheets, the fonts.cdnfonts.com skia stylesheet, Animate.css 4.1.1 and AOS's CSS. Also load the same two scripts at the end of public/index.html's <body>, as index.html does: https://unpkg.com/aos@next/dist/aos.js and https://player.vimeo.com/api/player.js.
7. The page's styles are set on <body id="igs9">. Put id="igs9" on the <body> tag in public/index.html, and remove every body, html and #root style your project template adds, so only the original CSS styles the page.

Step 1 only: download the files, then set up the page with css/base.css as global CSS, the same <head> links and the two scripts as index.html, <body id="igs9">, the assets copied into the project, and one empty placeholder per section file, in the same order. Do not build any section yet. Reply with the list of the 12 sections and tell me whether the download worked.
```

## Message 2: section 01-nav-and-hero

Attach: `screenshots/desktop/01-nav-and-hero.png` and `screenshots/mobile/01-nav-and-hero.png`

```
Build section 01-nav-and-hero now. Touch no other section.
Source: sections/01-nav-and-hero.html
Must match: screenshots/desktop/01-nav-and-hero.png and screenshots/mobile/01-nav-and-hero.png (both attached: the wide one is desktop 1440px, the narrow one is mobile 390px).
This section is two blocks one after the other: the nav (div #i87fj0g, positioned over the top of the hero) and the hero (section #ilercdy). They are siblings: the hero is NOT inside the nav. On mobile only the logo and the ☰ icon show; the menu opens in the last message. The logo and three menu links have href="" (empty): keep them empty. Some <a> tags in this section have no href (they wrap the buttons): keep them as <a> without any href. Don't add href="#" and don't turn them into <button>. Keep the rule #iatm2{aspect-ratio:8495/5663}.

1. Copy the markup inside <body> into the component. Change only what JSX requires (class→className, style strings→objects, for→htmlFor, SVG attributes to camelCase). Keep every element, id, class, attribute and text, with exactly the same nesting: every element must have the same parent as in the source file (check where each </div> closes). Keep inline <svg> elements inline (don't turn them into <img>). A line break inside a text in the source is ordinary whitespace (a space), never a <br>.
2. Paste the CSS from its <style> tag, unchanged, into this section's CSS file and import it. Keep external url(...) values exactly as written.
3. Screenshot your page at 1440px and at 390px wide, compare with both reference screenshots, list every difference (missing element, spacing, font size, colour, alignment, icons showing as words), and fix them all before you reply.
```

## Message 3: section 02-about-the-company

Attach: `screenshots/desktop/02-about-the-company.png` and `screenshots/mobile/02-about-the-company.png`

```
Build section 02-about-the-company now. Touch no other section.
Source: sections/02-about-the-company.html
Must match: screenshots/desktop/02-about-the-company.png and screenshots/mobile/02-about-the-company.png (both attached: the wide one is desktop 1440px, the narrow one is mobile 390px).
The video is a YouTube <iframe> (#i9gb8h): keep it as a plain iframe with the same id, class, loading and allowfullscreen attributes and exactly the same src (https://www.youtube.com/embed/P5yHEKqx86U?&enablejsapi=1). Don't use a video library. Your screenshot tool may show it empty; that's fine.

1. Copy the markup inside <body> into the component. Change only what JSX requires (class→className, style strings→objects, for→htmlFor, SVG attributes to camelCase). Keep every element, id, class, attribute and text, with exactly the same nesting: every element must have the same parent as in the source file (check where each </div> closes). Keep inline <svg> elements inline (don't turn them into <img>). A line break inside a text in the source is ordinary whitespace (a space), never a <br>.
2. Paste the CSS from its <style> tag, unchanged, into this section's CSS file and import it. Keep external url(...) values exactly as written.
3. Screenshot your page at 1440px and at 390px wide, compare with both reference screenshots, list every difference (missing element, spacing, font size, colour, alignment, icons showing as words), and fix them all before you reply.
```

## Message 4: section 03-about-the-creator

Attach: `screenshots/desktop/03-about-the-creator.png` and `screenshots/mobile/03-about-the-creator.png`

```
Build section 03-about-the-creator now. Touch no other section.
Source: sections/03-about-the-creator.html
Must match: screenshots/desktop/03-about-the-creator.png and screenshots/mobile/03-about-the-creator.png (both attached: the wide one is desktop 1440px, the narrow one is mobile 390px).
Some <a> tags in this section have no href (they wrap the buttons): keep them as <a> without any href. Don't add href="#" and don't turn them into <button>.

1. Copy the markup inside <body> into the component. Change only what JSX requires (class→className, style strings→objects, for→htmlFor, SVG attributes to camelCase). Keep every element, id, class, attribute and text, with exactly the same nesting: every element must have the same parent as in the source file (check where each </div> closes). Keep inline <svg> elements inline (don't turn them into <img>). A line break inside a text in the source is ordinary whitespace (a space), never a <br>.
2. Paste the CSS from its <style> tag, unchanged, into this section's CSS file and import it. Keep external url(...) values exactly as written.
3. Screenshot your page at 1440px and at 390px wide, compare with both reference screenshots, list every difference (missing element, spacing, font size, colour, alignment, icons showing as words), and fix them all before you reply.
```

## Message 5: section 04-limited-time-offer

Attach: `screenshots/desktop/04-limited-time-offer.png` and `screenshots/mobile/04-limited-time-offer.png`

```
Build section 04-limited-time-offer now. Touch no other section.
Source: sections/04-limited-time-offer.html
Must match: screenshots/desktop/04-limited-time-offer.png and screenshots/mobile/04-limited-time-offer.png (both attached: the wide one is desktop 1440px, the narrow one is mobile 390px).
Some <a> tags in this section have no href (they wrap the buttons): keep them as <a> without any href. Don't add href="#" and don't turn them into <button>.

1. Copy the markup inside <body> into the component. Change only what JSX requires (class→className, style strings→objects, for→htmlFor, SVG attributes to camelCase). Keep every element, id, class, attribute and text, with exactly the same nesting: every element must have the same parent as in the source file (check where each </div> closes). Keep inline <svg> elements inline (don't turn them into <img>). A line break inside a text in the source is ordinary whitespace (a space), never a <br>.
2. Paste the CSS from its <style> tag, unchanged, into this section's CSS file and import it. Keep external url(...) values exactly as written.
3. Screenshot your page at 1440px and at 390px wide, compare with both reference screenshots, list every difference (missing element, spacing, font size, colour, alignment, icons showing as words), and fix them all before you reply.
```

## Message 6: section 05-speakers

Attach: `screenshots/desktop/05-speakers.png` and `screenshots/mobile/05-speakers.png`

```
Build section 05-speakers now. Touch no other section.
Source: sections/05-speakers.html
Must match: screenshots/desktop/05-speakers.png and screenshots/mobile/05-speakers.png (both attached: the wide one is desktop 1440px, the narrow one is mobile 390px).

1. Copy the markup inside <body> into the component. Change only what JSX requires (class→className, style strings→objects, for→htmlFor, SVG attributes to camelCase). Keep every element, id, class, attribute and text, with exactly the same nesting: every element must have the same parent as in the source file (check where each </div> closes). Keep inline <svg> elements inline (don't turn them into <img>). A line break inside a text in the source is ordinary whitespace (a space), never a <br>.
2. Paste the CSS from its <style> tag, unchanged, into this section's CSS file and import it. Keep external url(...) values exactly as written.
3. Screenshot your page at 1440px and at 390px wide, compare with both reference screenshots, list every difference (missing element, spacing, font size, colour, alignment, icons showing as words), and fix them all before you reply.
```

## Message 7: section 06-community-benefits

Attach: `screenshots/desktop/06-community-benefits.png` and `screenshots/mobile/06-community-benefits.png`

```
Build section 06-community-benefits now. Touch no other section.
Source: sections/06-community-benefits.html
Must match: screenshots/desktop/06-community-benefits.png and screenshots/mobile/06-community-benefits.png (both attached: the wide one is desktop 1440px, the narrow one is mobile 390px).
This file is 216 KB because the same illustration is embedded 9 times, so DON'T retype or shorten it. The component is ready-made in sections/06-community-benefits.jsx: copy that file into your components with a shell command (cp), unchanged, and only take the CSS from the .html file. The first part of the markup (#id864w) is hidden by the CSS; keep it. The five cards are position:sticky and stack up while you scroll, so no element around this section may have overflow hidden, auto or scroll.

1. Copy the markup inside <body> into the component. Change only what JSX requires (class→className, style strings→objects, for→htmlFor, SVG attributes to camelCase). Keep every element, id, class, attribute and text, with exactly the same nesting: every element must have the same parent as in the source file (check where each </div> closes). Keep inline <svg> elements inline (don't turn them into <img>). A line break inside a text in the source is ordinary whitespace (a space), never a <br>.
2. Paste the CSS from its <style> tag, unchanged, into this section's CSS file and import it. Keep external url(...) values exactly as written.
3. Screenshot your page at 1440px and at 390px wide, compare with both reference screenshots, list every difference (missing element, spacing, font size, colour, alignment, icons showing as words), and fix them all before you reply.
```

## Message 8: section 07-gallery

Attach: `screenshots/desktop/07-gallery.png` and `screenshots/mobile/07-gallery.png`

```
Build section 07-gallery now. Touch no other section.
Source: sections/07-gallery.html
Must match: screenshots/desktop/07-gallery.png and screenshots/mobile/07-gallery.png (both attached: the wide one is desktop 1440px, the narrow one is mobile 390px).
Each picture is wrapped in <div name="lightbox-main"> with a data-object attribute (JSON text) and, on most of them, groupname="gallery". Keep those attributes exactly, with the same JSON text and URLs: the pop-up viewer in section 11 reads them. Two pictures have no groupname; leave them without it. Clicking does nothing yet.

1. Copy the markup inside <body> into the component. Change only what JSX requires (class→className, style strings→objects, for→htmlFor, SVG attributes to camelCase). Keep every element, id, class, attribute and text, with exactly the same nesting: every element must have the same parent as in the source file (check where each </div> closes). Keep inline <svg> elements inline (don't turn them into <img>). A line break inside a text in the source is ordinary whitespace (a space), never a <br>.
2. Paste the CSS from its <style> tag, unchanged, into this section's CSS file and import it. Keep external url(...) values exactly as written.
3. Screenshot your page at 1440px and at 390px wide, compare with both reference screenshots, list every difference (missing element, spacing, font size, colour, alignment, icons showing as words), and fix them all before you reply.
```

## Message 9: section 08-testimonials

Attach: `screenshots/desktop/08-testimonials.png` and `screenshots/mobile/08-testimonials.png`

```
Build section 08-testimonials now. Touch no other section.
Source: sections/08-testimonials.html
Must match: screenshots/desktop/08-testimonials.png and screenshots/mobile/08-testimonials.png (both attached: the wide one is desktop 1440px, the narrow one is mobile 390px).

1. Copy the markup inside <body> into the component. Change only what JSX requires (class→className, style strings→objects, for→htmlFor, SVG attributes to camelCase). Keep every element, id, class, attribute and text, with exactly the same nesting: every element must have the same parent as in the source file (check where each </div> closes). Keep inline <svg> elements inline (don't turn them into <img>). A line break inside a text in the source is ordinary whitespace (a space), never a <br>.
2. Paste the CSS from its <style> tag, unchanged, into this section's CSS file and import it. Keep external url(...) values exactly as written.
3. Screenshot your page at 1440px and at 390px wide, compare with both reference screenshots, list every difference (missing element, spacing, font size, colour, alignment, icons showing as words), and fix them all before you reply.
```

## Message 10: section 09-whats-new

Attach: `screenshots/desktop/09-whats-new.png` and `screenshots/mobile/09-whats-new.png`

```
Build section 09-whats-new now. Touch no other section.
Source: sections/09-whats-new.html
Must match: screenshots/desktop/09-whats-new.png and screenshots/mobile/09-whats-new.png (both attached: the wide one is desktop 1440px, the narrow one is mobile 390px).
The dark red card at the bottom of the screenshots is the top of section 10's card, which overlaps up into this section; don't build it here. Some <a> tags in this section have no href (they wrap the buttons): keep them as <a> without any href. Don't add href="#" and don't turn them into <button>.

1. Copy the markup inside <body> into the component. Change only what JSX requires (class→className, style strings→objects, for→htmlFor, SVG attributes to camelCase). Keep every element, id, class, attribute and text, with exactly the same nesting: every element must have the same parent as in the source file (check where each </div> closes). Keep inline <svg> elements inline (don't turn them into <img>). A line break inside a text in the source is ordinary whitespace (a space), never a <br>.
2. Paste the CSS from its <style> tag, unchanged, into this section's CSS file and import it. Keep external url(...) values exactly as written.
3. Screenshot your page at 1440px and at 390px wide, compare with both reference screenshots, list every difference (missing element, spacing, font size, colour, alignment, icons showing as words), and fix them all before you reply.
```

## Message 11: section 10-newsletter-and-footer

Attach: `screenshots/desktop/10-newsletter-and-footer.png` and `screenshots/mobile/10-newsletter-and-footer.png`

```
Build section 10-newsletter-and-footer now. Touch no other section.
Source: sections/10-newsletter-and-footer.html
Must match: screenshots/desktop/10-newsletter-and-footer.png and screenshots/mobile/10-newsletter-and-footer.png (both attached: the wide one is desktop 1440px, the narrow one is mobile 390px).
The dark red card starts above this section and overlaps section 09 (a negative margin in this section's own CSS; keep it). The screenshots are cropped at the section's top edge, so only the lower part of the card shows; the whole card is in 00-full-page.png. Some <a> tags in this section have no href (they wrap the buttons): keep them as <a> without any href. Don't add href="#" and don't turn them into <button>.

1. Copy the markup inside <body> into the component. Change only what JSX requires (class→className, style strings→objects, for→htmlFor, SVG attributes to camelCase). Keep every element, id, class, attribute and text, with exactly the same nesting: every element must have the same parent as in the source file (check where each </div> closes). Keep inline <svg> elements inline (don't turn them into <img>). A line break inside a text in the source is ordinary whitespace (a space), never a <br>.
2. Paste the CSS from its <style> tag, unchanged, into this section's CSS file and import it. Keep external url(...) values exactly as written.
3. Screenshot your page at 1440px and at 390px wide, compare with both reference screenshots, list every difference (missing element, spacing, font size, colour, alignment, icons showing as words), and fix them all before you reply.
```

## Message 12: section 11-image-lightbox

Attach: `screenshots/desktop/11-image-lightbox.png` and `screenshots/mobile/11-image-lightbox.png`

```
Build section 11-image-lightbox now. Touch no other section.
Source: sections/11-image-lightbox.html
Must match: screenshots/desktop/11-image-lightbox.png and screenshots/mobile/11-image-lightbox.png (both attached: the wide one is desktop 1440px, the narrow one is mobile 390px).
This is the pop-up picture viewer (#myModal). It is hidden (display:none) until a gallery picture from section 07 is clicked; the screenshots show it open after clicking the first picture (1440x900 and 390x844 screens). Port the code in this section file's <script> (the same as js/image-lightbox.js) in a useEffect, unchanged, and remove its listeners on cleanup so nothing runs twice under React StrictMode. Clicking a picture opens the viewer on that picture, ❮ and ❯ move and wrap around, the thumbnails jump, and ✕ closes it. The two <a> arrows have no href: keep them that way.

1. Copy the markup inside <body> into the component. Change only what JSX requires (class→className, style strings→objects, for→htmlFor, SVG attributes to camelCase). Keep every element, id, class, attribute and text, with exactly the same nesting: every element must have the same parent as in the source file (check where each </div> closes). Keep inline <svg> elements inline (don't turn them into <img>). A line break inside a text in the source is ordinary whitespace (a space), never a <br>.
2. Paste the CSS from its <style> tag, unchanged, into this section's CSS file and import it. Keep external url(...) values exactly as written.
3. Screenshot your page at 1440px and at 390px wide, compare with both reference screenshots, list every difference (missing element, spacing, font size, colour, alignment, icons showing as words), and fix them all before you reply.
```

## Message 13: section 12-made-with-tagmango-badge

Attach: `screenshots/desktop/12-made-with-tagmango-badge.png` and `screenshots/mobile/12-made-with-tagmango-badge.png`

```
Build section 12-made-with-tagmango-badge now. Touch no other section.
Source: sections/12-made-with-tagmango-badge.html
Must match: screenshots/desktop/12-made-with-tagmango-badge.png and screenshots/mobile/12-made-with-tagmango-badge.png (both attached: the wide one is desktop 1440px, the narrow one is mobile 390px).
This badge is fixed to the bottom-right corner of the screen (12px from the right and bottom), on top of the page, as in index.html. It stays there while the page scrolls.

1. Copy the markup inside <body> into the component. Change only what JSX requires (class→className, style strings→objects, for→htmlFor, SVG attributes to camelCase). Keep every element, id, class, attribute and text, with exactly the same nesting: every element must have the same parent as in the source file (check where each </div> closes). Keep inline <svg> elements inline (don't turn them into <img>). A line break inside a text in the source is ordinary whitespace (a space), never a <br>.
2. Paste the CSS from its <style> tag, unchanged, into this section's CSS file and import it. Keep external url(...) values exactly as written.
3. Screenshot your page at 1440px and at 390px wide, compare with both reference screenshots, list every difference (missing element, spacing, font size, colour, alignment, icons showing as words), and fix them all before you reply.
```

## Message 14: behaviours + full-page check

Attach: `screenshots/desktop/00-full-page.png` and `screenshots/mobile/00-full-page.png`

```
All 12 sections are in. Now port the rest of the page's behaviours from the js/ folder to React (useEffect in the right components), with exactly the same behaviour. Don't change any markup or CSS.
1. js/nav-toggle.js: on mobile, tapping the hamburger (#i2orm0a) opens and closes the menu (#ixnbusc) over the page with the same min-height animation, and its icon (#iszpc5e) swaps between fa-bars and fa-times.
2. js/nav-reset-on-resize.js: when the window grows to desktop width while the menu is open, the menu goes back to its normal place and the icon to fa-bars.
3. js/forward-query-params.js: copy the page's ?query params (UTMs) onto every link's href, once. Make sure it really runs once, also under React StrictMode's double effects: a link must never get the params twice. Links without href stay without href, and the 4 empty hrefs (logo and menu) stay empty, as in the original.
4. js/aos-init.js: call AOS.init() once the page has loaded, as the original does.
5. Check the pop-up picture viewer (js/image-lightbox.js) still works with all 8 gallery pictures, and that the five benefit cards in section 06 still stack while scrolling.
Then test each one in the preview: tap the hamburger twice at 390px, open the viewer and use ❯, ❮, a thumbnail and ✕, scroll through section 06, and load the page with ?utm_source=test and check a link. Compare the whole page at 1440px and 390px with the attached full-page screenshots from top to bottom. Report what you tested; fix them all before you reply.
```
