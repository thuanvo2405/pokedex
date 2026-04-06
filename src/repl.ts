import { State } from "./commands/state.js";

export function cleanInput(input: string): string[] {
  return input
    .toLowerCase()
    .trim()
    .split(" ")
    .filter((item) => item !== "");
}

export function startREPL(state: State) {
  state.readline.prompt();
  state.readline.on("line", async (line) => {
    const input = cleanInput(line);
    if (input.length === 0) {
      state.readline.prompt();
      return;
    }

    const command = state.commands[input[0]];
    const args = input.slice(1);

    if (command) {
      await command.callback(state, ...args);
    } else {
      console.log("Invalid command. Enter 'help' for get list command");
    }

    state.readline.prompt();
  });
}
