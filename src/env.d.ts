/// <reference types="vite/client" />

declare const __APP_VERSION__: string

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<Record<string, unknown>, Record<string, unknown>, unknown>
  export default component
}

interface Window {
  /** Vorbelegung durch SVWS-Tools (optionale Datei ../svws-tools-config.js) */
  SVWS_TOOLS_CONFIG?: { serverUrl?: string; schema?: string }
}
