import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import LandingPage from './app/LandingPage'
import Login from './app/Login'
import Cadastro from './app/Cadastro'
import MyDecks from './app/MyDecks/MyDecks'
import Cards from './app/Cards/Cards'
import BuildYourDeck from './app/BuildYourDeck/BuildYourDeck'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cadastro" element={<Cadastro />} />
        <Route path="/meus-decks" element={<MyDecks />} />
        <Route path="/cartas" element={<Cards/>} />

        <Route path="/monte-seu-deck" element={<BuildYourDeck />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)