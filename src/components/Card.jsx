import React from 'react'

const Card = ({ mod, rarityColor }) => {
  
  return (
    <div
      id="first-child"
      className="absolute center-this expand-this w-[250px] h-[356px] opacity-100 z-40"
      style={{
        backgroundColor: "lightgreen",
        pointerEvents: "none",
        transform: "translate(-50%, -50%) scaleY(0)",
        // 
        backgroundImage: `url(/images/${mod?.image})`,
        backgroundRepeat: "no-repeat"
      }}
    >
      {/* ----- CARD TITLE AND DESCRIPTION ----- */}

      <div className='absolute w-full flex flex-col items-center gap-2 pb-[0.875rem] bottom-0 ' style={{ backgroundImage: `url(/images/${mod?.rarity.toLocaleLowerCase()}/${rarityColor}Background.webp)` }}>
        <div className='flex flex-col'>
          <span className="text-[1.25rem] text-center text-[white] text-nowrap">{mod?.name || "N/a"}</span>

          {/* <span className="text-[1.0625rem] text-center text-[white] leading-[1.5rem]">{mod?.description || "N/a"}</span> */}
          { mod?.description.split("\n").map((line, index) => {
            return (
              <span className="text-[1.0625rem] text-center text-[white]">{ line }</span>
            )
          })}
        </div>
          
        <div className='flex justify-center'>
          <span className='text-[white] font-semibold z-30'>WARFRAME</span>
        </div>
      </div>

      {/* ----- CARD BORDER/FRAME ----- */}

      <img
        className="absolute scale-116 top-[-0.375rem] z-20"
        src={`/images/${mod?.rarity.toLocaleLowerCase()}/${rarityColor}FrameTop.webp`}
      ></img>

      <img
        className="absolute scale-118 top-[4rem] left-[-0.625rem] z-10"
        src={`/images/${mod?.rarity.toLocaleLowerCase()}/${rarityColor}SideLight.png`}
      ></img>

      <img
        className="absolute scale-118  -scale-x-100 top-[4rem] right-[-0.625rem] z-10"
        src={`/images/${mod?.rarity.toLocaleLowerCase()}/${rarityColor}SideLight.png`}
      ></img>

      <img
        className="absolute bottom-[0.75rem] left-[50%] translate-x-[-50%]"
        src={`/images/${mod?.rarity.toLocaleLowerCase()}/${rarityColor}LowerTab.webp`}
      ></img>

      <img
        className="absolute scale-120 left-[0.125rem] bottom-[-1.5rem] z-20"
        src={`/images/${mod?.rarity.toLocaleLowerCase()}/${rarityColor}FrameBottom.webp`}
      ></img>
    </div>
  )
}

export default Card