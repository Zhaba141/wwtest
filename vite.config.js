import { defineConfig } from 'vite'
export default defineConfig({
  base: '/wwtest/',
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'firestore', test: /node_modules\/@firebase\/firestore/ },
          ],
        },
      },
    },
  },
})
