import React,{ StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { UniversalPreloader } from './Components/UniversalPreloader.jsx'
import LenisProvider from './Components/LenisProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UniversalPreloader>
      <LenisProvider>
    <App />
    </LenisProvider>
    </UniversalPreloader>
  </StrictMode>,
)
