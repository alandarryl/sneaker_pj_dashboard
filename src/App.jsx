import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import SideBar from './components/sidebar/SideBar';
import NavBar from './components/navbar/NavBar';
import MainContent from './components/mainContent/MainContent';
import Footer from './components/footer/Footer';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='elements' >
        <NavBar/>
        <SideBar/>
        <MainContent/>
        <Footer/>
      </div>
    </>
  )
}

export default App
