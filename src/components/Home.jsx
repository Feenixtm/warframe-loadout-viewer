import { Link } from "react-router" 
import { useState } from "react";

const Home = ({ allViewableBuilds }) => {
  const [hoveredOverWarframeName, setHoveredOverWarframeName] = useState("");

  return (
    <div className='relative flex-1 flex flex-col gap-4 justify-center items-center bg-[var(--dark-bg)] p-4 overflow-hidden'>
      <h1 className="text-[3rem] tracking-[0.5rem] font-[300]">CHOOSE A BUILD</h1>
      <div className="flex gap-4 z-10">
        {allViewableBuilds.map((build, index) => {
          return (
            <Link 
              to={`/build/${build.name.toLowerCase().replaceAll(" ", "-")}`} 
              key={`${build.name}`} 
              className="relative warframe-img-hover overflow-hidden cursor-pointer bg-[var(--dark-bg)]"
              title={ build.name }
              onMouseEnter={(e) => {e.currentTarget.children[1].style.opacity = "1"; setHoveredOverWarframeName(build.name.split(" ")[0].toLocaleUpperCase())}}
              onMouseLeave={(e) => {e.currentTarget.children[1].style.opacity = "0"; setHoveredOverWarframeName("") }}
            >
              {/* <p>{ build.name }</p> */}
              <img className="warframe-img-transition w-[16rem] h-[16rem]" src={`/images/warframes/${build.image}`} alt="" />
              <div 
                className="absolute bottom-0 w-full flex justify-center pointer-events-none"
                style={{ backgroundImage: "linear-gradient(to bottom, transparent, rgba(23, 22, 32, 0.9) 10%)", opacity: 0}}
              >
                <span className="font-[300] tracking-[0.25rem] text-nowrap">{ build.name.toLocaleUpperCase() }</span>
              </div>
            </Link>
          )
        })}
      </div>

      <span className="hovered-over-warframe-text">{ hoveredOverWarframeName }</span>

      <div className='flex flex-col'>
        {/* <label className='text-[1.25rem] font-semibold'>Shit to do:</label> */}
        {/* <ul>
          <li>Allow mods to change stats on statline</li>
          <li>Mod should display the appropriate values based on it's current rank</li>
          <li>Calculate capacity based on aura mods</li>
          <li>Calculate drain based on mod's current rank and max rank</li>
          <li>Display drain on Preview + Hover card</li>
          <li>Show weapons</li>
          <li>Mobile and Tablet view</li>
          <li>Remove userSelect from mod preview + hover card</li>
          <li>Update hover card descriptions based on mod rank</li>
        </ul> */}

        {/* <label className='text-[1.25rem] font-semibold'>Due Wednesday</label>
        <ul>
          <li>Drag and Drop mods from sidebar</li>
          <li>Update stats</li>
          <li>Implement mod drain
          <li>Wallpaper or Grayscaled background image for the home menu. E.g. When selecting Chroma, you get a chroma themed grayscaled wallpaper behind it. Kind of like deadlock.
        </ul> */}
          
      </div>
        
    </div>
  )
}

export default Home