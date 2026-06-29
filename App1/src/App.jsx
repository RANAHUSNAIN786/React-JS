import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Home from './Home'
import {About} from './About'

function App() {
var  name = "Rana Husnain";
var  age = "20";
  return (
    <>
    <Home  name={name}  age={age} />
    <About />
    </>
  )
}

export default App
