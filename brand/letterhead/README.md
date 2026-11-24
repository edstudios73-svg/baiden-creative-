# Baiden Creatives letterhead

A4 letterhead template (Word and PDF), black and white.

- `art.html`: the header and footer artwork (logo tab, phone and web bar, contacts, striped band).
- `render.cjs`: renders `head.png` and `foot.png` from `art.html` at 300 dpi (needs Playwright).
- `build.cjs`: builds `Baiden-Creatives-Letterhead.docx` with the artwork in the header and
  footer and grey placeholder text in the body (needs the `docx` package).

To change a phone number, email or wording: edit `art.html`, then run
`node render.cjs && node build.cjs`, then convert the .docx to PDF (Word: Save as PDF).

This folder is not part of the website; nothing here is served.
