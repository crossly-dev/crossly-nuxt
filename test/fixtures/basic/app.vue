<script setup lang="ts">
import { useCrosslyConfig } from '@crossly/vue';

const injected = useCrosslyConfig();
</script>

<template>
  <div>
    <p id="runtime-pk" :data-pk="$config.public.crossly.publishableKey">runtime</p>
    <p id="injected-pk" :data-pk="injected.pk">injected</p>
    <CrosslyCatalog :limit="3">
      <template #fallback><p id="catalog-fallback">loading-catalog</p></template>
    </CrosslyCatalog>
    <CrosslyBuyButton listing="lst_1" />
    <CrosslyPriceIndex slug="crossly-50" />
    <CrosslyPriceMark book-key="var_1:nm:psa10">
      <template #fallback><p id="mark-fallback">loading-mark</p></template>
    </CrosslyPriceMark>
  </div>
</template>
