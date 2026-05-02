import resolve from '@rollup/plugin-node-resolve';
import typescript from '@rollup/plugin-typescript';

const external = ['lit', 'lit/decorators.js', 'lit/directives/class-map.js', '@reduxjs/toolkit'];

/** @type {import('rollup').RollupOptions[]} */
export default [
    // ESM build (npm)
    {
        input: 'src/index.ts',
        external,
        output: {
            dir: 'dist/esm',
            format: 'esm',
            sourcemap: true,
            preserveModules: true,
        },
        plugins: [
            resolve(),
            typescript({ tsconfig: './tsconfig.json', declaration: true, declarationDir: 'dist/esm' }),
        ],
    },
    // UMD build (CDN) — bundles everything including lit and RTK
    {
        input: 'src/index.ts',
        output: {
            file: 'dist/umd/codesense-oauth-ui.js',
            format: 'umd',
            name: 'CodesenseOAuthUI',
            sourcemap: true,
        },
        plugins: [
            resolve(),
            typescript({ tsconfig: './tsconfig.json', declaration: false, declarationMap: false }),
        ],
    },
];
