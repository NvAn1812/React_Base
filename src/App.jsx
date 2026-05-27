import { useState } from 'react'
import './App.css'
import OnlineStatus from './EffectHook/OnlineStatus'

function App() {
  const [count, setCount] = useState(0)
  const [show, setShow] = useState(true)

  return (
    <>
      {show && <OnlineStatus />}
      <button onClick={() => setShow(!show)}>
        {show ? "Unmount" : "Mount"}
      </button>
    </>
  )
}

export default App
