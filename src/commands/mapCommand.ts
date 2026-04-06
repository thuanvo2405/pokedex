import { State } from "./state.js";

export async function commandMap(state: State): Promise<void> {
  try {
    const nextLocationsURL = state.nextLocationsURL ?? undefined;
    const map = await state.pokeAPI.fetchLocations(nextLocationsURL);
    state.nextLocationsURL = map.next;
    state.prevLocationsURL = map.previous;
    for (let city of map.results) {
      console.log(city.name);
    }
  } catch (err) {
    console.log(err);
  }
}

export async function commandMapb(state: State): Promise<void> {
  try {
    if (state.prevLocationsURL === null) {
      console.log("you're on the first page");
      return;
    }
    const prevLocationsURL = state.prevLocationsURL ?? undefined;
    const map = await state.pokeAPI.fetchLocations(prevLocationsURL);
    state.nextLocationsURL = map.next;
    state.prevLocationsURL = map.previous;
    for (let city of map.results) {
      console.log(city.name);
    }
  } catch (err) {
    console.log(err);
  }
}
