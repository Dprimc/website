# denisprimc.com

Personal site of Denis Primc: practical IT videos, a free password generator, and ways to work together.

Built with [Astro](https://astro.build) as static pages and hosted on Cloudflare Workers. There is no server code and no database.

## Work on it

Needs Node 22.23.4 or newer.

```bash
npm install
npm run dev       # edit with live reload, http://localhost:4321
npm run preview   # build and run it the way Cloudflare does, http://localhost:8787
```

## Change things

| To change | Edit |
| --- | --- |
| Email, social links, Substack address | `src/data/site.ts` |
| Videos on the homepage | `src/data/videos.ts`, with thumbnails in `src/assets/videos/` |
| Latest videos on the homepage | Nothing: GitHub updates them every Monday (`scripts/update-videos.mjs`) |
| Topics and their videos on the homepage | `src/data/topics.ts` |
| Gear and Amazon links on the home lab page | `src/data/gear.ts` |
| Page text | `src/pages/` |
| Colours, type and shared styles | `src/styles/global.css` |
| Header, footer, cookie banner | `src/components/` |
| Redirects from old addresses | `public/_redirects` |
| Security headers | `public/_headers` |
| Image shown when a link is shared | `public/share.jpg` (1200 x 630) |

**Substack:** paste the address into `substack` in `src/data/site.ts`. Links then appear in the menu, homepage and footer.

**New page:** add its address to `src/pages/sitemap.xml.ts` as well.

## Deploy

Cloudflare Workers Builds deploys every push to `main`:

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Non-production branch deploy command: `npx wrangler versions upload`

To deploy by hand, run `npx wrangler login` once, then `npm run deploy`.

The Worker's name in Cloudflare must match `name` in `wrangler.jsonc` (`denisprimc`).

## Privacy

Google Analytics loads only after a visitor accepts it, and never on the password generator page. Visitors can change their choice at `/privacy/#cookies`. If you add a service that collects data, update `src/pages/privacy.astro`.
