# Roger Sampaio · Developer CV

The React CV is ready for local review. Use Node.js 24 and run `npm ci` followed by `npm run dev`. Run `npm run lint`, `npm run build` and `npm run preview` to check the static version. The build renders the React page into `dist/index.html`.

Update the content in `src/cv.ts`. After editing, print the production preview to A4 with browser headers and footers disabled and replace `public/Roger-Sampaio-CV.pdf`. Refresh `public/preview.jpg` with a 1200 × 630 screenshot if the introduction changes.

The CV uses the work history and education from Roger's LinkedIn profile. Confirm the contact details before publication.

## 1. Prepare the content

- Confirm the current role and a short introduction. The previous site used “Full Stack Developer”.
- Collect roles, employers, dates and one or two concrete outcomes per role. Use the latest CV to check the details.
- Verify [GitHub](https://github.com/rogersampaio), [LinkedIn](https://www.linkedin.com/in/rogersampaio/) and the preferred contact address. Review the old portrait and any other assets worth saving before retiring the Angular repository.

## 2. Design the page

The design uses a light background, dark text and a vermilion accent drawn from the mountain illustration. Use a single column on mobile and align dates beside the experience entries on wider screens.

- **Introduction** — name, role, short summary and direct links to contact Roger and download the CV.
- **Experience** — most recent role first, with outcomes and relevant technologies.
- **Skills and education** — group skills by area and include verified qualifications.
- **Contact** — repeat the preferred contact link and professional profiles.

Use section links for navigation. Add a print layout that hides navigation, keeps entries together and shows link destinations. Export the approved CV to PDF from that layout and refresh it when the content changes.

## 3. Build the React site

Use React, TypeScript, Vite and npm. Keep the source and lockfile on `master` in this repository. Use Vite’s root base path `/` for the user site.

- Put typed CV content in `src/cv.ts` and render it through small React section components. Use responsive CSS and semantic HTML.
- Pre-render the page at build time so the CV is readable without JavaScript. Add a descriptive title, search description, canonical URL and social preview image.
- Keep approved images and the PDF in `public/`. Ignore `dist/` and `node_modules/` in Git.
- Run `npm run dev` locally. Before release, run `npm ci`, type checking, linting, `npm run build` and `npm run preview`.

## 4. Publish from this repository

GitHub Pages uses **GitHub Actions** as its publishing source. The previous Angular build is available at commit `87ca313`.

1. The workflow in `.github/workflows/pages.yml` builds on pull requests and pushes to `master`. Successful builds from `master` publish `dist/` to the `github-pages` environment. [GitHub Pages workflow](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) · [Vite deployment guide](https://vite.dev/guide/static-deploy.html)
2. Keep the safety script at `public/ngsw-worker.js` so returning browsers can retire the old Angular service worker. [Angular service worker guidance](https://angular.dev/ecosystem/service-workers/devops)
3. Check the preview on mobile and desktop, including keyboard navigation, focus visibility, contrast, zoom, links, PDF download and print output. Test a browser profile that visited the Angular site.
4. Merge the reviewed changes into `master` and verify the deployment at the public URL in a fresh browser and a returning browser.
5. Confirm the site builds from a fresh clone of this repository alone. After saving any wanted assets and verifying the live CV, retire `rogersampaio-source`.
