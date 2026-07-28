import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import Briyani from './componenents.jsx'
import Count from './count.jsx'
import Forms from '../forms.jsx'
import Evvnts from './events.jsx'
import Api from './api.jsx'
import DB_connect from './DB_connect.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div>
      <App />
      <Briyani />
      <Count />
      <Forms />
      <Evvnts />
      <Api />
      <DB_connect />
    </div>
  </StrictMode>
)