import React from 'react'
import { Link } from "react-router"

const Header = () => {
  return (
    <header className='flex justify-between px-4 py-2 gap-4 bg-[var(--gray-bg)]'>
        <Link to="/" className='hidden sm:block'>Warframe Loadout Viewer</Link>
        <Link to='/' className='sm:hidden'>WLV</Link>

        <div className='flex gap-4'>
            <Link to="/loadout/chroma-prime">Chroma Prime</Link>
            <Link to="/loadout/rhino">Rhino</Link>
            <Link to="/loadout/volt-prime">Volt Prime</Link>
        </div>
    </header>
  )
}

export default Header