# Contributing to Stang's Website V2

Thanks for helping keep this marketing site crisp. This document explains the workflow.

## Code of Conduct

By participating, you agree to uphold the [Code of Conduct](./CODE_OF_CONDUCT.md).

## Branching

- `master` is the deployed branch. Don't commit directly.
- Create a feature branch: `git checkout -b feat/<short-topic>`
- Fix branches: `git checkout -b fix/<short-topic>`

## Commit messages

- Use [Conventional Commits](https://www.conventionalcommits.org/):
  - `feat: add hover-reveal to menu grid`
  - `fix: broken border on gallery borderless item`
  - `chore(deps): bump framer-motion`
  - `docs: clarify hours`

## Local checks before pushing

```bash
npm run lint       # ESLint (Next.js config)
npx tsc --noEmit   # strict type-check
npm run build      # produces a clean static export
```

CI runs the same three checks on every PR.

## Design rules

Don't introduce any of these — they are explicitly rejected by the design direction:

- Pill-shaped buttons (`rounded-full`)
- Glassmorphism (`backdrop-blur` for chrome)
- Blurred decorative gradients / "glow orbs"
- Soft drop-shadows on default surfaces
- Stock emoji icons in place of typography

If a PR adds one, change it. Keep the brutalist deli-ticket grid intact.

## Submitting a PR

1. Push your branch.
2. Open a PR against `master`.
3. Fill in the PR template (`.github/PULL_REQUEST_TEMPLATE.md`).
4. Wait for the CI check.
5. Tag the owner for review.
