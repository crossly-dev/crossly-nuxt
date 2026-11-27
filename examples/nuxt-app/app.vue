<script setup lang="ts">
import type { CatalogLoadedDetail, EmbedListing } from '@crossly/vue';

const listings = ref<EmbedListing[]>([]);
const error = ref<string | null>(null);

function onLoaded(detail: CatalogLoadedDetail) {
  listings.value = detail.listings;
}
</script>

<template>
  <main>
    <h1>My shop</h1>

    <!-- Auto-registered by @crossly/nuxt. The key comes from runtime config. -->
    <CrosslyCatalog :limit="12" class="shop" @loaded="onLoaded" @error="(d) => (error = d.message)">
      <template #fallback><p>Loading listings…</p></template>
    </CrosslyCatalog>
    <p v-if="error" role="alert">{{ error }}</p>

    <ul>
      <li v-for="l in listings.filter((x) => x.available).slice(0, 3)" :key="l.id">
        {{ l.title }} <CrosslyBuyButton :listing="l.id" label="Buy" />
      </li>
    </ul>

    <CrosslyPriceMark book-key="var_1:nm:psa10" range="3m" />

    <!-- A raw element works too: the module marks crossly-* as custom elements, and the tags are registered
         as soon as any Crossly component mounts (or call loadCrosslyElements() from @crossly/vue). -->
    <crossly-index :pk="$config.public.crossly.publishableKey" slug="crossly-50" range="6m" />
  </main>
</template>

<style>
.shop {
  --crossly-accent: #ff5a5f;
}
</style>
