import { fileURLToPath } from 'node:url';
import { $fetch, setup } from '@nuxt/test-utils/e2e';
import { describe, expect, it } from 'vitest';

describe('@crossly/nuxt in a built Nuxt app', async () => {
  await setup({
    rootDir: fileURLToPath(new URL('./fixtures/basic', import.meta.url)),
    server: true,
    browser: false,
  });

  it('server-renders the auto-registered components (their fallbacks) without touching the DOM', async () => {
    const html = await $fetch<string>('/');
    expect(html).toContain('id="catalog-fallback"');
    expect(html).toContain('loading-catalog');
    expect(html).toContain('loading-mark');
    // The custom elements are registered client-side only.
    expect(html).not.toContain('<crossly-catalog');
  });

  it('exposes the key in public runtime config and provides it to @crossly/vue', async () => {
    const html = await $fetch<string>('/');
    expect(html).toMatch(/id="runtime-pk" data-pk="crossly_pk_test_fixture"/);
    expect(html).toMatch(/id="injected-pk" data-pk="crossly_pk_test_fixture"/);
  });
});
