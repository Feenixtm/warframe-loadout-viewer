import { useEffect, useState } from 'react'
import { BrowserRouter as Router, Routes, Route, } from 'react-router'
import './App.css'

import allBuildsJSONData from "./assets/json/builds.json";
import allWarframeData from "./assets/json/warframes.json";

import Header from './components/Header.jsx'
import Footer from "./components/Footer.jsx"

import Build from "./components/Build.jsx"
import Home from './components/Home.jsx';

function App() {
  const [allBuilds, setAllBuilds] = useState([]);

  const allWarframeNames = allBuildsJSONData.map((build, index) => build.warframe);

  // This array is used in the Home page to show a link to all currently existing builds.
  let allViewableBuilds = [];

  for (let i = 0; i < allWarframeNames.length; i++) {
    const shortenedWarframeData = allWarframeData.map(warframe => ({ name: warframe.name, image: warframe.image  }))
    const allRelevantBuilds = shortenedWarframeData.filter(warframe => warframe.name === allWarframeNames[i]);
    allViewableBuilds = [...allViewableBuilds, ...allRelevantBuilds];
  }

  useEffect(() => {
    setAllBuilds(allBuildsJSONData);

    console.log(allWarframeNames);
  }, [])

  return (
    <div className='flex flex-col min-h-screen'>
      <Router>

        <Header/>

        <Routes>
          <Route path="/" element={
              <Home allViewableBuilds={allViewableBuilds}/>
            }>  
          </Route>

          {/* ----- NEW ROUTES BELOW ----- */}

          <Route path="/build/chroma-prime" element={
            <Build 
              build={allBuildsJSONData.find(build => build.warframe === "Chroma Prime")}
            />
          }></Route>
          
          <Route path="/build/rhino" element={
            <Build 
              build={allBuildsJSONData.find(build => build.warframe === "Rhino")}
            />
          }></Route>

          <Route path="/build/volt-prime" element={
            <Build 
              build={allBuildsJSONData.find(build => build.warframe === "Volt Prime")}
            />
          }></Route>
          
        </Routes>

        <Footer/>

      </Router>
    </div>
  )
}

export default App
