import { useState, useEffect } from "react";

import allMods from "../assets/json/mods.json";

const Slot = ({ modName, index, setSelectedMod }) => {
  const [mod, setMod] = useState(null);
  const [rarityColor, setRarityColor] = useState(null);

  // const colorsBasedOnRarity = {
  //   Legendary: "Legendary",
  //   Rare: "Gold",
  //   Uncommon: "Silver",
  //   Common: "Bronze"
  // }

  useEffect(() => {
    const relevantMod = allMods.find(mod => mod.name === modName);
    console.log(relevantMod);

    setMod(relevantMod);
    setRarityColor(relevantMod?.rarity === "Legendary" ? "Legendary" 
      : relevantMod?.rarity === "Rare" ? "Gold"
      : relevantMod?.rarity === "Uncommon" ? "Silver"
      : "Bronze")
  }, [modName])

  return (
    <div 
      key={`${mod?.name}-${index}`}
      id="parent" 
      className="relative w-[13.5rem] h-[5.5rem] m-4 opacity-100"
      // style={{ backgroundColor: "red" }}
      onMouseEnter={(e) => {
        e.currentTarget.querySelector("#first-child").style.backgroundColor = "red";
        e.currentTarget.querySelector("#first-child").style.transform = "translate(-50%, -50%) scaleY(1.0)";
      }}
      onClick={() => {setSelectedMod(mod || {})}}
    >
      <img 
        className='absolute pointer-events-none scale-117 top-[-0.25rem] z-10' 
        src={`/images/${mod?.rarity.toLocaleLowerCase()}/${rarityColor}FrameTop.webp`}
      ></img>
      
      <div className='absolute overflow-hidden h-[5.5rem]'>
        <span 
          className='absolute text-[1.25rem] font-500 text-[white] bottom-[35%] left-[50%] translate-x-[-50%] text-nowrap z-10 pointer-events-none'
        >{mod?.name}</span>
        <img 
          className='relative pointer-events-none top-[-15%]' 
          style={{ filter: "grayscale(100%) brightness(0.75)"}}
          src={`/images/${mod?.image}`}
        ></img>
      </div>
      
      <img 
        className='absolute pointer-events-none scale-123 bottom-[-0.75rem] left-[0.125rem]' 
        src={`/images/${mod?.rarity.toLocaleLowerCase()}/${rarityColor}FrameBottom.webp`}
      ></img>

      {/* ------ HOVER BOX ------
      - Has a slightly bigger hover area compared to the parent
      - Hides the visual container when you leave the hover area
      */}

      <div 
        id="second-child" 
        className="absolute center-this w-[15.5rem] h-[9.5rem] opacity-33 z-0 cursor-pointer"
        // style={{ backgroundColor: "orange" }}
        onMouseLeave={(e) => {
          e.currentTarget.parentElement.querySelector("#first-child").style.backgroundColor = "lightgreen";
          e.currentTarget.parentElement.querySelector("#first-child").style.transform = "translate(-50%, -50%) scaleY(0)";
        }}
        onMouseMove={(e) => {
          // const rect = e.currentTarget.getBoundingClientRect();
          
          // const x = e.clientX - rect.left;
          // const y = e.clientY - rect.top; 

          // const xPercent = ((x/rect.width) * 100).toFixed(2);
          // const yPercent = ((y/rect.height) * 100).toFixed(2);

          // Current skew at +/- 50%
          // const xSkewPercent = ((50 - xPercent)).toFixed(2);
          // const ySkewPercent = ((50 - yPercent)).toFixed(2);

          // console.log(`X: ${x}, Y: ${y}`);
          // console.log(`X: ${xPercent}%, Y: ${yPercent}%`);
          // console.log(`X: ${xSkewPercent}%, Y: ${ySkewPercent}%`);

          // e.currentTarget.parentElement.querySelector("#first-child").style.transform = `translate(-50%, -50%) scaleY(1.0)`;
        }}
      ></div>
      
      {/* ----- HOVER CARD SHIT ------ */}
      <div 
        id="first-child" 
        className="absolute center-this expand-this w-[250px] h-[384px] opacity-100 z-40"
        style={{ 
          backgroundColor: "lightgreen", 
          pointerEvents: "none", 
          transform: "translate(-50%, -50%) scaleY(0)", 
          backgroundImage: `url(/images/${mod?.rarity.toLocaleLowerCase()}/${rarityColor}Background.webp)`
        }}
      >
        <div className='absolute flex flex-col gap-1 w-[13rem] left-[50%] translate-x-[-50%] top-[15.75rem] z-30'>
          <span className="text-[1.25rem] text-center text-[white] text-nowrap">{ mod?.name || "N/a" }</span>
          <span className="text-[1.125rem] text-center text-[white] leading-[1.5rem]">{ mod?.description || "N/a" }</span>
        </div>
        
        <span 
          className="absolute bottom-[0.825rem] left-[50%] translate-x-[-50%] text-[white] text-[1rem] font-semibold z-30"
        >WARFRAME</span>

        <img 
          className="absolute scale-116 top-[-0.375rem] z-20" 
          src={`/images/${mod?.rarity.toLocaleLowerCase()}/${rarityColor}FrameTop.webp`}
        ></img>
        
        <img className="absolute" src={`/images/${mod?.image}`}></img>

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

    </div>
  )
}

export default Slot