/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_TEAMS_WEBHOOK_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
