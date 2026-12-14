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
import RotaPrivada from './components/RotaPrivada/RotaPrivada'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        {/* Rotas públicas: qualquer pessoa pode acessar */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cadastro" element={<Cadastro />} />

        {/* Rotas privadas: só com login (o RotaPrivada manda para o /login se não tiver token) */}
        <Route path="/meus-decks" element={<RotaPrivada><MyDecks /></RotaPrivada>} />
        <Route path="/cartas" element={<RotaPrivada><Cards /></RotaPrivada>} />
        <Route path="/monte-seu-deck" element={<RotaPrivada><BuildYourDeck /></RotaPrivada>} />
        <Route path="/decks-sugeridos" element={<RotaPrivada><SuggestedDecks /></RotaPrivada>} />
        <Route path="/deck/:id" element={<RotaPrivada><ViewDeck /></RotaPrivada>} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)