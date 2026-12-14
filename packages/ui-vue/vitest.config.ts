/**
 * Test configuration of @boekhouder/ui-vue. Not wired into any CI job or into the repository's own vitest runs:
 * the package declares no devDependencies. To run it, a host workspace supplies vitest, @vitejs/plugin-vue,
 * @vue/test-utils, jsdom and vue (see README, "Tests").
 */
import { defineConfig } from 'vitest/config';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
    plugins: [vue()],
    test: {
        environment: 'jsdom',
        include: ['test/**/*.spec.ts'],
        setupFiles: ['test/setup.ts'],
        restoreMocks: true,
    },
});
