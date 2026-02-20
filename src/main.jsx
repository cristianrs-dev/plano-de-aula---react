import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Card } from './components/cardPerfil/Card.jsx'
import './components/cardPerfil/styleCard.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Card name="Cristian" title="professor" bio="professor/analista de sistemas"/>
  </StrictMode>,
)
