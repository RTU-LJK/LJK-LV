import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
   server: {
    proxy: {
      // visi pieprasījumi uz /facebook-api/* tiks proxijti uz graph.facebook.com
      
      '/facebook-api': {
        target: 'https://graph.facebook.com',
        changeOrigin: true,
        secure: true,
        rewrite: (path) => path.replace(/^\/facebook-api/, '')
      },
    }
  }
})

