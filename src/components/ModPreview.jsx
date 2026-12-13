import React from 'react'

const ModPreview = ({ mod, slotPolarity, rarityColor, setShowCard, setSelectedMod }) => {
  // const rarityColor = mod.rarity === "Legendary" ? "Legendary" 
  //   : mod.rarity === "Rare" ? "Gold"
  //   : mod.rarity === "Uncommon" ? "Silver"
  //   : "Bronze"

  return (
    <div 
      id="parent" 
      className="relative w-[13.5rem] h-[5.5rem] z-20 cursor-pointer"
      onMouseEnter={() => setShowCard(true)}
      onClick={() => {setSelectedMod({ name: mod.name, description: mod.description, explanation: mod.explanation })}}
    >
      <img 
        className='absolute scale-117 top-[-0.25rem] z-10 pointer-events-none' 
        src={`/images/${mod?.rarity.toLocaleLowerCase()}/${rarityColor}FrameTop.webp`}
      ></img>
      
      <div className='absolute overflow-hidden h-[5.5rem]'>
        <span 
          className='absolute text-[1.25rem] font-500 bottom-[35%] left-[50%] translate-x-[-50%] text-nowrap z-10 pointer-events-none'
          // style={{ color: rarityColor === }}
        >{mod?.name}</span>
        <img 
          className='relative top-[-15%] pointer-events-none' 
          style={{ filter: "grayscale(100%) brightness(0.75)"}}
          src={`/images/${mod?.image}`}
        ></img>
      </div>
      
      <img 
        className='absolute scale-123 bottom-[-0.75rem] left-[0.125rem] pointer-events-none ' 
        src={`/images/${mod?.rarity.toLocaleLowerCase()}/${rarityColor}FrameBottom.webp`}
      ></img>
    </div>
  )
}

export default ModPreview