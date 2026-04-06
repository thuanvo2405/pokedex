import { State } from "./state.js";

export async function commandCatch(
  state: State,
  pokemonName?: string,
): Promise<void> {
  if (!pokemonName) {
    console.log("Please provide a pokemon name");
    return;
  }

  try {
    const pokemon = await state.pokeAPI.catchPokemon(pokemonName);

    const baseExp = pokemon.base_experience;

    const chance = Math.max(0.1, 1 - baseExp / 300);

    const roll = Math.random();

    console.log(`Throwing a Pokeball at ${pokemon.name}...`);

    if (roll < chance) {
      console.log(`${pokemon.name} was caught! 🎉`);
      state.pokedex[pokemon.name] = pokemon;
    } else {
      console.log(`${pokemon.name} escaped! 😢`);
    }
  } catch (err) {
    console.log("Failed to catch pokemon:", err);
  }
}
