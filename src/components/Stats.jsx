import React from 'react'
import allWarframeData from "../assets/json/warframes.json";

const Stats = ({ build }) => {
  const relevantWarframe = allWarframeData.find(warframe => warframe.name === build.warframe);
  
  const allNonAbilityStats = [
    {
      name: "Health",
      description: "How much damage can be sustained before becoming incapacitated.",
      calculatedValue: relevantWarframe?.health?.[0] + (((relevantWarframe?.health?.[1] - relevantWarframe?.health?.[0]) / 10) * Math.floor((build?.currentLevel / 3)))
    },
    {
      name: "Shield",
      description: "Shields reduce Damage by 50% for all Damage Types except Toxin, which bypasses shields.",
      moreDescriptions: [
        {
          description: "On Shield break become invulnerable for { value }s or until any shields are regained. Increased invulnerability duration by increasing Max Shields.",
        },
        {
          description: "Shields recharge automatically after damage is taken, with a delay of { value } seconds",
        },
        {
          description: "Shields recharge at a rate of { value } per second. Rate scales with Max Shields.",
        }
      ],
      calculatedValue: relevantWarframe?.shields?.[0] + (((relevantWarframe?.shields?.[1] - relevantWarframe?.shields?.[0]) / 10) * Math.floor((build?.currentLevel / 3)))
    },
    {
      name: "Armor",
      description: "Reduces damage to Health by { calculatedValue }%.",
      "bonusDescription": "Shields are not affected by Armor.",
      calculatedValue: relevantWarframe?.armor
    },
    {
      name: "Energy",
      description: "Unused Mod Capacity increases the Warframe's Energy at the start of missions.",
      moreDescriptions: [
        {
          description: "Start missions with { value } Energy"
        },
        {
          description: "Energy recovers at { value } per second"
        }
      ],
      calculatedValue: relevantWarframe?.energy?.[0] + (((relevantWarframe?.energy?.[1] - relevantWarframe?.energy?.[0]) / 10) * Math.floor((build?.currentLevel / 3)))
    },
    {
      name: "Sprint Speed",
      description: "Modifies how fast a Warframe moves while sprinting.",
      calculatedValue: (relevantWarframe?.sprintSpeed * 1).toFixed(2)
    }
  ]

  const allAbilityStats = [
    {
      name: "Duration",
      description: "Modifies the Duration of Warframe Abilities and the Energy cost of toggled Abilities. Hover over each Ability to see how its stats are affected.",
      calculatedValue: 100
    },
    {
      name: "Efficiency",
      description: "Modifies the Energy cost of Warframe Abilities. Energy cost cannot be reduced below 25% of its initial value.",
      moreDescriptions: [
        {
          description: "Abilities cost { value } of their initial value"
        },
        {
          description: "Channeled Abilities cost { value } of their initial value. Ability Duration affects the cost."
        }
      ],
      calculatedValue: 100
    },
    {
      name: "Range",
      description: "Modifies the Range of Warframe Abilities. Hover over each Ability to see how its stats are affected.",
      calculatedValue: 100
    },
    {
      name: "Strength",
      description: "Modifies the Strength of Warframe Abilities. Hover over each Ability to see how its stats are affected.",
      calculatedValue: 100
    }
  ]

  return (
    <div className='flex flex-col gap-2'>
      
      <div className="flex justify-between gap-2 w-[20rem] px-2 py-1 bg-[var(--dark-bg-yellow-tinge)]" >
        <span className="text-[1.25rem]" style={{ color: "white" }}>CAPACITY</span>
        {/* PLACEHOLDER VALUE */}
        <span className="text-[1.25rem] font-bold" style={{ color: "white" }}>
          /{ build?.usesOrokinReactor ? `${((15 + (Math.floor(build?.currentLevel / 2))) * 2) + build?.formasUsed}` : `${(15 + (Math.floor(build?.currentLevel / 2))) + build?.formasUsed}` }
        </span>
      </div>

      <div className="flex flex-col w-[20rem] border-[1px]">

        {
          allNonAbilityStats && allNonAbilityStats.map((stat, index) => {
            return (
              <div key={`${stat.name}-${index}`} className="relative flex justify-between px-2"
                style={{ backgroundColor: (index + 2) % 2 === 0 ? "var(--dark-bg)" : "var(--gray-bg)"}}
                onMouseEnter={(e) => {e.currentTarget.children[0].style.color = "var(--yellow-text)"; e.currentTarget.children[2].style.opacity = "1"}}
                onMouseLeave={(e) => {e.currentTarget.children[0].style.color = "var(--dark-yellow-text)"; e.currentTarget.children[2].style.opacity = "0"}}
              >
                <span className="select-none" style={{ color: "var(--dark-yellow-text)"}}>{stat.name}</span>
                {stat?.calculatedValue && <span className="select-none font-bold">{ stat?.calculatedValue }</span>}

                <div 
                  className="absolute w-[18rem] flex flex-col right-[-18.5rem] bg-[var(--dark-bg)] border z-20 pointer-events-none" 
                  style={{ 
                    opacity: "0", 
                    transition: "opacity 0.2s ease-in-out" 
                  }}
                >
                  <span className="font-[700] px-2 py-[0.25rem]">{ stat.name.toLocaleUpperCase() }</span>
                  <span className="description-gradient px-2 py-[0.25rem]" style={{ color: "white" }}>{ stat.description }</span>
                  <span className="min-h-[1.75rem] px-2 py-[0.125rem] text-end">{ false ? "SEARCH" : ""}</span>
                </div>
              </div>
            )
          })
        }

        <div className="flex justify-between bg-[var(--gray-bg)] min-h-[1.5rem]"></div>
        <div className="flex justify-between bg-[var(--dark-bg)] min-h-[1.5rem] px-2">
          <span className="font-bold">ABILITY</span>
        </div>

        {
          allAbilityStats && allAbilityStats.map((stat, index) => {
            return (
              <div key={`${stat.name}-${index}`} className="relative flex justify-between bg-[var(--gray-bg)] px-2"
                style={{ backgroundColor: (index + 2) % 2 === 0 ? "var(--gray-bg)" : "var(--dark-bg)"}}
                onMouseEnter={(e) => {e.currentTarget.children[0].style.color = "var(--yellow-text)"; e.currentTarget.children[2].style.opacity = "1"}}
                onMouseLeave={(e) => {e.currentTarget.children[0].style.color = "var(--dark-yellow-text)"; e.currentTarget.children[2].style.opacity = "0"}}
              >
                <span className="select-none" style={{ color: "var(--dark-yellow-text)"}}>{stat.name}</span>
                {stat?.calculatedValue && <span className="select-none font-bold">{ stat?.calculatedValue }</span>}

                <div 
                  className="absolute w-[18rem] flex flex-col right-[-18.5rem] bg-[var(--dark-bg)] border z-20 pointer-events-none" 
                  style={{ 
                    opacity: "0", 
                    transition: "opacity 0.2s ease-in-out" 
                  }}
                >
                  <span className="font-[700] px-2 py-[0.25rem]">{ stat.name.toLocaleUpperCase() }</span>
                  <span className="description-gradient px-2 py-[0.25rem]" style={{ color: "white" }}>{ stat.description }</span>
                  <span className="min-h-[1.75rem] px-2 py-[0.125rem] text-end">{ false ? "SEARCH" : ""}</span>
                </div>
              </div>
            )
          })
        }
        
      </div>

    </div>
  )
}

export default Stats