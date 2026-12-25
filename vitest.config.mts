import { configDefaults, defineConfig } from 'vitest/config';

/* the example app has its own packages and runs its tests itself */
export default defineConfig({ test: { exclude: [...configDefaults.exclude, 'examples/**'] } });
