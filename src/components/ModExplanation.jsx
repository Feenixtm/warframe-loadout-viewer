import React from 'react'

const ModExplanation = ({ selectedMod }) => {
  return (
    <div className="flex flex-col gap-2 w-full">
      <div className="flex justify-between w-full bg-[var(--dark-bg-yellow-tinge)] w-full px-2 py-1">
        <span className="text-[1.25rem]">SELECTED MOD:</span>
        <span className="text-[1.25rem]">{ selectedMod?.name || "N/a" }</span>
      </div>

      <div className="h-full">
        <span>Description: { selectedMod?.description || "N/a" }</span>
      </div>
      
      <hr></hr>
      
      <div className="h-full">
        <span>Explanation: { selectedMod?.explanation || "N/a" }</span>
      </div>
    </div>
  )
}

export default ModExplanation