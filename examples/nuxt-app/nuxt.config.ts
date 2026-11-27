export default defineNuxtConfig({
  modules: ['@crossly/nuxt'],
  crossly: {
    // Or leave this out and set NUXT_PUBLIC_CROSSLY_PUBLISHABLE_KEY per environment.
    publishableKey: 'crossly_pk_live_replace_me',
  },
});
