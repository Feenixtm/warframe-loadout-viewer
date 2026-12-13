import React from 'react'
import { useState, useEffect } from 'react'

const ModCard = ({ mod, slotPolarity, rarityColor, showCard }) => {
  const [keys, setKeys] = useState([]);

  useEffect(() => {
    if (mod?.ranks?.[0]) {
      const allKeys = Object.keys(mod?.ranks?.[0]);
      console.log(allKeys.slice(1));
      setKeys(allKeys.slice(1));
    }
  }, [])

  return (
    <div
      id="mod-card"
      className="absolute center-this expand-this w-[250px] h-[352px] opacity-100 z-30 pointer-events-none"
      style={{
        pointerEvents: "none",
        transform: showCard === true ? "translate(-50%, -50%) scaleY(1)" : "translate(-50%, -50%) scaleY(0)",
        backgroundImage: `url(/images${mod.image})`,
        backgroundRepeat: "no-repeat"
      }}
    >
      <div className='absolute w-full flex flex-col items-center gap-2 pb-[0.875rem] bottom-0 ' style={{ backgroundImage: `url(/images/${mod?.rarity.toLocaleLowerCase()}/${rarityColor}Background.webp)` }}>
        <div className='flex flex-col'>
          <span className="text-[1.25rem] text-center text-[white] text-nowrap">{mod?.name || "N/a"}</span>

          <div className='flex flex-col'> 
            { mod?.description
              ?.replace("{ firstPercent }", mod.ranks[mod.currentRank]?.[keys[0]] * 100)
              ?.replace("{ secondPercent }", mod.ranks[mod.currentRank]?.[keys[1]] * 100)
              ?.replace("{ thirdPercent }", mod.ranks[mod.currentRank]?.[keys[2]] * 100)
              ?.replace("{ firstValue }", mod.ranks[mod.currentRank]?.[keys[0]] )
              ?.replace("{ secondValue }", mod.ranks[mod.currentRank]?.[keys[1]] )
              ?.replace("{ thirdValue }", mod.ranks[mod.currentRank]?.[keys[2]] )
              .split("\n")
              .map((line, index) => {
              return (
                <span className="text-[1rem] text-center text-[white] leading-[1.25rem]">{ line }</span>
              )
            })}
          </div>
        </div>
          
        <div className='flex justify-center'>
          <span className='text-[white] font-semibold z-30'>{ mod?.category.toLocaleUpperCase() }</span>
        </div>
      </div>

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

export default ModCard