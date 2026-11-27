# @crossly/nuxt example

```bash
cd examples/nuxt-app
npm install
NUXT_PUBLIC_CROSSLY_PUBLISHABLE_KEY=crossly_pk_live_your_key npx nuxt dev
```

`app.vue` uses the auto-registered `<CrosslyCatalog>`, `<CrosslyBuyButton>` and `<CrosslyPriceMark>`. It also
writes a raw `<crossly-index>` element, which works because the module marks `crossly-*` tags as custom elements.
