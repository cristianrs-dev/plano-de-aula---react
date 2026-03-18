import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MoodBoard } from './components/moodBoard/MoodBoard'
{/*import { Card } from './components/cardPerfil/Card.jsx'*/}
import './components/moodBoard/styleMood.css'
{/*<Card name="Cristian" title="professor" bio="professor/analista de sistemas"/>*/}

createRoot(document.getElementById('root')).render(
  <StrictMode>
   
   <MoodBoard/>
  </StrictMode>,
)
