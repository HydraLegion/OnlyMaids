# OnlyMaids

A web-based platform for domestic worker empowerment and service standardization.

OnlyMaids connects service-seekers with verified domestic workers and provides tools for transparent hiring, skills verification, scheduling, and fair payment. The project is built with React and Vite for a fast, modern frontend experience.

---

## Table of contents

- [Key features](#key-features)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Install](#install)
  - [Run locally](#run-locally)
  - [Build](#build)
- [Environment variables](#environment-variables)
- [Architecture & folders](#architecture--folders)
- [Data, privacy & safety](#data-privacy--safety)
- [Testing](#testing)
- [Accessibility & localization](#accessibility--localization)
- [Contributing](#contributing)
- [License](#license)
- [Contact](#contact)

---

## Key features

- Service discovery and worker profiles with skill tags and ratings
- Booking and scheduling system with conflict detection
- Secure messaging between workers and clients
- Payments and invoicing (integration-ready)
- Admin dashboard for verification, dispute resolution, and analytics
- Role-based access control (clients, workers, admins)

## Tech stack

- Frontend: React + Vite
- Languages: JavaScript (ESNext), HTML, CSS
- Linting & formatting: ESLint, Prettier
- Optional: TypeScript (recommended for production)

## Getting started

### Prerequisites

- Node.js 18+ (or the version you use in your environment)
- npm (or yarn/pnpm)

### Install

```bash
# install dependencies
npm install
```

### Run locally

```bash
# start development server with HMR
npm run dev
```

Open http://localhost:5173 (or the address printed by Vite) in your browser.

### Build

```bash
# produce a production build
npm run build

# preview the production build locally
npm run preview
```

## Environment variables

Create a `.env` file (or `.env.local`) at the project root with any variables used by the app. Example:

```
VITE_API_URL=https://api.example.com
VITE_SENTRY_DSN=
VITE_MAPS_KEY=
```

Note: Vite exposes variables prefixed with `VITE_` to the client; do not put secrets you don't want in the browser.

## Architecture & folders

A suggested folder structure:

- src/
  - assets/        # images, fonts
  - components/    # reusable UI components
  - pages/         # route pages
  - services/      # API clients, auth
  - hooks/         # reusable hooks
  - styles/        # CSS / globals
  - utils/         # helpers
  - App.jsx
  - main.jsx

Adjust structure to match your existing code.

## Data, privacy & safety

OnlyMaids is a platform dealing with sensitive personal and employment information. When deploying or developing this app, follow these guidelines:

- Privacy: Minimize data collection. Store only fields you need and document retention policies.
- Consent: Clearly disclose how worker and client data will be used and obtain consent where required.
- Access control: Implement robust authentication and role-based authorization.
- Secure storage & transport: Use HTTPS for all network traffic and encrypt sensitive data at rest when possible.
- Background checks & verification: Provide administrative tools and clear policies for worker verification; follow local laws and regulations.
- Abuse & safety: Add reporting flows, rate limits, and moderation tools. Design workflows to protect vulnerable users.
- Legal compliance: Ensure the product complies with applicable labor, data protection, and platform laws in target jurisdictions.

Add a privacy policy and terms of use that are appropriate for the regions you operate in.

## Testing

- Unit tests: add Jest or Vitest for component and utility tests.
- E2E tests: consider Playwright or Cypress for critical user flows (signup, booking, payment).

Example scripts in package.json:

```json
{
  "scripts": {
    "test": "vitest",
    "test:watch": "vitest --watch",
    "lint": "eslint . --ext .js,.jsx",
    "format": "prettier --write ."
  }
}
```

## Accessibility & localization

- Accessibility: follow WCAG guidelines, ensure keyboard navigation, labels, ARIA where necessary, and test with screen readers.
- Localization: design text resources to be translatable; avoid hard-coded strings.

## Contributing

We welcome contributions. Please follow this process:

1. Fork the repository.
2. Create a feature branch: `git checkout -b feat/your-feature`.
3. Commit changes with clear messages.
4. Run tests and linters locally.
5. Open a pull request describing the change.

Add CODE_OF_CONDUCT.md and CONTRIBUTING.md to describe community standards and review expectations.

## Deployment

- Static hosting (recommended): Netlify, Vercel, or GitHub Pages for the frontend.
- Backend: host API on a platform suitable for your stack (e.g., Heroku, DigitalOcean, AWS, GCP).
- Use CI to run tests, linting, and builds before deployment.

## Security considerations

- Keep dependencies up to date and run automated dependency checks.
- Rate-limit sensitive endpoints and add monitoring/alerts for suspicious activity.
- Avoid storing secrets in the frontend; use the backend to handle secret operations.

## License

Specify a license for your project, for example MIT. Add a LICENSE file to the repository.

## Contact

Maintained by HydraLegion — A WEB-BASED PLATFORM FOR DOMESTIC WORKER EMPOWERMENT AND SERVICE STANDARDIZATION.

For questions or contributions, open an issue or reach out via the repository contact details.
