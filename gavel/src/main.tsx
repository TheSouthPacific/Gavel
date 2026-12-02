import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { router } from '@/router'
import './styles/index.css'
import '@/assets/icons/icon-48x48.png'
import '@/assets/icons/icon-72x72.png'
import '@/assets/icons/icon-96x96.png'
import '@/assets/icons/icon-128x128.png'
import '@/assets/icons/icon-144x144.png'
import '@/assets/icons/icon-152x152.png'
import '@/assets/icons/icon-192x192.png'
import '@/assets/icons/icon-256x256.png'
import '@/assets/icons/icon-384x384.png'
import '@/assets/icons/icon-512x512.png'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)
