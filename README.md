# Aryan Choubey — Developer Portfolio

A responsive, single-page portfolio for presenting Aryan Choubey's development skills, experience, selected projects, services, and contact information.

The site is a static React application built with Vite. It does not include a custom server or database. The contact form uses EmailJS from the browser when its environment variables are configured.

## How it works

1. `src/main.jsx` mounts the React app and loads the global stylesheet.
2. `src/App.jsx` composes the page from reusable section components. The app manages the preloader, theme preference, mobile navigation, and active-section tracking.
3. `src/data.js` supplies the skills, experience, services, projects, and navigation items used to render repeated cards and links.
4. Project cards use images from `public/projects/` when available and CSS illustrations otherwise.
5. When the contact form is submitted, the EmailJS browser SDK sends the form directly to the configured EmailJS service. No application server handles or stores submissions.
6. `npm run build` creates the deployable static site in `dist/`; Netlify serves those files and applies the fallback rule in `netlify.toml`.

## Features

- Responsive layout for desktop, tablet, and mobile.
- Single-page navigation with a scroll-aware active section indicator and mobile menu.
- Light and dark themes; the selected theme is saved in `localStorage`.
- 2.5-second animated preloader and Framer Motion section and card animations.
- Reduced-motion support for visitors who prefer less animation.
- Filterable skills grouped by frontend, backend, database, tools, and other skills.
- Experience timeline, services, project cards, and contact details.
- Project screenshots for selected work and illustrative previews for projects without screenshots.
- Contact form with loading, success, and error states through EmailJS.
- Search metadata, Open Graph and Twitter cards, Person structured data, and `robots.txt`.
- Netlify build and SPA fallback configuration.

## Technology

- React 19 and JavaScript
- Vite 6
- Tailwind CSS and custom CSS
- Framer Motion
- Lucide React
- EmailJS Browser SDK
- Netlify for static hosting

## Portfolio content

### Sections

The page contains Home, About, Skills, Experience, Services, Projects, and Contact sections, followed by a footer. The header links scroll to these sections; React Router is not used.

### Skills

Skills and their categories are maintained in `src/data.js`. Visitors can filter the list by category. The primary stack is shown separately when the “All” filter is selected.

### Projects

Project details, tags, screenshots, repository links, and live links are defined in `src/data.js`. Current entries include:

- **Aurevia Realty** — Real estate frontend with property enquiries collected in Google Sheets.
- **HRM Pro** — MERN-stack human resource management application.
- **AdAlchemy Marketing** — Company website for AdAlchemy Marketing Pvt. Ltd.
- **The Aham Space** — React and Tailwind CSS website with enquiries routed to WhatsApp.
- **Visual Workflow Builder** — Drag-and-drop workflow editor with a FastAPI analysis endpoint.
- **CRM Pro** — CRM with a React dashboard and MongoDB-backed API.
- **AI-COLLAB** — Collaboration workspace with AI-assisted features and real-time communication.

### Contact form

The contact form submits directly to EmailJS in the browser. There is no custom API server in this repository. If EmailJS is not configured, the form displays a message directing visitors to use the listed email address instead.

## Project structure

```text
.
├── index.html              # Page title, SEO metadata, social cards, and Person JSON-LD
├── netlify.toml            # Netlify build, publish, and SPA fallback settings
├── public/
│   ├── brand/              # Brand images and icons
│   ├── projects/           # Project screenshots
│   └── robots.txt          # Search crawler rules
└── src/
    ├── App.jsx             # Page sections, navigation, theme, and contact form
    ├── data.js             # Skills, experience, services, projects, and navigation labels
    ├── main.jsx            # React application entry point
    └── styles.css          # Theme styles, layout, responsive rules, and animations
```

## Run locally

### Requirements

- Node.js 18 or newer
- npm

### Install and start the development server

```bash
npm ci
npm run dev
```

Vite prints a local URL in the terminal, usually `http://localhost:5173`.

### Create and preview a production build

```bash
npm run build
npm run preview
```

The production files are written to `dist/`. `npm run preview` serves that built output locally.

## Configure EmailJS

1. Create an EmailJS service and email template.
2. Ensure the template uses the form field names `from_name`, `reply_to`, and `message`.
3. Copy `.env.example` to `.env`:

   ```powershell
   Copy-Item .env.example .env
   ```

   On macOS or Linux, use `cp .env.example .env`.
4. Add the values from your EmailJS account to `.env`:

   ```dotenv
   VITE_EMAILJS_SERVICE_ID=your_service_id
   VITE_EMAILJS_TEMPLATE_ID=your_template_id
   VITE_EMAILJS_PUBLIC_KEY=your_public_key
   ```

5. Restart the Vite development server after changing environment variables.

`.env` is ignored by Git. Vite variables prefixed with `VITE_` are included in browser code at build time, so only use EmailJS's public key here. Never put private keys, passwords, or other server secrets in a `VITE_` variable.

## Deploy to Netlify

The root `netlify.toml` configures:

- Build command: `npm run build`
- Publish directory: `dist`
- SPA fallback rewrite to `/index.html`

### Deploy from a Git repository

1. Push this project to a Git provider and import the repository in Netlify.
2. Netlify reads the build and publish settings from `netlify.toml`.
3. In the Netlify site settings, add `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY` as environment variables if the contact form should send email.
4. Trigger a deploy so Vite can include the environment variables in the production build.

### Manual deploy

1. Configure EmailJS variables in a local `.env` file if the contact form should work.
2. Run `npm ci` and `npm run build`.
3. Upload the generated `dist/` directory using Netlify's manual deploy flow.

The website can be deployed without EmailJS configuration, but the contact form will show its not-configured message instead of sending.

## Updating the site

- **Portfolio content:** edit the arrays in `src/data.js`.
- **Section markup and behavior:** edit `src/App.jsx`.
- **Colors, layout, responsive breakpoints, and animations:** edit `src/styles.css`.
- **Page title, description, social metadata, and structured data:** edit `index.html`.
- **Brand and project imagery:** replace files under `public/` and keep their paths in sync with `src/data.js`.

After content or code changes, run `npm run build` to verify the production bundle.
