import antfu from '@antfu/eslint-config'

export default antfu(
  {
    vue: true,
    typescript: true,
    // Regles pnpm d'antfu desactivees : elles imposent des reglages dans pnpm-workspace.yaml
    // (choix de l'utilisateur, comme dans ses autres depots).
    pnpm: false,
    ignores: ['_ancien/**', '.vitepress/cache/**', '.vitepress/dist/**', 'docs/**'],
  },
  {
    rules: {
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      // Style de la v10 ecarte : il coupe chaque ternaire et deplie chaque tableau d'un seul objet.
      'antfu/reasonable-newline': 'off',
    },
  },
)
