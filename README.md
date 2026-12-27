<p align="center">
  <a href="https://crossly.net"><img src="https://crossly.net/logo.png" alt="Crossly" height="64"></a>
</p>
<h1 align="center">@crossly/nuxt</h1>
<p align="center">Nuxt module for the Crossly embeddable storefront: auto-registered catalog, buy button and Vault Markets components for your reselling inventory.</p>
<p align="center">
  <a href="https://crossly.net"><img src="https://raw.githubusercontent.com/crossly-dev/.github/main/badges/official-sdk.svg" alt="Official Crossly SDK" height="28"></a><br>
  <a href="https://www.npmjs.com/package/@crossly/nuxt"><img src="https://img.shields.io/npm/v/@crossly/nuxt" alt="npm"></a>
  <a href="https://www.npmjs.com/package/@crossly/nuxt"><img src="https://img.shields.io/npm/dm/@crossly/nuxt" alt="npm downloads"></a>
  <a href="https://github.com/crossly-dev/crossly-nuxt/actions/workflows/ci.yml"><img src="https://github.com/crossly-dev/crossly-nuxt/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://github.com/crossly-dev/crossly-nuxt#compatibility"><img src="https://img.shields.io/badge/nuxt-3.13%2B%20%7C%204-00dc82" alt="Nuxt 3 | 4"></a>
  <a href="https://github.com/crossly-dev/crossly-nuxt/blob/main/LICENSE"><img src="https://img.shields.io/github/license/crossly-dev/crossly-nuxt" alt="License"></a>
</p>
<p align="center">
  <a href="https://crossly.net/docs">Docs</a> ·
  <a href="https://crossly.net/docs/ref-embeds">Guide</a> ·
  <a href="https://crossly.net/register">Free account</a> ·
  <a href="https://github.com/crossly-dev">All Crossly repos</a>
</p>

## Quick start

### Install

```bash
npm install @crossly/nuxt
# pnpm add @crossly/nuxt · yarn add @crossly/nuxt · bun add @crossly/nuxt
```

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  modules: ['@crossly/nuxt'],
  crossly: {
    publishableKey: 'crossly_pk_live_…', // or NUXT_PUBLIC_CROSSLY_PUBLISHABLE_KEY at runtime
  },
});
```

Mint the key in **Crossly → Settings → API & developers → Embed keys**. It is public by design: it can read your own active listings
and start a checkout, and nothing else.

### Use it

```vue
<script setup lang="ts">
import type { CatalogLoadedDetail } from '@crossly/vue';

function onLoaded({ listings }: CatalogLoadedDetail) {
  console.log(`${listings.length} listings`);
}
</script>

<template>
  <CrosslyCatalog :limit="24" @loaded="onLoaded" @error="({ message }) => console.warn(message)">
    <template #fallback><p>Loading the shop…</p></template>
  </CrosslyCatalog>

  <CrosslyBuyButton listing="lst_123" label="Buy now" @checkout="({ checkoutUrl }) => console.info(checkoutUrl)" />

  <CrosslyPriceIndex slug="crossly-50" range="6m" />
  <CrosslyPriceMark book-key="var_1:nm:psa10" />
</template>
```

A runnable app is in [`examples/nuxt-app`](https://github.com/crossly-dev/crossly-nuxt/tree/main/examples/nuxt-app).

## Overview

A Nuxt module for the [Crossly](https://crossly.net) embeddable storefront. Install it and you get:

- **Auto-registered components** from [`@crossly/vue`](https://github.com/crossly-dev/crossly-vue):
  `<CrosslyCatalog>`, `<CrosslyBuyButton>`, `<CrosslyPriceIndex>`, `<CrosslyPriceMark>`. No imports needed.
- **Your publishable key in runtime config** (`runtimeConfig.public.crossly`), provided to every component, and
  overridable per environment with `NUXT_PUBLIC_CROSSLY_PUBLISHABLE_KEY`.
- **`compilerOptions.isCustomElement`** set for `crossly-*`, so you can also write the raw elements in templates.
- **SSR that works.** The server renders each component's `#fallback` slot. The custom elements are registered in
  the browser.

## Options

| option (`crossly: { … }`) | default | runtime env | |
|---|---|---|---|
| `publishableKey` | `''` | `NUXT_PUBLIC_CROSSLY_PUBLISHABLE_KEY` | Default `pk` for every component. A component's own `pk` prop wins. |
| `api` | `''` (embed default `https://crossly.net/api`) | `NUXT_PUBLIC_CROSSLY_API` | API base override. For testing. |
| `prefix` | `'Crossly'` | | Component name prefix. `prefix: 'Shop'` gives `<ShopCatalog>`, `<ShopBuyButton>`, `<ShopPriceIndex>`, `<ShopPriceMark>`. |
| `customElements` | `true` | | Adds `tag.startsWith('crossly-')` to `vue.compilerOptions.isCustomElement` (any existing predicate is kept). |

The values end up in `useRuntimeConfig().public.crossly` as `{ publishableKey, api }`.

## Components

These are the `@crossly/vue` components. The full reference is in its
[README](https://github.com/crossly-dev/crossly-vue#components):

| component | element | props | emits |
|---|---|---|---|
| `<CrosslyCatalog>` | `<crossly-catalog>` | `limit` (1–48, default 12), `q` | `loaded({ listings })`, `error({ message })` |
| `<CrosslyBuyButton>` | `<crossly-buy-button>` | `listing` (required), `quantity` (1), `label` ("Buy now"), `target` (`_self`) | `checkout({ checkoutUrl })`, `error` |
| `<CrosslyPriceIndex>` | `<crossly-index>` | `slug` (required), `range` (`1y`) | `loaded({ index })`, `error` |
| `<CrosslyPriceMark>` | `<crossly-mark>` | `book-key` (required, becomes the `key` attribute), `range` (`1y`) | `loaded({ mark })`, `error` |

All of them also take `pk` and `api` and a `#fallback` slot, and forward `class` / `style` to the custom element.
Theming uses the elements' CSS variables and `::part`s, set on the element itself:

```css
crossly-catalog { --crossly-accent: #ff5a5f; --crossly-min-col: 260px; }
crossly-catalog::part(card) { box-shadow: 0 2px 8px rgb(0 0 0 / 0.08); }
```

## Raw elements

With `customElements: true`, the compiler leaves `crossly-*` tags alone, so you can write them directly. The
tags are registered once any Crossly component has mounted. Or call `loadCrosslyElements()` from
`@crossly/vue` in `onMounted`.

```vue
<crossly-index :pk="$config.public.crossly.publishableKey" slug="crossly-50" />
```

Prefer the components for `crossly-mark`: Vue reserves `key`, so `<crossly-mark key="…">` won't reach the
element. `<CrosslyPriceMark book-key="…">` sets it for you.

## SSR notes

`@crossly/embed` defines `HTMLElement` subclasses when it loads, so it never runs on the server. The components
render their `#fallback` slot during SSR and on the first client render (so hydration matches). On mount they
import the embed once and render the elements. CI builds a real Nuxt app with this module and checks the
server-rendered HTML.

## Known limitations

These come from `@crossly/embed` 0.1.0:

- `crossly:checkout` is dispatched as `cancelable`, but the element navigates anyway.
- A `q` search surfaces as `@error`: the API requires a proof-of-work header for fresh searches, and the element
  doesn't send one.
- If your key has an origin allowlist, your site's origin must be on it. That covers both the requests and the
  checkout `returnUrl`, which is the current page.

## Compatibility

| | |
|---|---|
| Nuxt | `>=3.13.0` (declared). CI runs Nuxt 4. |
| Vue | 3.3+ |

## Links

- [Create a free Crossly account](https://crossly.net/register)
- [Embeds API reference](https://crossly.net/docs/ref-embeds)
- [All Crossly developer tools](https://github.com/crossly-dev)
- Crossly docs: https://crossly.net/docs
- Vue components: https://github.com/crossly-dev/crossly-vue
- The elements: https://github.com/crossly-dev/crossly-embed
- Other frameworks: [React](https://github.com/crossly-dev/crossly-react) · [Next.js](https://github.com/crossly-dev/crossly-next) ·
  [Svelte](https://github.com/crossly-dev/crossly-svelte) · [Angular](https://github.com/crossly-dev/crossly-angular) ·
  [React Native](https://github.com/crossly-dev/crossly-react-native)
- Security: see the org [security policy](https://github.com/crossly-dev/.github/blob/main/SECURITY.md). Use
  private vulnerability reporting on this repo.

## License

[MIT](https://github.com/crossly-dev/crossly-nuxt/blob/main/LICENSE)

---

<p align="center">
  <a href="https://crossly.net"><img src="https://raw.githubusercontent.com/crossly-dev/.github/main/badges/crossly.svg" alt="Crossly"></a>
</p>
<p align="center">
  <b>Crossly</b>: list once, sell everywhere.<br>
  <a href="https://crossly.net">Website</a> · <a href="https://crossly.net/docs">API docs</a> · <a href="https://github.com/crossly-dev/crossly-sdk">SDK</a> · <a href="https://github.com/crossly-dev/crossly-cli">CLI</a> · <a href="https://github.com/crossly-dev/crossly-mcp">MCP</a> · <a href="https://github.com/crossly-dev">All repos</a>
</p>
