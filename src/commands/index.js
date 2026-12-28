import coinflip from "./coinflip.js";
import hello from "./hello.js";
import help from "./help.js";
import ping from "./ping.js";
import roll from "./roll.js";
import serverinfo from "./serverinfo.js";

export const commands = [ping, hello, help, roll, coinflip, serverinfo];

export const commandMap = new Map(commands.map((command) => [command.data.name, command]));
