import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import './index.css'

import LandingPage from './app/LandingPage/LandingPage'
import Login from './app/Login/Login'
import Cadastro from './app/Cadastro/Cadastro'
import MyDecks from './app/MyDecks/MyDecks'
import Cards from './app/Cards/Cards'
import BuildYourDeck from './app/BuildYourDeck/BuildYourDeck'
import SuggestedDecks from './app/SuggestedDecks/SuggestedDecks'
import ViewDeck from './app/ViewDeck/ViewDeck'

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
        <Route path="/decks-sugeridos" element={<SuggestedDecks />} />
        <Route path="/deck/:id" element={<ViewDeck />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)