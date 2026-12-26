import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Schriften lokal gebündelt (nur lateinischer Zeichensatz, reicht für Deutsch)
import '@fontsource/instrument-serif/latin-400.css'
import '@fontsource/instrument-serif/latin-400-italic.css'
import '@fontsource/barlow-condensed/latin-500.css'
import '@fontsource/barlow-condensed/latin-600.css'

import './styles/tokens.css'
import './styles/base.css'
import './styles/layout.css'
import './styles/components.css'
import { App } from './app/App'
import { eigeneLaden } from './data/eigeneUebungen'
import { requestPersistentStorage } from './data/storage'

void requestPersistentStorage()

// Eigene Übungen zuerst laden, damit überall ihre Namen erscheinen
void eigeneLaden()
  .catch((e) => console.error(e))
  .finally(() =>
    createRoot(document.getElementById('root')!).render(
      <StrictMode>
        <App />
      </StrictMode>,
    ),
  )
