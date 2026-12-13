import { useState } from "react";
import ModPreview from "./ModPreview.jsx";
import ModCard from "./ModCard.jsx";


const Mod = ({ slot, relevantMod, index = 0, setSelectedMod }) => {
  const [showCard, setShowCard] = useState(false);

  const rarityColor = relevantMod.rarity === "Legendary" ? "Legendary" 
    : relevantMod.rarity === "Rare" ? "Gold"
    : relevantMod.rarity === "Uncommon" ? "Silver"
    : "Bronze"


  const modForModPreview = {
    name: slot.modName,
    currentRank: slot.currentRank,
    totalRanks: relevantMod.totalRanks,
    baseDrain: relevantMod.rankZeroDrain,
    polarity: relevantMod.polarity,
    rarity: relevantMod.rarity,
    image: relevantMod.image,
    
    description: relevantMod.description,
    explanation: slot.explanation
  }
  
  const modForModCard = {
    name: slot.modName,
    currentRank: slot.currentRank,
    totalRanks: relevantMod.totalRanks,
    baseDrain: relevantMod.rankZeroDrain,
    polarity: relevantMod.polarity,
    rarity: relevantMod.rarity,
    image: relevantMod.image,
    // More stuff compared to modForModPreview (Below)
    description: relevantMod.description,
    category: relevantMod.category,
    ranks: relevantMod.ranks
  }

  /* Mod Layout
  - Mod Preview
  - Hover box (Show card while actively being hovered over)
  - Mod card 
  */

  return (
    <div key={`${slot.modName}-${index}`} className="relative p-6 pt-2 w-fit"
    >
      {/* Hovering over this should show the mod card */}
      <ModPreview mod={ modForModPreview } slotPolarity={ slot.polarity } rarityColor={ rarityColor } setShowCard={ setShowCard } setSelectedMod={ setSelectedMod }/>
      <ModCard mod={ modForModCard } slotPolarity={ slot.polarity } rarityColor={ rarityColor } showCard={ showCard }/>

      {/* Should be behind mod preview. onMouseLeave, hide the modCard  */}
      <div className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] w-[256px] h-[128px]"
        onMouseLeave={() => setShowCard(false)}
      ></div>
      
      <span>{ showCard }</span>
    </div>
  )
}

export default Mod