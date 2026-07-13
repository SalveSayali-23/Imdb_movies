import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import ReactDOM from "react-dom/client";
import { WatchlistContextProvider } from './context/watch-list.jsx'

createRoot(document.getElementById('root')).render(
   <BrowserRouter>
  
    <WatchlistContextProvider>
    <App />
    </WatchlistContextProvider>
  </BrowserRouter>
)
