import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Navegacao from './routers/routes.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Navegacao/>
  </StrictMode>,
)
