import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react' // غيرنا السطر ده
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
})