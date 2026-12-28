import coinflip from "./coinflip.js";
import hello from "./hello.js";
import help from "./help.js";
import ping from "./ping.js";
import roll from "./roll.js";
import serverinfo from "./serverinfo.js";
import userinfo from "./userinfo.js";

export const commands = [ping, hello, help, roll, coinflip, serverinfo, userinfo];

export const commandMap = new Map(commands.map((command) => [command.data.name, command]));
