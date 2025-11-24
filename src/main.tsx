import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { TodoProvider } from "./components/TodoContext"; 

createRoot(document.getElementById('root')as HTMLElement).render(
  <StrictMode>
     <TodoProvider>
      <App />
    </TodoProvider>
  </StrictMode>,
)
