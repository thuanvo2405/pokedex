import { State } from "./state.js";

export async function commandPokedex(state: State) {
  if (Object.entries(state.pokedex).length <= 0) {
    console.log("You don't have any pokemon");
    return;
  }

  for (let value of Object.values(state.pokedex)) {
    console.log(` - ${value.name}`);
  }
}
