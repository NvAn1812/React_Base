import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import BaseContextHook from './ContextHook/BaseContextHook.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BaseContextHook />
  </StrictMode>,
)
