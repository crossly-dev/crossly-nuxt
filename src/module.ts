import { addComponent, addPlugin, createResolver, defineNuxtModule } from '@nuxt/kit';

export interface ModuleOptions {
  /**
   * Your publishable key (`crossly_pk_live_…`). Public by design. Override it at runtime with
   * `NUXT_PUBLIC_CROSSLY_PUBLISHABLE_KEY`.
   */
  publishableKey?: string;
  /** Override the API base (the embed's `api` attribute). Runtime env: `NUXT_PUBLIC_CROSSLY_API`. For testing. */
  api?: string;
  /** Component name prefix. Default `Crossly`, giving `<CrosslyCatalog>`, `<CrosslyBuyButton>`, `<CrosslyPriceIndex>`, `<CrosslyPriceMark>`. */
  prefix?: string;
  /**
   * Tell the Vue template compiler that `crossly-*` tags are custom elements, so you can also write the raw
   * elements (`<crossly-catalog pk="…">`) in your templates without "Failed to resolve component". Default `true`.
   */
  customElements?: boolean;
}

export interface CrosslyPublicRuntimeConfig {
  publishableKey: string;
  api: string;
}

/** The components @crossly/vue exports, by their unprefixed name. */
export const CROSSLY_COMPONENTS = ['Catalog', 'BuyButton', 'PriceIndex', 'PriceMark'] as const;

export default defineNuxtModule<ModuleOptions>({
  meta: {
    name: '@crossly/nuxt',
    configKey: 'crossly',
    compatibility: { nuxt: '>=3.13.0' },
  },
  defaults: {
    publishableKey: '',
    api: '',
    prefix: 'Crossly',
    customElements: true,
  },
  setup(options, nuxt) {
    const resolver = createResolver(import.meta.url);

    // Runtime config, so the key can be set per environment without a rebuild. A value already present in
    // runtimeConfig.public.crossly (e.g. set directly in nuxt.config) wins over the module options.
    const publicConfig = nuxt.options.runtimeConfig.public as Record<string, unknown>;
    const existing = (publicConfig.crossly ?? {}) as Partial<CrosslyPublicRuntimeConfig>;
    publicConfig.crossly = {
      publishableKey: existing.publishableKey || options.publishableKey || '',
      api: existing.api || options.api || '',
    } satisfies CrosslyPublicRuntimeConfig;

    // Provides the key to every component via @crossly/vue's injection key.
    addPlugin(resolver.resolve('./runtime/plugin'));

    const prefix = options.prefix ?? 'Crossly';
    for (const name of CROSSLY_COMPONENTS) {
      addComponent({
        name: `${prefix}${name}`,
        export: `Crossly${name}`,
        filePath: '@crossly/vue',
      });
    }

    if (options.customElements !== false) {
      const vue = nuxt.options.vue;
      vue.compilerOptions ??= {};
      const previous = vue.compilerOptions.isCustomElement;
      vue.compilerOptions.isCustomElement = (tag: string) =>
        tag.startsWith('crossly-') || (previous ? previous(tag) : false);
    }
  },
});
