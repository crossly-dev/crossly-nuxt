import { fileURLToPath } from 'node:url';
import { loadNuxt } from '@nuxt/kit';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

type Nuxt = Awaited<ReturnType<typeof loadNuxt>>;

describe('module setup', () => {
  let nuxt: Nuxt;

  beforeAll(async () => {
    nuxt = await loadNuxt({
      cwd: fileURLToPath(new URL('./fixtures/basic', import.meta.url)),
      dev: false,
      ready: true,
    });
  });

  afterAll(async () => {
    await nuxt?.close();
  });

  it('writes the key into public runtime config', () => {
    expect((nuxt.options.runtimeConfig.public as Record<string, unknown>).crossly).toEqual({
      publishableKey: 'crossly_pk_test_fixture',
      api: '',
    });
  });

  it('marks crossly-* tags as custom elements for the template compiler', () => {
    const isCustomElement = nuxt.options.vue.compilerOptions.isCustomElement!;
    expect(isCustomElement('crossly-catalog')).toBe(true);
    expect(isCustomElement('crossly-mark')).toBe(true);
    expect(isCustomElement('div')).toBe(false);
  });

  it('registers the runtime plugin', () => {
    const plugins = nuxt.options.plugins.map((p) => (typeof p === 'string' ? p : p.src));
    expect(plugins.some((src) => /runtime[\\/]plugin/.test(src))).toBe(true);
  });
});
