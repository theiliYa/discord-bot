# Discord Bot

A small Discord bot with slash commands, built with Node.js and [discord.js](https://discord.js.org/).

## Commands

| Command | Description |
|---------|-------------|
| `/ping` | Replies with the roundtrip and WebSocket latency |
| `/hello [user]` | Says hello to you or to the mentioned user |
| `/roll [sides]` | Rolls a dice with 2–1000 sides (default: 6) |
| `/coinflip` | Flips a coin |
| `/serverinfo` | Shows the server name, member count, owner and creation date |
| `/help` | Lists every command with its options |
| `/userinfo [user]` | Shows a user's ID, account creation date and server join date |

## Requirements

- Node.js 20.6 or newer (uses `node --env-file`)
- A Discord application and bot token

## Setup

1. Go to the [Discord Developer Portal](https://discord.com/developers/applications) and click **New Application**.
2. Open the **Bot** tab and create a bot, then copy the **token**.
3. Open **OAuth2 → URL Generator**, tick `bot` and `applications.commands`, and invite the bot to your server.
4. Copy `.env.example` to `.env` and fill in `DISCORD_TOKEN` and `DISCORD_CLIENT_ID`.
   - Optional: set `DISCORD_GUILD_ID` to your test server's ID so slash commands appear instantly while testing.
5. Install dependencies and register the commands:

```bash
npm install
npm run deploy
npm start
```

You should see `Logged in as YourBot#1234` in the console and the slash commands in Discord.

## Project structure

```
src/
  index.js              bot login and slash command handling
  deploy-commands.js    registers the slash commands with Discord
  commands/
    index.js            list of all commands
    ping.js
    hello.js
    help.js
    roll.js
    coinflip.js
    serverinfo.js
    userinfo.js
  lib/
    random.js           small pure helpers (dice roll, coin flip)
test/
  bot.test.js           tests for the helpers and command definitions
```

## Tests

```bash
npm test
```

The tests use Node's built-in test runner and do not need a Discord token.

## Troubleshooting

- **Slash commands do not show up in Discord** — run `npm run deploy` after adding or changing a command, and make sure the bot was invited with the `applications.commands` scope. Global commands can take up to an hour to appear; set `DISCORD_GUILD_ID` to register them in one server instantly.
- **`Missing DISCORD_TOKEN` on start** — copy `.env.example` to `.env` and fill in your bot token and application ID.
- **The bot is online but ignores commands** — check the console for errors. The bot only handles slash commands, not prefix commands.

## License

MIT
