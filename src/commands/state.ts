import { stdin, stdout } from "node:process";
import { createInterface, type Interface } from "node:readline";
import { getCommands } from "./commands.js";
import { PokeAPI, Pokemon } from "./pokeapi.js";

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
  readline: Interface;
  commands: Record<string, CLICommand>;
  pokeAPI: PokeAPI;
  nextLocationsURL: string | null;
  prevLocationsURL: string | null;
  pokedex: Record<string, Pokemon>;
};

export function initState() {
  const readline = createInterface({
    input: stdin,
    output: stdout,
    prompt: "Pokedex > ",
  });

  const commands = getCommands();
  const pokeAPI = new PokeAPI();
  const nextLocationsURL = null;
  const prevLocationsURL = null;
  const pokedex = {};

  const state: State = {
    readline,
    commands,
    pokeAPI,
    nextLocationsURL,
    prevLocationsURL,
    pokedex,
  };

  return state;
}
