import { REST, Routes } from "discord.js";
import { commands } from "./commands/index.js";

const token = process.env.DISCORD_TOKEN;
const clientId = process.env.DISCORD_CLIENT_ID;
const guildId = process.env.DISCORD_GUILD_ID;

if (!token || !clientId) {
  console.error("Missing DISCORD_TOKEN or DISCORD_CLIENT_ID. Copy .env.example to .env and fill them in.");
  process.exit(1);
}

const rest = new REST({ version: "10" }).setToken(token);

try {
  const route = guildId
    ? Routes.applicationGuildCommands(clientId, guildId)
    : Routes.applicationCommands(clientId);

  const body = commands.map((command) => command.data.toJSON());
  const data = await rest.put(route, { body });

  console.log(
    `Registered ${data.length} slash command(s) ${guildId ? `in guild ${guildId}` : "globally"}.`
  );
} catch (error) {
  console.error("Could not register slash commands:", error);
  process.exitCode = 1;
}
