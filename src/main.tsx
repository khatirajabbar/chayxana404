import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
// These two come first, so the CSS of a page can change what they say.
import './variables.css'
import './index.css'
import { App } from './App'
import { LocaleProvider } from './locale'

// The ! tells TypeScript that index.html always has an element with id "root".
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <LocaleProvider>
        <App />
      </LocaleProvider>
    </BrowserRouter>
  </StrictMode>,
)
