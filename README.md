# JSPixelcraft website

Static bilingual website for JSPixelcraft and its iOS apps, hosted with GitHub Pages.

## Structure

- `/index.html` – portfolio overview
- `/assets/` – shared design system and language handling
- `/flybuddy/` – product, support and privacy
- `/zeitpilot/` – product, support and privacy
- `/_disabled/scanbuddy/` – archived ScanBuddy pages; excluded from publication
- `/_disabled/seniorenbuddy/` – archived SeniorenBuddy pages; excluded from publication
- `/kassenanker/` – coming-soon page, support and privacy

Each app directory contains:

- `index.html`
- `support.html`
- `privacy.html`

The former top-level page URLs remain as lightweight redirects so existing links continue to work.

## Local preview

Serve the repository root with any static HTTP server, then open `index.html`. The site has no build step or external runtime dependency.

## Paused products

ScanBuddy is archived under `_disabled/scanbuddy/`, including its former redirect pages and homepage card. This directory is excluded from GitHub Pages; the former public URLs redirect to the homepage after deployment. See its README for restoration steps.

SeniorenBuddy is archived under `_disabled/seniorenbuddy/` in the same way. All six former page URLs redirect to the homepage; see its README for restoration steps.
