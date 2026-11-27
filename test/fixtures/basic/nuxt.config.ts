import CrosslyModule from '../../../src/module';

export default defineNuxtConfig({
  modules: [CrosslyModule],
  crossly: {
    publishableKey: 'crossly_pk_test_fixture',
  },
});
