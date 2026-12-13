import Mod from "./Mod.jsx";
import allMods from "../assets/json/mods.json"

const SelectedMods = ({ auraSlot, exilusSlot, generalSlots, setSelectedMod }) => {  
  const emptySlot = <div className="relative w-[232px] h-[5.5rem] m-4 opacity-100" style={{ backgroundColor: "var(--gray-bg)" }}></div>

  return (
    <div className="pb-16">

      <div className="flex flex-col items-center gap-4">

        {/* Aura & Exilus Div */}
        <div className='flex gap-x-1 justify-center items-center'>
          {auraSlot && auraSlot.modName ? 
            <Mod 
              slot={auraSlot} 
              relevantMod={ allMods.find(mod => mod.name === auraSlot.modName)}
              setSelectedMod={ setSelectedMod }
            ></Mod> 
            : emptySlot
          }
          
          {exilusSlot && exilusSlot.modName ? 
            <Mod 
              slot={exilusSlot}
              relevantMod={ allMods.find(mod => mod.name === exilusSlot.modName)}
              setSelectedMod={ setSelectedMod }
            ></Mod> 
            : emptySlot
          }
        </div>

        {/* General Slot Divs */}
        <div className="grid grid-rows-2 grid-cols-4 items-center gap-x-1 gap-y-2 min-w-[1068px]">
          { generalSlots.map((slot, index) => {
            const component = slot?.modName ? <Mod slot={slot} relevantMod={allMods.find(mod => mod.name === slot.modName)} index={index} setSelectedMod={ setSelectedMod }/> 
            : emptySlot
            return component;
          })}
        </div>

      </div>
    
    </div>
  )
}

export default SelectedMods;