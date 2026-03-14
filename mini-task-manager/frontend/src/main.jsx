// Import React components and utilities
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

/**
 * Entry point for the React application
 * Creates a root and renders the App component wrapped in StrictMode
 * StrictMode helps identify potential problems in the application
 */
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
