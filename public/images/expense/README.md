# Expense page assets

Upload **images** and **videos** here. The expense page supports both.

## Images (jpg/png)

- `hero.jpg` – Hero / product visual
- `manage-cycle.jpg` – Manage entire cycle section
- `mileage.jpg` – Mileage tracking
- `receipts-ocr.jpg` – Read receipts intelligently
- `ledgers.jpg` – Enhance visibility with ledgers
- `audits.jpg` – Effortless audits
- `corporate-cards.jpg` – Dice Card / corporate cards
- `old-way.jpg` / `dice-way.jpg` – Old way vs Dice way (optional)

## Videos (mp4 or webm)

You can use videos in place of (or with) images. If both are present, the video is shown and the image is used as the poster/thumbnail.

- `hero.mp4` – Hero section (autoplay muted when in view)
- `manage-cycle.mp4` – Manage entire cycle
- `mileage.mp4` – Mileage tracking block
- `receipts-ocr.mp4` – Read receipts block
- `ledgers.mp4` – Ledgers block
- `audits.mp4` – Audits block
- `corporate-cards.mp4` – Corporate cards section

**To enable a video on the page:** add the file to this folder (e.g. `hero.mp4`). The components already look for the same base name (e.g. `hero.jpg` and `hero.mp4`). For feature blocks, pass the optional `videoPath` prop from the expense page if you use a different path.

Until files are added, placeholders are shown.
