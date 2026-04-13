import { BrowserRouter , Routes , Route } from 'react-router-dom'
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import FirstPage from './pages/firstPage/firstPage'
import SecondPage from './pages/secondPage/secondPage'
import ThirdPage from './pages/thirdPage/thirdPage'
import FourthPage from './pages/fourthPage/fourthPage'
import Layout from "./components/layout/layout"

function App() {

  return (
    <>
        <BrowserRouter>
              <Routes>
                  <Route element={<Layout/>}>
                      <Route path='home' element={<FirstPage/>}/>
                      <Route path='macchiato' element={<SecondPage/>}/>
                      <Route path='latte' element={<ThirdPage/>}/>
                      <Route path='decaf' element={<FourthPage/>}/> 
                  </Route>
              </Routes>
        </BrowserRouter>
    </>
  )
}

export default App
