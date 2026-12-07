# Agent guidelines

Personal portfolio for Mikael Huovinen (mikhuov). It mainly shows programming work, plus work history and art. SvelteKit renders the site and Sanity holds all of its content.

## What the site is

- **Home:** a short CV-style synopsis, links to GitHub and LinkedIn, a CV download button, and exactly two highlighted projects.
- **Project cards:** highlighted projects are portrait "deed" cards (inspired by board-game property cards, but with original wording and no copied artwork): colour band by category, short summary, a dotted ledger of facts from Sanity, and the cover or a pipeline diagram on the back, shown by flipping the card on hover or keyboard focus. They sit in a draggable, swipeable carousel (`Carousel.svelte`): two cards per view on desktop and tablet, one on phones.
- **Project page:** clicking a highlighted project moves smoothly to its detail page (View Transitions; the card cover morphs into the page cover).
- **Art:** a separate gallery page, reached from the navigation.
- **Navigation:** a top bar on desktop and tablet; on phones it gives way to a floating dock at the bottom of the screen, so the page opens on the hero and CV card. The active tab follows the page and, for links to home-page sections, the section scrolled into view.
- **Footer:** a subtle, faded "View this portfolio on GitHub" link.
- **Language:** English only.
- **GitHub links on projects are optional.** Some projects (such as the expense tracker) have private source code. Never link to, copy from or describe private code in a way that leaks it. Show technical depth with write-ups, diagrams, rewritten snippets, clips and numbers instead.

Keep it as simple as possible. Build what was asked, nothing extra.

## Hard rules

- Don't add descriptions: not to the GitHub repo, not in `package.json`, not as Sanity field descriptions, unless asked.
- All visible copy and all content images come from Sanity. No hard-coded text, sample data or content images in the code.
  - Exceptions: accessibility-only text (the skip link), the error page, and brand names (GitHub, LinkedIn).
  - Fonts and the favicon are part of the design, not content. They live in `sveltekit-app/static/`, except the card title font, which comes from the `@fontsource/barlow-condensed` package.
- No placeholder or demo modes in code. If content is missing, the element is hidden.
- Never write to the Sanity dataset (import, publish, delete) without the owner's explicit approval.
- Never commit `.env` files or tokens. Don't add generated reports (Lighthouse, test results, validation notes) to the repo.
- Don't commit, push, open pull requests or create repositories unless asked.

## Stack

- SvelteKit 3, Svelte 5 (runes) and TypeScript, deployed on Vercel (`@sveltejs/adapter-vercel`).
- Sanity Studio 6. The project ID and dataset come from environment variables (see Environment); the dataset is public and read without a token.
- npm workspaces: `sveltekit-app/` and `studio/`.
- ESLint (one config per workspace) and Prettier (one config at the root: tabs, single quotes).
- Fonts: Libre Franklin (self-hosted in `sveltekit-app/static/fonts/`) for text and headings; Barlow Condensed 800 (via `@fontsource/barlow-condensed`) for card titles only.

```
studio/
  schemaTypes/        one file per type, plus shared fields in fields.ts
  structure.ts        Studio sidebar with the singletons first
  env.ts              project and dataset from studio/.env, for the Studio and the CLI
  sanity.config.ts    singleton rules
  sanity.cli.ts       CLI and TypeGen config
sveltekit-app/src/
  env.ts              environment variables (Sanity project and dataset, SITE_URL, ALLOW_INDEXING)
  lib/sanity/         config (project, dataset, API version), GROQ queries, image helpers, generated types
  lib/server/         the Sanity client (server only)
  lib/components/     Svelte components, each with its own styles
  lib/styles/         global.css: tokens, fonts, reset, layout classes, shared patterns
  routes/             /, /projects/[slug], /experience/[slug], /art, sitemap.xml, robots.txt
```

## Sanity

- **Singletons:** `siteSettings`, `homePage` and `artPage` have fixed IDs. Editors can only publish, discard or restore them, never delete, unpublish or duplicate.
- **Ordering:** order comes from reference arrays on the singletons (`homePage.featuredProjects` allows at most 2, `homePage.experience`, `artPage.artworks`). Don't add `order` number fields.
- **Shared interface text** (button and link labels) lives in `siteSettings.labels`. Page copy lives on that page's singleton.
- **Images** always need alt text. Project bodies use Portable Text: headings, quotes, lists, links, images with captions and pipeline diagrams.
- **After changing a schema or a query, run `npm run typegen`.** It regenerates `sveltekit-app/src/lib/sanity/sanity.types.ts`, which is committed. Never edit that file by hand.

## Environment

Never hard-code the Sanity project ID or dataset. The site imports them from `#lib/sanity/config.ts`, the Studio from `studio/env.ts`.

| Where          | File (copy from `.env.example`) | Variables                                                           |
| -------------- | ------------------------------- | ------------------------------------------------------------------- |
| Site           | `sveltekit-app/.env`            | `SANITY_PROJECT_ID`, `SANITY_DATASET`, `SITE_URL`, `ALLOW_INDEXING` |
| Studio and CLI | `studio/.env`                   | `SANITY_STUDIO_PROJECT_ID`, `SANITY_STUDIO_DATASET`                 |
| CI             | repository variables            | `SANITY_PROJECT_ID`, `SANITY_DATASET`                               |
| Vercel         | project settings                | the site's variables                                                |

The Sanity values are public (they end up in the browser and in the Studio build). Builds stop with an error when they are missing.

## SvelteKit

- Imports use `#lib/...` with the file extension (`#lib/sanity/queries.ts`), not `$lib`.
- Environment variables are declared in `src/env.ts` and imported from `$app/env/private`, or `$app/env/public` for the ones marked public.
- Fetch data only in `+page.server.ts` and `+layout.server.ts`, through `#lib/server/sanity.ts`. The Sanity client must never reach the browser.
- Queries live in `lib/sanity/queries.ts`, wrapped in `defineQuery`. `client.fetch` then returns typed results automatically.
- Reference lists filter out unpublished targets before dereferencing (`list[defined(@->_id)]->{…}`), because a reference to a draft resolves to `null`. Filtering after the projection does not work: GROQ applies it to each item.
- Render images with `SanityImage.svelte` and rich text with `@portabletext/svelte`.
- The pipeline diagram (`PipelineDiagram.svelte`) is HTML and CSS: 1 to 4 steps, each with up to two parallel boxes, sized in a unit that scales with its container, so it reads the same on a card, on the project cover and in a write-up.
- Internal links use `resolve()` from `$app/paths`. Links that leave the site get `rel="external" target="_blank"` (the CV download keeps `download` instead). Navigation paths come from Sanity, so the header has one commented lint exception.
- Keep focus visible, honour `prefers-reduced-motion`, and keep layouts working down to a 320px viewport.

## Styles

- Build layouts from the classes in `global.css` first, then add only what is unique in the component's `<style>`.
  - Layout: `.stack` (a column), `.cluster` (a wrapping row; add `.spread` to push the ends apart), `.split` (an intro column and a wider content column, stacked below 850px), `.section` (a page section under a heavy rule).
  - Text and patterns: `.label` (small uppercase mono), `.mono`, `.subheading`, `.intro`, `.muted`, `.small`, `.pill`, `.page-heading`, `.fit` (an image inside fills the box without cropping) and `.dotted` (dot-grid paper).
- In a component's styles, never target a shared class (`.cluster { … }`): every element with that class gets the rule. Give the element its own class (`class="actions cluster"`) and style that.
- Every colour, size, space, border, radius, shadow and duration comes from a token. Display sizes that shrink on small screens are redefined in the tokens' media queries, so components only name the token.
- Breakpoints: 1050px, 850px and 620px (phones).
- When a pattern shows up in a second place, move it into `global.css`.

## Commands

| Command           | What it does                                           |
| ----------------- | ------------------------------------------------------ |
| `npm run dev`     | Site on `localhost:5173`, Studio on `:3333`            |
| `npm run build`   | Builds the site and the Studio                         |
| `npm run check`   | Type-checks both workspaces                            |
| `npm run lint`    | Prettier check, then ESLint in both workspaces         |
| `npm run format`  | Formats everything with Prettier                       |
| `npm run typegen` | Regenerates Sanity types after schema or query changes |

Before you call a change done, `format`, `lint`, `check` and `build` must all pass. For visual changes, also look at the page at desktop and phone widths.

## Deployment and CI

- Vercel project root directory: `sveltekit-app`. Set `SANITY_PROJECT_ID` and `SANITY_DATASET`, and `SITE_URL` to the public URL. Set `ALLOW_INDEXING=true` in production only; everywhere else the site sends `noindex` and `robots.txt` disallows crawling.
- `.github/workflows/ci.yml` runs lint, check and build on pull requests and on pushes to `main`. It reads the Sanity values from the repository variables `SANITY_PROJECT_ID` and `SANITY_DATASET`. The repo is private, so this uses GitHub Actions minutes. Keep CI to those three steps, with the timeout and cancel-in-progress settings in place.
