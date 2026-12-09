# ESTIAK HASAN — Cinematic Creative Portfolio & GitHub CMS

Personal portfolio website and lightweight GitHub-backed Content Management System (CMS) for **Estiak Hasan** — Cinematographer, Photographer, and Graphic Designer.

Built with React, TypeScript, Vite, Tailwind CSS, Motion, and deployed for free on **GitHub Pages** using repository JSON storage (`public/data/portfolio.json`) and GitHub REST API commits.

---

## 1. Installation Instructions

Prerequisites: **Node.js 20+** and **npm**.

```bash
npm install
```

## 2. Local Development Instructions

Start the development server on port `3000`:

```bash
npm run dev
```

Run TypeScript type-checking and production build:

```bash
npm run lint
npm run build
```

Run unit tests for portfolio logic, video embed parsing, Base64 UTF-8 encoding, and validation:

```bash
npx --yes tsx --test src/utils/portfolioLogic.test.ts
```

## 3. GitHub Repository Configuration

Default non-secret repository settings live in `src/config/github.ts`:

```ts
export const DEFAULT_GITHUB_CONFIG = {
  owner: 'estiak-hasan',
  repo: 'portfolio',
  branch: 'main',
  dataPath: 'public/data/portfolio.json',
  uploadsDir: 'public/uploads',
};
```

Update `owner`, `repo`, and `branch` in `src/config/github.ts` to match your GitHub repository (or update them directly in the Admin login screen—only non-secret repository coordinates are saved in browser `localStorage`).

**Important:** Never commit a GitHub Personal Access Token into `src/config/github.ts`, `.env`, or any frontend file.

## 4. Fine-Grained Personal Access Token Setup

To edit and publish content from the Admin Dashboard:

1. Open GitHub **Settings -> Developer settings -> Personal access tokens -> Fine-grained tokens**.
2. Click **Generate new token**.
3. Set **Repository access** to **Only select repositories** and select your portfolio repository.
4. Under **Repository permissions**, set **Contents** to **Read and write** (no other permissions are required).
5. Generate and copy the token (`github_pat_...`).

## 5. Admin Dashboard Access Instructions

1. Visit `/#/admin` (for example, `https://username.github.io/repository-name/#/admin`).
2. Verify your GitHub Owner, Repository Name, Branch, and Data JSON path.
3. Paste your Fine-grained Personal Access Token and click **Connect & Load Data**.
4. Make edits across any of the 10 modules (Overview, Profile, Portfolio Projects, Product Showcase, Gallery, Services, Testimonials, Contact, Social Links, Website Settings).
5. Click **Save & Publish to GitHub** to commit the updated `public/data/portfolio.json` directly to your repository.

## 6. GitHub Pages Deployment Instructions

The repository includes an official GitHub Actions workflow at `.github/workflows/deploy.yml` and relative asset base configuration (`base: './'` in `vite.config.ts`), supporting both user sites (`https://username.github.io/`) and project repositories (`https://username.github.io/repository-name/`).

To enable GitHub Pages:

1. Push your repository to GitHub on the `main` branch.
2. Go to **Repository Settings -> Pages**.
3. Under **Build and deployment -> Source**, select **GitHub Actions**.
4. Every push or Admin CMS publish to `main` automatically triggers the build and deploys `dist/` to GitHub Pages.

## 7. How to Add or Edit Products

1. Open `/#/admin` and select **Product Showcase** in the sidebar.
2. Click **Add Product** (or click the edit icon on an existing product).
3. Enter a Title, Category, Short Description, Full Description, optional Price Text, optional External URL, and Inquiry Button Label.
4. Upload a Cover Image and optional Preview Gallery images.
5. Toggle **Published** on and click **Add to Draft** / **Update Product**, then click **Save & Publish to GitHub**.

## 8. How to Upload Portfolio Images

1. Inside **Profile Settings**, **Portfolio Projects**, **Product Showcase**, **Gallery Management**, or **Services Management**, drag and drop an image (JPG, PNG, WebP, or AVIF) into the uploader or click **browse file**.
2. The browser automatically validates the file, resizes large dimensions down to at most `2000px`, compresses it to WebP targeting `<= 1 MB`, and generates a unique safe filename.
3. When connected with a GitHub token, the image is committed directly into `public/uploads/` via the GitHub Contents API, and its relative path (`uploads/...`) is inserted into the item.
4. Click **Save & Publish to GitHub** to save the updated `public/data/portfolio.json` references.

To replace the default Hero portrait manually in Git, place your portrait at `public/images/hero-estiak.webp` and set `profile.heroImage` to `images/hero-estiak.webp` in `public/data/portfolio.json` (or upload directly via **Profile Settings -> Hero Portrait Asset** in `/#/admin`).

## 9. Known Limitations of the Static CMS

- **Owner-Operated Client-Side CMS:** This architecture uses GitHub's REST API directly from the browser without a custom backend server or multi-user database.
- **In-Memory Token Security:** Your Personal Access Token is held strictly in React component memory during your browser session and is cleared on refresh or logout.
- **GitHub Pages Rebuild Delay:** After clicking **Save & Publish to GitHub**, commits are saved immediately to `public/data/portfolio.json`, while GitHub Pages typically takes 30–90 seconds to rebuild and serve the updated live site.
- **Direct Contact Links:** Because GitHub Pages hosts static files only without a mail server, visitor contact buttons use direct `tel:` and `mailto:` links rather than an unbacked form.
