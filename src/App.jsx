import { useEffect, useState } from 'react'
import { BrowserRouter as Router, Routes, Route, } from 'react-router'
import './App.css'

import mockData from "./assets/json/builds.json";

import Header from './components/Header.jsx'
import Footer from "./components/Footer.jsx"

import Loadout from './components/Loadout.jsx';
import Home from './components/Home.jsx';

function App() {
  const [allBuilds, setAllBuilds] = useState([]);

  useEffect(() => {
    setAllBuilds(mockData);
  }, [])

  return (
    <div className='flex flex-col min-h-screen'>
      <Router>

        <Header/>

        <Routes>
          <Route path="/" element={<Home/>}></Route>

          <Route 
            path='/loadout/chroma-prime' 
            element={
              <Loadout 
                warframeName={"Chroma Prime"} 
                build={ allBuilds.find(build => build.warframe === "Chroma Prime") }
              />
            }
          />

          <Route 
            path='/loadout/rhino' 
            element={
              <Loadout 
                warframeName={"Rhino"} 
                build={ allBuilds.find(build => build.warframe === "Rhino") }
              />
            }
          />

          <Route 
            path='/loadout/volt-prime' 
            element={
              <Loadout 
                warframeName={"Volt Prime"} 
                build={ allBuilds.find(build => build.warframe === "Volt Prime") }
              />
            }
          />
          
        </Routes>

        <Footer/>

      </Router>
    </div>
  )
}

export default App
