import { defineNuxtPlugin, useRuntimeConfig } from 'nuxt/app';
import { CROSSLY_CONFIG, type CrosslyConfig } from '@crossly/vue';

interface PublicCrossly {
  publishableKey?: string;
  api?: string;
}

export default defineNuxtPlugin({
  name: 'crossly',
  setup(nuxtApp) {
    const crossly = ((useRuntimeConfig().public as Record<string, unknown>).crossly ?? {}) as PublicCrossly;
    const config: CrosslyConfig = {
      pk: crossly.publishableKey || undefined,
      api: crossly.api || undefined,
    };
    nuxtApp.vueApp.provide(CROSSLY_CONFIG, config);
  },
});
