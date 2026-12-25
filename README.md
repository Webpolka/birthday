# HAPPY BIRTHDAY, MY LOVE

Premium interactive birthday experience built with React, Vite and TypeScript. Ready for GitHub Pages via GitHub Actions.

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:5173.

## Type check and build

```bash
npm run lint
npm run build
```

## Deployment to GitHub Pages

1. Create a new GitHub repository and push this project to the `main` branch.
2. On GitHub, open **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Push to `main` (or run the workflow manually via **Actions → Deploy to GitHub Pages → Run workflow**).
5. The workflow builds the project and deploys `dist/`.
6. The published URL appears in the workflow run and in Settings → Pages.

The Vite `base` is set to `./` so the build works for any repository name.

## Customization

Edit `src/config/birthday.ts`:

- `recipientName` — recipient name.
- `senderName` — sender name.
- `mainHeading` — main heading.
- `message` — personal message.
- `finalWish` — final wish.
- `audioSrc` — path to music file.
- `sceneDurations` — scene durations in ms.

## Music

Place your music file at `public/audio/birthday.mp3`. If the file is missing, the app shows a gentle notice and keeps working.

## Replace text / name

Change the values in `src/config/birthday.ts` and rebuild. No other files need editing.# birthday
