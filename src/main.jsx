
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import {BrowserRouter } from 'react-router-dom'
import Navbar from './component/Navbar.jsx'

createRoot(document.getElementById('root')).render(
    <BrowserRouter>
      <Navbar />
      <App />
    </BrowserRouter>
)
