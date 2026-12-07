import { useState, useEffect } from "react";
import { useLocation } from "react-router";
import Slot from "./Slot.jsx";

import allWarframes from "../assets/json/warframes.json";

const Loadout = (props) => {
	const warframeName = props.warframeName;
	const build = props.build;

	const [warframe, setWarframe] = useState({});
	const [selectedMod, setSelectedMod] = useState(null);
  const [explanation, setExplanation] = useState(null);

  const location = useLocation();

  // Reset Mod & Description on Route Change
	useEffect(() => {
    setSelectedMod(null);
    setExplanation(null);
	}, [location.pathname])

	// Pull Warframe data
	useEffect(() => {
    const relevantWarframe = allWarframes.find(warframe => warframe.name === warframeName)
		console.log(relevantWarframe);
    setWarframe(relevantWarframe);
	}, [warframeName])

  // Update the Explanation for Mod onClick
  useEffect(() => {
    if (build?.auraSlot?.modName === selectedMod?.name) {
      // console.log("Found in aura slot!");
      setExplanation(build?.auraSlot?.explanation);
    } else if (build?.exilusSlot?.modName === selectedMod?.name) {
      // console.log("Found in exilus slot!");
      setExplanation(build?.exilusSlot?.explanation);
    } else if (build?.generalSlots?.find(slot => slot.modName === selectedMod?.name)) {
      // console.log("Found in general slot!");
      const relevantSlot = build?.generalSlots?.find(slot => slot.modName === selectedMod?.name);
      setExplanation(relevantSlot.explanation);
    } 
  }, [selectedMod])

	return (
		<div className='flex-1 flex flex-col items-center pt-8 pb-32 bg-[var(--dark-bg)]'>
			<h2 className="text-[2rem] tracking-[0.375rem] mb-6">UPGRADES / {warframeName.toLocaleUpperCase() } [{build?.currentLevel || "ERROR"}]</h2>


			<div className="flex flex-col gap-12 max-w-[1016px]">

				<div>

          {/* ----- Div for Capacity/Stats AND SelectedMod ----- */}

					<div className="flex gap-2">

            {/* Div for Capcity & Stats */}

						<div className="flex flex-col gap-2">

              {/* ----- Capacity ------ */}
							
							<div className="flex justify-between gap-2 w-[20rem] px-2 py-1 bg-[var(--dark-bg-yellow-tinge)]" >
								<span className="text-[1.25rem]" style={{ color: "white" }}>CAPACITY</span>
								{/* PLACEHOLDER VALUE */}
								<span className="text-[1.25rem] font-bold" style={{ color: "white" }}>1/65</span>
							</div>

							{/* ----- STATS ----- */}

							<div className="flex flex-col w-[20rem] border-[1px]">

								<div className="flex justify-between bg-[var(--dark-bg)] px-2">
									<span style={{ color: "var(--dark-yellow-text)" }}>Health</span>
									<span className="font-bold">{ warframe?.health?.[0] + (((warframe?.health?.[1] - warframe?.health?.[0]) / 10) * Math.floor((build?.currentLevel / 3)))}</span>
								</div>

								<div className="flex justify-between bg-[var(--gray-bg)] px-2">
									<span style={{ color: "var(--dark-yellow-text)" }}>Shield</span>
                  <span className="font-bold">{ warframe?.shields?.[0] + (((warframe?.shields?.[1] - warframe?.shields?.[0]) / 10) * Math.floor((build?.currentLevel / 3)))}</span>
								</div>

								<div className="flex justify-between bg-[var(--dark-bg)] px-2">
									<span style={{ color: "var(--dark-yellow-text)" }}>Armor</span>
									<span className="font-bold">{ warframe?.armor }</span>
								</div>

								<div className="flex justify-between bg-[var(--gray-bg)] px-2">
									<span style={{ color: "var(--dark-yellow-text)" }}>Energy</span>
                  <span className="font-bold">{ warframe?.energy?.[0] + (((warframe?.energy?.[1] - warframe?.energy?.[0]) / 10) * Math.floor((build?.currentLevel / 3)))}</span>
								</div>

								<div className="flex justify-between bg-[var(--dark-bg)] px-2">
									<span style={{ color: "var(--dark-yellow-text)" }}>Sprint Speed</span>
									<span className="font-bold">{ (warframe?.sprintSpeed * 1).toFixed(2) }</span>
								</div>

								{/* Hidden text bar (Below) */}

								<div className="flex justify-between bg-[var(--gray-bg)] min-h-[1.5rem]">
									<span></span>
									<span></span>
								</div>

								{/* Abiilty Stats */}

								<div className="flex justify-between bg-[var(--dark-bg)] px-2">
									<span className="font-bold">ABILITY</span>
									<span></span>
								</div>

								<div className="flex justify-between bg-[var(--gray-bg)] px-2">
									<span style={{ color: "var(--dark-yellow-text)" }}>Duration</span>
									<span className="font-bold">100%</span>
								</div>

								<div className="flex justify-between bg-[var(--dark-bg)] px-2">
									<span style={{ color: "var(--dark-yellow-text)" }}>Efficiency</span>
									<span className="font-bold">100%</span>
								</div>

								<div className="flex justify-between bg-[var(--gray-bg)] px-2">
									<span style={{ color: "var(--dark-yellow-text)" }}>Range</span>
									<span className="font-bold">100%</span>
								</div>

								<div className="flex justify-between bg-[var(--dark-bg)] px-2">
									<span style={{ color: "var(--dark-yellow-text)" }}>Strength</span>
									<span className="font-bold">100%</span>
								</div>

							
							</div>

						</div>

						{/* SELECTED MOD */}

						<div className="flex flex-col gap-2 w-full min-w-[20rem]">
              <div className="flex justify-between w-full bg-[var(--dark-bg-yellow-tinge)] w-full px-2 py-1">
                <span className="text-[1.25rem]">SELECTED MOD:</span>
                <span className="text-[1.25rem]">{ selectedMod?.name || "N/a" }</span>
              </div>

              <div className="h-full">
                <span>Description: { selectedMod?.description || "N/a" }</span>
              </div>
							
              <hr></hr>
							
              <div className="h-full">
                <span>Explanation: { explanation || "N/a" }</span>
              </div>
						</div>

					</div>

				</div>

				{/* ----- MODS ----- */}

				<div className="flex flex-col gap-2 items-center">

					<div className="flex gap-2">

            {/* ----- AURA SLOT ----- */}

            {
              build?.auraSlot && 
              <Slot modName={ build?.auraSlot?.modName } setSelectedMod={setSelectedMod} index={0}/>
            }
            {
              !build?.auraSlot && 
              <div 
                className="relative w-[13.5rem] h-[5.5rem] m-4 opacity-100" 
                style={{ backgroundColor: "var(--gray-bg)" }}
              ></div>
            }

            {/* ----- EXILUS SLOT ----- */}

            {
              build?.exilusSlot && 
              <Slot modName={ build?.exilusSlot?.modName } setSelectedMod={setSelectedMod} index={0}/>
            }
            {
              !build?.exilusSlot && 
              <div 
                className="relative w-[13.5rem] h-[5.5rem] m-4 opacity-100" 
                style={{ backgroundColor: "var(--gray-bg)" }}
              ></div>
            }

					</div>

          {/* ----- GENERAL MODS ----- */}

					<div className="grid grid-rows-2 grid-cols-4 gap-2">
						{build?.generalSlots.map((slot, index) => {
							return (
								<>
                  { slot?.modName && <Slot modName={ slot?.modName } setSelectedMod={setSelectedMod} index={ index }/> }
                  {
                    !slot?.modName && 
                    <div 
                      className="relative w-[13.5rem] h-[5.5rem] m-4 opacity-100"
                      style={{ backgroundColor: "var(--gray-bg)" }}
                    ></div>
                  }
								</>
							)
						})}
					</div>

				</div>

			</div>

		</div>
	)
}

export default Loadout