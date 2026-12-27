import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import leetcode from './api/leetcode.js'

const leetcodeApi = {
  name: 'leetcode-api',
  configureServer(server) {
    server.middlewares.use('/api/leetcode', leetcode)
  },
}

export default defineConfig({
  plugins: [react(), tailwindcss(), leetcodeApi],
})