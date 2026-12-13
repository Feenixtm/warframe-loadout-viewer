/* Notes for this section
- Add drag and drop feature for mods
  - Show selected mods
  - Show all mods
  - Drag and drop feature
  - Remove mod feature (Doesn't need to go back to all mods like it does in-game. Just gray it out in the all mods section or something)
  - Mod preview and Mod card as seperate react components

---------------------------------------------------------

- Selected mods component
  - Basically the same thing you see as in-game

- allMods component
  - Shows all mods (Should it be ranked or unranked?)

- Mod component
  - Made up of two components
    - Mod preview
    - Mod card
  - Is the div that holds them both and sends data into both as a prop.
  - Able to set the level in the all mods section and then push drag and drop it into the selected mods section

*/

/* Replaces Loadout as a more up-to-date component */
/* Parts 
- Stats
- ModExplanation
- SelectedMods
  - Mod
    - ModPreview
    - ModCard
- AllMods
*/

// Pull the full build and display it

import { useState } from "react";
import Stats from "./Stats.jsx";
import ModExplanation from './ModExplanation.jsx';
import SelectedMods from "./SelectedMods.jsx";
import AllMods from './AllMods.jsx';

const Build = ({ build }) => {
  const [selectedMod, setSelectedMod] = useState(null);

  return (
    <div className='flex-1 flex flex-col gap-8 justify-center items-center bg-[var(--dark-bg)]'>
      <h2 className="text-[2rem] font-[300] tracking-[0.375rem]">UPGRADES / {build.warframe.toLocaleUpperCase() } [{build?.currentLevel || "ERROR"}]</h2>
      
      <div className='flex gap-4 w-full max-w-[1068px]'>
        <Stats build={ build }/>
        <ModExplanation selectedMod={selectedMod}/>
      </div>

      <SelectedMods
        auraSlot={ build.auraSlot }
        exilusSlot={ build.exilusSlot }
        generalSlots={ build.generalSlots }
        setSelectedMod={ setSelectedMod }
      />

      {/* <AllMods/> */}

    </div>
  )
}

export default Build