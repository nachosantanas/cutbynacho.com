# Current handoff

## Client Portal domain (2026-12-05)

- `tracker.cutbynacho.com` serves Film Progress with active HTTPS. The privacy-page portal link uses the custom domain. A quemarropa replaces the portal in main navigation. Supabase default and exact allowed callback are `https://tracker.cutbynacho.com/client-portal`; the existing platform callback is retained for compatibility. No client assignments or project passwords changed.
- Domain and portal HTML checks passed; full Google account sign-in was not performed for this domain change.

## Verified baseline

- Editorial, bilingual portfolio with Social and Commercial galleries. Social uses equal-size media frames and aligned card rows without cropping clips. Both galleries have lime hover/focus frames and independent role dropdowns (Social excludes assisting; Commercial excludes shooting); both galleries use justified rows with natural media proportions and aligned outer edges. Show more/less reveals complete rows instead of clipping their height. Portrait, custom pointer and Portfolio / 2026 label are removed from the displayed page.
- Commercial uses three cards across from 768px, two on narrow tablets and one on phones; all cards retain the same dimensions after expansion, including the incomplete last row.
- Commercial cards use explicit row coordinates to avoid fractional flex wrapping in Safari. About/Tools content is visible without scroll reveal, and About/Contact use flat backgrounds to avoid the large radial shapes seen in iPad captures.
- Tablet portrait (701–1024px) stacks the introduction, About and tool catalogue; the Social grid uses two columns. Collapsed galleries show a lime continuation glow and the remaining project count.
- About uses the approved concise editor-first bio; both roles remain credited. Career repository stores the same Website bio variants.
- Public availability reads the separate Sites feed; the public management page and footer Admin login link are removed. The editor address is kept in the local resource map. ChatGPT sign-in remains the chosen working authentication. The proposed Supabase/password migration was dropped; do not resume it without a new request.
- Available = lime, Pencilled = amber, Booked = red, Unavailable = purple with shading. On phones only, Unavailable becomes Away (Fuera in Spanish). Desktop and accessible names retain the full status.
- Public window: next 56 days; editor: next 365 days. Future dates appear as the window advances. Backend data is live, not a checked-in fixture.

- Public CV links use the Nacho-Santana-CV-EN/ES.pdf filenames; original Ignacio filenames remain identical compatibility copies.

## Validation limits and next work

- Source checks, browser checks and exact-commit deployment checks are separate evidence. Record the actual outcome when working; this file is not a promise that all future changes pass.
- No outstanding feature request. For the next requested change, read AGENTS.md, inspect actual code/status and run the focused release procedure.
- The checks/guidance added in this task do not change the portfolio UI, credentials, calendar data or hosting.

- GitHub Actions source checks are configured for pushes and pull requests. Local cross-repository checks remain separate from CI; no credentials or private repositories are supplied to CI.
