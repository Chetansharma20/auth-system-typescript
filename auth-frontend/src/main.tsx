import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.js'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './context/AuthProvider.js'
createRoot(document.getElementById('root')).render(

   <AuthProvider>
    <BrowserRouter>
    <App />
     </BrowserRouter>
       </AuthProvider>

  
)
