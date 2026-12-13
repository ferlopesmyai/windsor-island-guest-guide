# Windsor Island guest guide

Mobile guest guide for our Orlando house, linked from the QR frame in the kitchen.

- Live: https://ferlopesmyai.github.io/windsor-island-guest-guide/
- Edit `index.html` to update the guide (the QR address never changes).
- `print/`: QR code and 8x10 frame sign (PDF), `sign.html` is its source.
- All text lives in the `T` dictionary in `index.html` (EN, ES, PT, FR).
- Share buttons: Plan your stay, Rules and Parking share a picture card (`shareCard(id)` builds it from the section); How things work shares a PDF from `pdf/`.
- `tools/make-pdfs.js`: rebuilds `pdf/how-things-work-<lang>.pdf` with Playwright. Run it after changing How things work.
