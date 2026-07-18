import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import './languages/i18n.js';
import { ThemeProvider } from './context/themeContext.jsx';
import { Provider } from "react-redux";
import store from "./redux/store.js"
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </Provider>
  </StrictMode>,
)
