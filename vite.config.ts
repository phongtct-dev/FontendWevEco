import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path';


// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // Ép kiểu path.resolve để tránh lỗi 'any' nếu cấu hình nghiêm ngặt
      '@': path.resolve(__dirname, './src'),
    },
  },
})
