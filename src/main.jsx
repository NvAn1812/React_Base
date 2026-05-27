import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import BaseContextHook from './ContextHook/BaseContextHook.jsx'
import './index.css'
import BaseEffectHook from './EffectHook/BaseEffectHook.jsx'
import OnlineStatus from './EffectHook/OnlineStatus.jsx'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <BaseContextHook /> */}
    {/* <BaseEffectHook /> */}

    <App />
  </StrictMode>,
)
