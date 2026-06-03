import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Login from './components/Login'
import Sign from './components/Sign'
import NavBar from './components/NavBar'
import { Route, Routes } from 'react-router-dom'
import StateBasics from './components/StateBasics'
import Counter from './components/Counter'
import Name from './components/Name'
import Api from './components/Api'
import Product from './components/Product'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <NavBar/>
<Routes>
<Route path='/login' element={<Login/>}></Route>
<Route path='/' element={<Sign/>}></Route>
<Route path='/state' element={<StateBasics/>}></Route>
<Route path='/counter' element={<Counter/>}></Route>
<Route path='/name' element={<Name/>}></Route>
<Route path='/api' element={<Api/>}></Route>
<Route path='/product' element={<Product/>}></Route>
</Routes>
   
   
    </>
  )
}

export default App
