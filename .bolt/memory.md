# Project memory

## Product intent & audience

- Website for Highland Park Pest Control: a local pest control business.
- Core structure: individual service pages (e.g. `/ant-control`), service-area/location landing pages (e.g. `/pasadena-ca`), and combined service+location pages (e.g. `/ant-control-pasadena-ca`).
- Primary conversion goal: call-only strategy (phone calls, not web forms).
- SEO emphasis: local SEO targeting service areas.

## Brand personality & voice

- Professional local-service tone; trustworthy and direct (inferred from call-only conversion focus).

## Visual design & UX direction

- Modern, responsive layout; avoid generic/cookie-cutter templates.
- Routing relies on dynamic slug-based pages for services, locations, and combined service+location paths.

## Decisions, constraints & rationale

- Stack: Vite + React (JSX, Tailwind, lucide-react icons); `@/` alias for imports (per `.bolt/prompt` — see authoritative instructions there, not restated here).
- Fixed bug: service and service-area pages were reading the wrong URL parameter, causing all dynamic pages to 404. Corrected slug parsing; build passes.
- Static hosting consideration: dynamic routes are client-side; 404s on deep links may also stem from server/preview routing — hard refresh may be needed after fixes (preview caching).

## Open questions & assumptions

- Assumed 404 issue is fully resolved; user has not yet confirmed after hard refresh.
- Full list of services and service areas not yet known — likely defined in a data file; verify coverage.
- Phone number/click-to-call implementation details not yet confirmed.