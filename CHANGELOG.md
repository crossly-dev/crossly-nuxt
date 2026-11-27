# Changelog

All notable changes to `@crossly/nuxt` are documented here. This project follows
[Semantic Versioning](https://semver.org/).

## 0.1.0 - 2026-11-27

First release.

- Auto-registers `<CrosslyCatalog>`, `<CrosslyBuyButton>`, `<CrosslyPriceIndex>` and `<CrosslyPriceMark>` from
  `@crossly/vue` ^0.1.0, with a configurable `prefix`.
- `crossly.publishableKey` / `crossly.api` go to `runtimeConfig.public.crossly`, so
  `NUXT_PUBLIC_CROSSLY_PUBLISHABLE_KEY` / `NUXT_PUBLIC_CROSSLY_API` override them. A runtime plugin provides
  them to every component.
- Adds `crossly-*` to `vue.compilerOptions.isCustomElement` (opt out with `customElements: false`).
- SSR-safe: the server renders the components' `#fallback` slots. CI builds a fixture app and checks its SSR
  HTML.
