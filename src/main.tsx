import { QueryClientProvider } from '@tanstack/react-query'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import App from './App.tsx'
import { ToastProvider } from './components/ui/Toast.tsx'
import { clinicBrand } from './constants/clinicBrand.ts'
import { queryClient } from './lib/queryClient.ts'
import { store } from './store/store.ts'
import './index.css'

document.title = clinicBrand.documentTitle

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <ToastProvider>
          <App />
        </ToastProvider>
      </QueryClientProvider>
    </Provider>
  </StrictMode>,
)
