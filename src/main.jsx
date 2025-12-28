import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import React from 'react'
import App from './App.jsx'
import AuthWrapper from './Components/AuthContext.jsx'

createRoot(document.getElementById('root')).render(
       <AuthWrapper>
              <BrowserRouter>
                     <App />
              </BrowserRouter>
       </AuthWrapper>

)
