import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig(({ command, isPreview }) => ({
  // Pages sirve el sitio de proyecto bajo el nombre del repositorio.
  base: command === 'build' || isPreview ? '/buildhub/' : '/',
  plugins: [react()],
  server: {
    fs: {
      // Al personalizar deny, Vite sustituye sus exclusiones predeterminadas.
      // Conservarlas al actualizar Vite y proteger además los archivos locales.
      deny: [
        '.env',
        '.env.*',
        '*.{crt,pem,key,p12,pfx,cer,der}',
        '.npmrc',
        '.yarnrc.yml',
        '**/.git/**',
        '*.local.md',
        '*.log',
      ],
    },
  },
}))
