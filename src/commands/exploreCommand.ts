import { State } from "./state.js";

export async function commandExplore(
  state: State,
  locationName?: string,
): Promise<void> {
  if (!locationName) {
    console.log("Please provide a location name");
    return;
  }

  try {
    const locationData = await state.pokeAPI.fetchLocation(locationName);

    for (const encounter of locationData.pokemon_encounters) {
      console.log(encounter.pokemon.name);
    }
  } catch (err) {
    console.log(err);
  }
}
