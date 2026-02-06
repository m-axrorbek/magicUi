import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { SmoothCursor } from "@/components/ui/smooth-cursor" 
import { Meteors } from "@/components/ui/meteors"



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <SmoothCursor />
    <Meteors />

  </StrictMode>,
)
