/** Apply color scheme on SSR + client so HTML ships the selected theme. */
export default defineNuxtPlugin({
  name: 'color-scheme',
  dependsOn: ['auth'],
  setup() {
    useColorScheme()
  },
})
