# mikhuov

My personal portfolio: a home page with selected projects, my work experience and a CV card, a page for each project and each job, and a gallery of personal artwork.

All text and images on the site come from a headless CMS, so content changes don't need a code change or a redeploy. The site fetches the published content on the server and renders each page from it.

## Stack

| Part                 | Tools                                                                                                                   |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Site                 | [SvelteKit](https://svelte.dev/docs/kit) with Svelte 5 and TypeScript, built with Vite                                  |
| Content              | [Sanity](https://www.sanity.io): the Studio for editing, GROQ queries for fetching, and types generated from the schema |
| Rich text and images | Portable Text, rendered with `@portabletext/svelte`; images resized by Sanity's image CDN                               |
| Styles               | Plain CSS with cascade layers, design tokens and a small set of shared layout classes; no CSS framework                 |
| Hosting              | [Vercel](https://vercel.com), through SvelteKit's Vercel adapter                                                        |
| Checks               | ESLint, Prettier, `svelte-check` and a build, run by GitHub Actions on pull requests and on pushes to `main`            |

## Repository

The repo is an npm workspace with two packages:

- `sveltekit-app/`: the website.
- `studio/`: the Sanity Studio where the content is edited.
