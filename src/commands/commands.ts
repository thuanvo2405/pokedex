import { commandCatch } from "./catchCommand.js";
import { commandExit } from "./exitCommand.js";
import { commandExplore } from "./exploreCommand.js";
import { commandHelp } from "./helpCommand.js";
import { commandInspect } from "./inspectCommand.js";
import { commandMap, commandMapb } from "./mapCommand.js";
import { commandPokedex } from "./pokedexCommand.js";
import { CLICommand } from "./state.js";

export function getCommands(): Record<string, CLICommand> {
  return {
    exit: {
      name: "exit",
      description: "Exits the pokedex",
      callback: commandExit,
    },
    help: {
      name: "help",
      description: "Help the pokedex",
      callback: commandHelp,
    },
    map: {
      name: "map",
      description:
        "Displays the names of 20 next location areas in the Pokemon world",
      callback: commandMap,
    },
    mapb: {
      name: "mapb",
      description:
        "Displays the names of 20 back location areas in the Pokemon world",
      callback: commandMapb,
    },
    explore: {
      name: "explore",
      description: "Get a pokemon by name city",
      callback: commandExplore,
    },
    catch: {
      name: "catch",
      description: "Catch pokemon for user's Pokedex",
      callback: commandCatch,
    },
    inspect: {
      name: "inspect",
      description: "Get infomation pokemon stats",
      callback: commandInspect,
    },
    pokedex: {
      name: "pokedex",
      description: "Get all name pokemon you be owner",
      callback: commandPokedex,
    },
  };
}
