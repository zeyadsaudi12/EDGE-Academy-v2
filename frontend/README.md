# React frontend

Page components live in `frontend/pages` and reusable UI in `frontend/components`.
The home catalogue, student dashboard, course and teacher directories, subject
directory, course details, teacher profiles, and support center use React state
for their primary interactions.

## Local development

```sh
npm install
npm run dev
```

The dev command rebuilds React pages before starting the server. After editing
JSX while the server is running, run `npm run build:react` and refresh the browser.

```sh
npm run build:react
npm run test:react
```

The browser test requires Chrome or a Playwright Chromium installation. Set
`CHROME_PATH` to the browser executable if needed.

## Build and deployment

The build writes generated HTML and browser bundles to `public/react`. Include
these files in deployments. The server serves generated pages at the existing
URLs. Original HTML files still supply document metadata and the ordering of
existing scripts.

Other feature interactions still use existing JavaScript. The shared catalogue
module also supplies standalone lecture actions. These dependencies remain
until the corresponding features are migrated and tested.
