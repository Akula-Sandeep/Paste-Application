import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import App from './App.jsx'
 import { ToastContainer} from 'react-toastify';
import { store } from './store.js'
import { Provider } from 'react-redux'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <div className="min-h-screen w-screen overflow-hidden">
        <App />
        <ToastContainer position="top-right" />
      </div>
    </Provider>
  </StrictMode>,
)
