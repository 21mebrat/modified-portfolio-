# Mebrat Matebie — Portfolio (`Axumite Editorial`)

Personal portfolio for **Mebrat Matebie**, Full-Stack Software Engineer in Addis Ababa, Ethiopia. Rebuilt with **Next.js 16 (App Router)**, **React 19**, **strict TypeScript**, **Tailwind CSS v4**, **Motion**, and **React Three Fiber**.

## Architecture

- `src/app/` — App Router entrypoints (`layout.tsx`, `page.tsx`, `work/page.tsx`, `work/[slug]/page.tsx`, `icon.tsx`, `opengraph-image.tsx`, `sitemap.ts`, `robots.ts`). Server Components by default.
- `src/components/` — Editorial sections (`HeroSection`, `CaseStudiesSection`, `SupportingWorkSection`, `ExperienceSection`, `CapabilitiesSection`, `ContactSection`, `SiteHeader`, `SiteFooter`) with small Client Component boundaries (`MobileNavDrawer`, `CopyEmailButton`, `ArchitectureDiagram`, `EditorialReveal`, `ArchitecturalReliefLoader`).
- `src/components/three/` — Lazy-loaded React Three Fiber architectural relief (`ArchitecturalRelief.tsx`) paired with an interactive static SVG fallback (`ArchitecturalReliefFallback.tsx`) for reduced motion, mobile viewports, or unavailable WebGL.
- `src/content/` — Strongly typed portfolio content (`en.ts`) sourced from the CV, structured behind `src/lib/i18n/types.ts` so reviewed Amharic translations (`am.ts`) can be enabled without structural changes.
- `src/lib/site.ts` — Centralized contact channels and `NEXT_PUBLIC_SITE_URL` handling.
- `public/cv/Mebrat-Matebie-CV.pdf` — Downloadable CV served directly from `/cv/Mebrat-Matebie-CV.pdf`.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Quality Checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Environment & Deployment Notes

- **Canonical Site URL**: The production domain is intentionally left unconfigured until confirmed. Set `NEXT_PUBLIC_SITE_URL` (for example `https://your-domain.com`) in your hosting environment to activate canonical `metadataBase` URLs, `sitemap.xml` absolute URLs, and `robots.txt` sitemap references.
- **Analytics & Forms**: No third-party analytics or unconfigured email services are active. Direct contact uses `mailto:maytotmat@gmail.com` and a clipboard copy interaction.
- **CV Replacement**: You can overwrite `public/cv/Mebrat-Matebie-CV.pdf` with an updated PDF export at any time without code changes.
