import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import Teste from './teste.tsx'
import { BrowserRouter, Routes, Route } from "react-router";
import ErrorPage from "./ErrorPage.tsx"


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/teste" element={<Teste />} />
         <Route path="*" element={<ErrorPage />} /> 
      </Routes>
    </BrowserRouter>,
  </StrictMode>,
)
