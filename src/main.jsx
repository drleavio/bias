import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Toaster } from "./components/ui/sonner.jsx"
import { StoreProvider } from './store/useStore'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <StoreProvider>
      <Toaster position="top-right"/>
    <App />
    
    </StoreProvider>
  </StrictMode>,
)
