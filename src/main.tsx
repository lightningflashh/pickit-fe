import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '~/index.css'
import App from '~/App'
import { BrowserRouter } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import { Provider } from 'react-redux'
import { store } from '~/redux/store'
// Redux Persist
import { persistStore } from 'redux-persist'
import { PersistGate } from 'redux-persist/integration/react'

const persistor = persistStore(store)

// Inject the store into the axios instance for authorization
import { injectStore } from '~/utils/authorizedAxios'
injectStore(store)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <PersistGate persistor={persistor}>
        <BrowserRouter basename='/'>
          <App />
          <ToastContainer position='bottom-left' theme='colored'/>
        </BrowserRouter>
      </PersistGate>
    </Provider>
  </StrictMode>,
)
