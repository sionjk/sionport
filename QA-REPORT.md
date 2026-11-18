# Release review — November 18, 2026

## Scope
All seven pages checked in the Chromium-based Codex in-app browser at widths 320, 390, 768 and 1440 pixels. Desktop and mobile screenshots visually inspected for home, About, experience, projects, design, media and photos across the review.

## Fixed
- Removed a body minimum-width rule that caused horizontal scrolling on 320px screens with a vertical scrollbar.
- Reset scroll position when switching pages.
- Removed leftover thumbnail hover translation to match the simple visual direction.
- Added image MIME types to the included local preview server.

## Passed
- All seven page routes have no horizontal overflow at the four checked widths.
- Navigation, browser Back, and deep-linked page reload work.
- Four projects render, including both ASCII canvases.
- Logo sheet remains single-image; three shirt images wrap through their controls.
- Photo destination selection, next controls, and thumbnail grid operate.
- Both email links point to mailto:sionjking@gmail.com; no Gmail-only compose URL.
- All 17 public external URLs returned HTTP 200 during the check.
- No browser console errors or warnings during the reviewed flows.
- Local asset references and JavaScript syntax checked; root and dist are byte-identical for deployment files.
- Original photos retained; no compressed chat-demo images substituted.

## Limits
This is not an exhaustive cross-browser or accessibility certification. Safari/Firefox and physical devices were not tested. Sending email was not tested because it depends on each visitor's configured mail handler. The original source images set their maximum quality, including the existing lower-resolution Halo helmet image and cover thumbnails. Hosting settings and automatic deployment connection were inferred from the repository documentation, not inspected in the Vercel account.
