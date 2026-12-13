import { useState, useEffect } from "react";
import { useLocation } from "react-router";

const Loadout = (props) => {
	const build = props.build;

	const [selectedMod, setSelectedMod] = useState(null);
  const [explanation, setExplanation] = useState(null);

  const location = useLocation();

  // -------- Get relevant statchanging mods (Used to calculate stats in the next step) --------

  // Loop through each mod in the build
  // Figure out what stat it modifies
  // Apply that to the relevant stat calculation

  // Health mods include: Umbral Vitality [.bonusHealth]
  const healthMod = 0;

  // Shield mods include: Catalyzing Shields [.maxShields]
  const shieldMod = 0;

  // Armor mods include: N/a
  const armorMod = 0;

  // Energy mods include: Flow [.bonusEnergy]
  const energyMod = 0;

  // Sprint speed mods include: Sprint Boost [.bonusSprintSpeed]
  const sprintSpeedMod = 0;

  // Ability Duration mods include: Primed Continuity, Continuity [.bonusAbilityDuration]
  const abilityDurationMod = 0;

  // Ability Efficiency mods include: Blind Rage, Streamline [.bonusAbilityEfficiency]
  const abilityEfficiencyMod = 0;

  // Ability Range mods include: N/a
  const abilityRangeMod = 0;

  // Abilty Strength mods include: Blind Rage, Intensify, Umbral Intensify [.bonusAbilityStrength]
  const abilityStrengthMod = 0;

  // ------------------------------------------

  // Reset Mod & Description on Route Change
	useEffect(() => {
    setSelectedMod(null);
    setExplanation(null);
	}, [location.pathname])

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
		<div>
		</div>
	)
}

export default Loadout