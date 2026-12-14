# NexGen Fuel Works

Premium corporate website and phased CMS project for NexGen Fuel Works Limited. The public site uses verified content and photographs extracted from the supplied 2026 company profile.

## Run locally

Requires Node.js 20.9 or newer and npm.

```powershell
npm install
npm run dev
```

Open http://127.0.0.1:3000. The public application is in `frontend/`.

```powershell
npm run typecheck
npm run lint
npm run build
npx playwright install chromium
npm run test:e2e
```

For an existing compatible Chromium installation, set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` to its absolute executable path. Tests cover desktop/mobile layout, accessibility, menu behavior, service navigation, product search, project filtering, quotation email context, public routes and SEO endpoints.

## Docker deployment

From the repository root, run:

```sh
docker compose up --build -d
```

Open `http://YOUR_SERVER_IP:3002` (or `http://localhost:3002` locally). No environment file or additional setup is required.

Use `docker compose logs -f` to view logs and `docker compose down` to stop the site.

For `new.nexgenfuelworks.com`, follow the [Nginx and HTTPS setup](infrastructure/nginx/README.md).

## Project contents

- `frontend/src/app/`: server-rendered public routes and SEO.
- `frontend/src/components/`: accessible navigation, layout and interactive catalogue.
- `frontend/src/data/company.ts`: structured local source content.
- `frontend/public/images/profile/`: all original embedded company profile images.
- `scripts/extract-profile.py`: reproducible text/media/provenance extraction.
- `docs/architecture.md`: public/admin/backend boundaries and planned data lifecycle.
- `docs/content-inventory.md`: verified claims and missing information.
- `docs/design-system.md`: typography, color, spacing and interaction conventions.
- `docs/roadmap.md`: the eight delivery phases.
- `docs/verification.md`: actual verification outcomes and current limits.

## Current scope

Architecture and content extraction are implemented. The homepage includes all eleven requested sections. Public listing and detail routes, catalogue search/pagination, project filtering, leadership, partners, offices and SEO are implemented using local structured content.

Quotation actions prepare an email in the visitor’s own email client. They do not create a stored enquiry and do not report a server submission. No backend, CMS, authentication, uploads or publishing workflow is currently implemented. The reserved `admin/`, `backend/` and `infrastructure/` directories are for later phases. News contains an honest empty state; privacy and terms are clearly marked pending company approval and are excluded from indexing.

Do not deploy this as the final CMS product. Complete phases 4–8 and obtain approved legal text and company content review first. Production deployment and live infrastructure changes require explicit approval.

## Source and design

The original DOCX is preserved in the workspace root. To reproduce extraction:

```powershell
python scripts/extract-profile.py
```

Text and media provenance are recorded in `docs/`. The redesigned hero uses a locally stored, wide-angle Pexels forecourt photograph by Jacob Evans, credited and explicitly marked illustrative; source and licence details are in `docs/stock-photography.md`. No stock or generated imagery is represented as NexGen project photography. Partner names use typography because separate approved partner logo assets were not supplied. Fonts are locally served through Fontsource. The production build needs no remote font download.

Framework setup follows the [Next.js installation documentation](https://nextjs.org/docs/app/getting-started/installation) and [Motion for React documentation](https://motion.dev/docs/react-installation). Installed versions are recorded in `package-lock.json`.
