# Health Guttu — free website on GitHub Pages

Cost: ₹0. You only need a free GitHub account (github.com). No coding, no terminal.

> **Free GitHub accounts can only publish Pages from a PUBLIC repository.** That means anyone can read the files in
> `data/` (including draft articles). Keep unfinished or unverified writing out of the repo until it is ready.

## A. Put the website online (about 10 minutes, one time)

1. **Sign in** at github.com (create a free account if needed).
2. Click **+ → New repository**.
   - Name: `healthguttu` (the site will be `https://YOUR-USERNAME.github.io/healthguttu/`)
     — or name it exactly `YOUR-USERNAME.github.io` to get the shorter address `https://YOUR-USERNAME.github.io/`.
   - Choose **Public**. Click **Create repository**.
3. **Unzip** the downloaded file on your computer. On the new repo page click **uploading an existing file**
   and drag in **everything inside the unzipped folder** (the `.github` folder must go too — it is hidden on some
   computers; on Windows turn on "Hidden items", on Mac press Cmd+Shift+. in Finder).
   Click **Commit changes**.
   - Check afterwards that the repo shows a `.github/workflows/deploy.yml` file. If it is missing, upload it again
     (Add file → Create new file → type `.github/workflows/deploy.yml` and paste the contents).
4. Go to **Settings → Pages**. Under **Build and deployment → Source** choose **GitHub Actions**.
5. Open the **Actions** tab. A run called "Deploy to GitHub Pages" starts by itself (if it doesn't, click it →
   **Run workflow**). Wait 2–4 minutes for the green tick.
6. Your site is live at the address shown under **Settings → Pages**.

If the run fails (red cross), click it, open the failed step and read the message. The most common cause is a typo in
a `.json` file in `data/` (see section B) — it names the file that is broken.

## B. Changing content (no coding)

All content is in plain files inside the `data/` folder. To edit one: open it on github.com → click the **pencil
icon** → change the text → **Commit changes**. The site rebuilds itself in 2–4 minutes.

| File | What it controls |
|---|---|
| `data/settings.json` | Social links, contact email, Google Analytics ID, site description |
| `data/articles.json` | All articles (English + Kannada) |
| `data/videos.json` | Videos shown on the site (starts empty — nothing fake is shown) |
| `data/categories.json` | The 12 topics |
| `data/hosts.json` | The host characters |

Be careful to keep commas, quotes and brackets exactly as they are. If you break it, GitHub tells you in the Actions
tab; use **History** on the file to go back.

### Add a video
Open `data/videos.json` (it contains `[]`) and put this between the brackets. Use the real YouTube video id — the
part after `v=` in the link.
```json
{
  "id": "YOUTUBE_VIDEO_ID",
  "title": "Exact title of the video",
  "description": "One or two lines about it.",
  "type": "long",
  "language": "kn",
  "category": "heart-health",
  "featured": false,
  "publishedAt": "2026-12-01T00:00:00Z",
  "durationSec": 480,
  "relatedArticleSlugs": [],
  "source": "manual"
}
```
`type` is `"long"` or `"short"`. `language` is `"kn"`, `"en"` or `"unset"`. `category` is a topic slug from
`categories.json`. For a second video add a comma after the `}` and paste another block.

### Add an article
Copy one whole article block in `data/articles.json` (from `{` to its closing `}`), paste it after a comma, and change
the text. Important fields:
- `"status": "published"` shows it; `"draft"` hides it.
- Each language has `"ready": true/false`. **A language only appears on the site when `ready` is true.** Set
  Kannada to true only after a person who knows the topic has checked the translation.
- `"publishAt": "2026-12-20"` hides a published article until that date. The site rebuilds every morning, so it
  appears the next morning (or run the workflow by hand).
- The article text (`body`) is Markdown: `## Heading`, `**bold**`, `- list item`.
- Add real sources in `references`. Leave `reviewer.verified` as `false` unless a real, verified professional
  actually reviewed it — a reviewer is shown only when it is `true`.

### Add your own pictures
In the repo open the `public/uploads/` folder → **Add file → Upload files**. Then use the path in the data file,
for example `"image": "/uploads/my-picture.webp"`. Use WebP/JPG/PNG under about 300 KB.

### Contact form
By default the Contact page shows buttons to your Instagram and YouTube. To receive messages:
- **Simple:** put your email in `settings.json` → `"contactEmail"`. The form then opens the visitor's email app.
- **Better (free):** make a free form at formspree.io, copy its form URL, and paste it into
  `"contactFormEndpoint"` in `settings.json`. Messages then arrive in your inbox.
Never publish an email address you don't want public — it will be visible on the site.

### Google Analytics / Search Console
Paste your GA4 id (looks like `G-XXXXXXX`) into `"ga4Id"` in `settings.json`. For Search Console paste the
verification token into `"searchConsoleToken"`. Submit `…/sitemap.xml` there.

## C. Your own domain (optional, not free)
A domain such as healthguttu.com costs roughly ₹800–1,000/year. In **Settings → Pages → Custom domain** enter it,
add the DNS records GitHub shows, then add a repository variable `SITE_URL` with your address
(**Settings → Secrets and variables → Actions → Variables**, e.g. `https://healthguttu.com`).

## What this free version does NOT have
No admin login, no image upload form, no message inbox, no YouTube auto-sync. You edit the `data/` files instead.
The full version (with admin panel) needs a server host such as Vercel + Supabase; it is the folder `healthguttu`.
Also: `robots.txt` and `sitemap.xml` only work for search engines when the site is at the domain root
(`USERNAME.github.io` repo name, or a custom domain). On `USERNAME.github.io/healthguttu/` Google still finds pages
through links and Search Console, but ignores robots.txt.

## For developers
`npm install` → `npm run dev` (local) → `npm run build` (writes the static site to `out/`).
Env vars used by the build: `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_BASE_PATH` (set automatically by the workflow).
