import './App.css'
import { Provider } from 'react-redux'
import { store } from './store/store'
import { BrowserRouter, Routes, Route } from 'react-router'

import Dashboard from './Pages/Dashboard'
import LoginRegister from './Pages/LoginRegister'
import ProtectedRoutes from './components/ProtectedRoutes'
import PublicRoutes from './components/PublicRoute'

function App() {

  return (

    <BrowserRouter>
      <Provider store={store}>
        <Routes>
          <Route path='/credentials' element={<PublicRoutes><LoginRegister /></PublicRoutes>} />
          <Route path='/dashboard' element={<ProtectedRoutes><Dashboard/></ProtectedRoutes>} />
        </Routes>
      </Provider>
    </BrowserRouter>

  
  )
}

export default App
