import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import SignIn from './pages/SignIn'
import SignUp from './pages/SignUp'
import About from './pages/About'
import Profile from './pages/Profile'
import Header from './components/Header'
import PrivateRoute from './components/PrivateRoute'
import Footer from './components/Footer'
import VerifyEmail from './pages/VerifyEmail'
import PropertiesNew from './pages/PropertiesNew'
import PropertiesList from './pages/PropertyList'
import PropertyDetail from './pages/PropertyDetail'
import ShowAllImages from './pages/ShowAllImages'
const App: React.FC = () => {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Header />

        <div className="flex-1">
          <Routes>
            <Route path='/' element={<Home />} />

            <Route path='/signin' element={<SignIn />} />

            <Route path='/signup' element={<SignUp />} />

            <Route path='/verify-email' element={<VerifyEmail />} />

            <Route path='/about' element={<About />} />

            <Route path='/properties' element={<PropertiesList />} />

            <Route path='/properties/:id' element={<PropertyDetail />} />
            <Route path='/properties/:id/photos' element={<ShowAllImages />} />

            <Route element={<PrivateRoute />} >
              <Route path='/properties/new' element={<PropertiesNew />} />
              <Route path='/properties/:id/edit' element={<PropertiesNew />} />
            </Route>

            <Route element={<PrivateRoute />}>
              <Route path='/profile' element={<Profile />} /> 
            </Route>

            <Route path='/profile' element={<Profile />} />
          </Routes>
        </div>

        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
