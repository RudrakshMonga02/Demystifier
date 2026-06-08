
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Use (process as any) to bypass TS check for cwd() when node types are missing
  const env = loadEnv(mode, (process as any).cwd(), '');
  return {
    plugins: [react()],
    resolve: {
      alias: {
        "@": path.resolve((process as any).cwd(), "./"),
      },
    },
    define: {
      // Prevent crash if API_KEY is missing by falling back to empty string
      'process.env.API_KEY': JSON.stringify(env.API_KEY || '')
    }
  }
})