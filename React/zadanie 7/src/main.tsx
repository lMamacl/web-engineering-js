import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Student from './student';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Student/>
  </StrictMode>,
)
