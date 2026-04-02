import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Toaster } from 'sonner'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Toaster
      richColors
      toastOptions={{
        classNames: {
          error:
            "!text-orange-500 !bg-white !border !border-orange-500",
          icon: "!text-orange [&_svg]:!text-orange",
        },
      }}
    />
  </StrictMode>,
)
