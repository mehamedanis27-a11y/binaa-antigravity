import { useState, useCallback } from 'react'
import Wizard from './components/Wizard'

/*
 * App — Root shell for BINAA
 * 
 * Stitch-styled layout: fixed top app bar, centered content, footer.
 * All logic lives in <Wizard />.
 */
function App() {
  return (
    <div className="min-h-dvh bg-surface text-on-surface flex flex-col">
      {/* ── Main Content ── */}
      <Wizard />
    </div>
  )
}

export default App
