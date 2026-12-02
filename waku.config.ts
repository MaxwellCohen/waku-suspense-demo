import { defineConfig } from 'waku/config';
import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import babel from '@rolldown/plugin-babel';

// Run the React Compiler ONLY on files under src/examples/compiled/.
const compilerPreset = reactCompilerPreset();
const compilerOnlyHere = {
  ...compilerPreset,
  rolldown: {
    ...compilerPreset.rolldown,
    filter: { ...compilerPreset.rolldown.filter, id: /\/src\/examples\/compiled\// },
    // the default only compiles for the client environment; also compile for SSR
    applyToEnvironmentHook: () => true,
  },
};

export default defineConfig({
  vite: {
    plugins: [react(), babel({ presets: [compilerOnlyHere] })],
  },
});
