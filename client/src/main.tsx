import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { persistor, store } from './redux/store'
import { Provider } from 'react-redux'
import { PersistGate } from 'redux-persist/integration/react'
import { propertyApi } from './redux/property/propertyApi'
import { userApi } from './redux/user/userApi'

const rootEl = document.getElementById('root') as HTMLElement

createRoot(rootEl).render(
  <Provider store={store}>
    <PersistGate
      loading={null}
      persistor={persistor}
      onBeforeLift={() => {
        store.dispatch(propertyApi.util.resetApiState())
        store.dispatch(userApi.util.resetApiState())

      }}
    >
      <StrictMode>
        <App />
      </StrictMode>
    </PersistGate>
  </Provider>
)
