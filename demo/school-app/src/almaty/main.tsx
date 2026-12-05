import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './almaty.css'
import App from './App.tsx'
import { EN, LANG, restoreScroll } from './lang'

document.documentElement.lang = LANG
if (EN) document.title = 'Almaty Travel — private tours from Almaty with a driver-guide'
restoreScroll()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
