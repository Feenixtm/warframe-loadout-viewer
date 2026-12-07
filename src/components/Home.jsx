import React from 'react'

const Home = () => {
  return (
    <div className='flex-1 flex flex-col justify-center items-center bg-[var(--dark-bg)] p-4'>
        <h1 className='text-[3rem]'>HOME</h1>
        <p className='mb-6' style={{ color: "var(--dark-yellow-text)"}}>Still a WIP. Come back later! :D</p>

        <div className='flex flex-col'>
          <label className='text-[1.25rem] font-semibold'>Shit to do:</label>
          <ul>
            <li>Allow mods to change stats on statline</li>
            <li>Mod should display the appropriate values based on it's current rank</li>
          </ul>
        </div>
        
    </div>
  )
}

export default Home