# Luckycat - VNT Profile

A minimal personal profile website based on the supplied reference image.

## Why this version has no build step

This profile is a single static page: it shows an avatar, a name, an optional introduction, social icons, and a Light/Dark theme switch. HTML, CSS, and JavaScript are enough for these features, so this version does not need React, Vite, Node.js, npm, or a bundler. This avoids the previous deployment problem where GitHub Pages was serving React source files instead of compiled output.

## Preview locally

Open `index.html` in a browser. No installation is needed.

## Update your profile

Edit `config.js`:

- `name`: the display name.
- `avatar`: the avatar image path.
- `bio`: keep it empty (`""`) to leave the dashed box blank.
- `socials`: add or edit the social media URLs.

The current GitHub and Discord links are already filled in. Facebook, Instagram, and YouTube are included as supported icons; their icons appear automatically after you add a valid profile URL. Empty URLs are hidden so visitors do not see links that do not work.

## Replace the avatar

Replace `assets/avatar.jpg` with your own square image and keep the same filename. The page crops it into a circle automatically. You can also change the `avatar` value in `config.js` if you prefer another filename.

## Supported social icons

The icons currently included are:

- Facebook (`facebook`)
- GitHub (`github`)
- Discord (`discord`)
- Instagram (`instagram`)
- YouTube (`youtube`)

Each icon uses the same 27px box, stroke color, line width, and hover behavior. To add another platform, add its SVG markup to the `ICONS` object in `script.js`, then add an item for it in `config.js`.

## Deploy to this GitHub Pages site

Repository: `https://github.com/luckycat-VNT/Luckycat-VNT.github.io`

1. Add or replace the files from this project in the repository's `main` branch. Keep `.github/workflows/deploy.yml` at exactly this path.
2. Open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Commit/push the files. The workflow named **Deploy Luckycat profile to GitHub Pages** will publish the site automatically.
5. Check the **Actions** tab. The `Deploy website` job must finish with a green check.

Website: `https://luckycat-vnt.github.io/`

This workflow publishes the static files directly. There is no `npm install` or `npm run build` step.
