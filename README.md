# Christian Ivan Pronuevo — Portfolio Website

A premium, responsive one-page portfolio built with **React 19 + Vite + Tailwind CSS v4**.
All personal content lives in one file, so you can update the site without touching the design.

---

## 1. Run it on your computer

You need **Node.js 20 or newer** (download from https://nodejs.org).

```bash
cd portfolio
npm install        # first time only
npm run dev        # opens a local preview at http://localhost:5173
```

Other commands:

| Command           | What it does                                            |
| ----------------- | ------------------------------------------------------- |
| `npm run build`   | Creates the production website in the `dist/` folder    |
| `npm run preview` | Serves the built `dist/` folder locally to double-check |

---

## 2. Update your information

Open **`src/content/siteConfig.js`**. Every section of the site reads from it, and each part is commented.

| What you want to change          | Where in `siteConfig.js`                        |
| -------------------------------- | ----------------------------------------------- |
| Name, title, location            | `profile`                                       |
| Profile photo                    | `profile.photo` (file goes in `public/images/`) |
| Résumé download button           | `profile.resumeUrl` (put the PDF in `public/`)  |
| Email, LinkedIn, Upwork, Facebook | `contact` (empty `''` hides the link)          |
| Roles and "Also" line           | `profile.roles`, `profile.additional`           |
| Hero intro and quick facts       | `hero`                                          |
| About text                       | `about`                                         |
| Areas of work (About section)    | `services` (`level`: core / additional / learning) |
| Skills and their groups          | `skills`, `skillLevels`                         |
| Website-development showcase     | `webDev` (screenshots in `webDev.showcase`)     |
| Projects                         | `projects`                                      |
| Experience (dates, companies)    | `experience`                                    |
| Navigation links                 | `navLinks`                                      |

**Photo tip:** the current photo is `public/images/profile.webp`, a circular crop. To replace it, save a
square image (at least 800×800 px) as `public/images/profile.webp` or change `profile.photo`.

**Icons:** areas of work and skills use icon names from https://lucide.dev/icons. If you pick a new icon,
add it to the list at the top of `src/components/Icon.jsx`.

**Colours and fonts:** edit the tokens at the top of `src/index.css`.

---

## 3. Add a project

In `siteConfig.js`, copy one project block inside `projects: [ ... ]`, paste it at the end, and edit it:

```js
{
  id: 'my-new-project',                 // unique, no spaces
  title: 'Bakery Landing Page',
  category: 'Website Development',
  type: 'learning',                     // 'learning' = hands-on project, 'demo' = demonstration, 'client' = real client work
  summary: 'One or two sentences shown on the card.',
  description: ['Paragraph shown in the details window.', 'Another paragraph.'],
  highlights: ['Responsive design', 'Landing page'],
  tools: ['React', 'Tailwind CSS'],
  image: '/images/projects/bakery.webp', // screenshot in public/images/projects/
  gallery: ['/images/projects/bakery.webp', '/images/projects/bakery-mobile.webp'], // optional
  cover: 'website',                     // designed cover used when image is ''
  liveUrl: 'https://bakery-example.com', // "Visit live website" button (hidden if '')
},
```

Screenshots look best at 1440×900 (desktop) and 390×844 (mobile).

---

## 4. Contact form

The form works without a backend: when a visitor presses **Send Message**, their email app opens with the
message ready to send to `contact.email`.

To receive messages straight to your inbox instead:

1. Create a free form at https://formspree.io and copy its endpoint (looks like `https://formspree.io/f/abcdwxyz`).
2. In Vercel, open your project → **Settings → Environment Variables** and add
   `VITE_FORM_ENDPOINT` = your endpoint. (For local testing, copy `.env.example` to `.env` and fill it in.)
3. Redeploy. The form now sends directly and shows a confirmation.

---

## 5. Deploy to Vercel

1. Put this folder in a GitHub repository (or use `npx vercel` from this folder).
2. Go to https://vercel.com → **Add New → Project** → import the repository.
3. Vercel detects Vite automatically (`npm run build`, output `dist`). Press **Deploy**.
4. Optional: add `VITE_FORM_ENDPOINT` under Environment Variables (see above).

`vercel.json` is already included, and Vercel serves `public/404.html` for unknown pages.

### Connect your own domain

1. In Vercel: **Project → Settings → Domains → Add**, type your domain (e.g. `christianivan.com`).
2. At your domain registrar, add the DNS records Vercel shows. Usually that's an **A record** for `@`
   pointing to Vercel's IP and a **CNAME** for `www` pointing to `cname.vercel-dns.com`.
3. Wait for DNS to update (minutes to a few hours). Vercel adds HTTPS automatically.
4. Replace `https://your-domain.com/` with your real domain in `index.html` (canonical and `og:url`),
   `public/robots.txt` and `public/sitemap.xml`.

---

## Project structure

```
portfolio/
├── index.html                 SEO title, description, Open Graph tags
├── vercel.json                Vercel settings
├── .env.example               Optional form-service variable
├── public/
│   ├── images/profile.webp    Your photo
│   ├── images/projects/       Project screenshots
│   ├── favicon.svg, apple-touch-icon.png, og-image.png
│   ├── robots.txt, sitemap.xml
│   └── 404.html               Custom "page not found"
└── src/
    ├── content/siteConfig.js  ← ALL YOUR CONTENT
    ├── index.css              Design tokens (colours, fonts)
    ├── App.jsx                Section order
    ├── sections/              Navbar, Hero, About, Skills, Experience,
    │                          Projects, WebShowcase, Contact, Footer
    ├── components/            Reusable pieces (icons, covers, project demos…)
    └── hooks/                 Active-section tracking for the navigation
```

Tip: add `?noanim` to the URL (e.g. `http://localhost:5173/?noanim`) to turn off entrance animations,
which is handy when taking screenshots of the full page.
