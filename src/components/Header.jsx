import React from 'react'
import { Link } from "react-router"

const Header = () => {
  return (
    <header className='flex justify-between px-4 py-2 gap-4 bg-[var(--gray-bg)]'>
        <Link to="/" className='link-text hidden sm:block'>Warframe Loadout Viewer</Link>
        <Link to='/' className='link-text sm:hidden'>WLV</Link>

        <div className='flex gap-4'>
            <Link to="/build/chroma-prime" className='link-text'>Chroma Prime</Link>
            <Link to="/build/rhino" className='link-text'>Rhino</Link>
            <Link to="/build/volt-prime" className='link-text'>Volt Prime</Link>
        </div>
    </header>
  )
}

export default Header