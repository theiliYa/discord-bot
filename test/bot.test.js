import assert from "node:assert/strict";
import test from "node:test";

import { commands, commandMap } from "../src/commands/index.js";
import help from "../src/commands/help.js";
import userinfo from "../src/commands/userinfo.js";
import { flipCoin, rollDice } from "../src/lib/random.js";

test("rollDice returns values inside the dice range", () => {
  assert.equal(rollDice(6, () => 0), 1);
  assert.equal(rollDice(6, () => 0.999), 6);
  assert.equal(rollDice(20, () => 0.5), 11);
});

test("rollDice rejects invalid side counts", () => {
  assert.throws(() => rollDice(1), RangeError);
  assert.throws(() => rollDice(6.5), RangeError);
  assert.throws(() => rollDice("6"), RangeError);
});

test("flipCoin returns Heads or Tails", () => {
  assert.equal(flipCoin(() => 0), "Heads");
  assert.equal(flipCoin(() => 0.49), "Heads");
  assert.equal(flipCoin(() => 0.5), "Tails");
  assert.equal(flipCoin(() => 0.99), "Tails");
});

test("every command has a name, a description and an execute function", () => {
  for (const command of commands) {
    const json = command.data.toJSON();
    assert.ok(json.name, "command name is missing");
    assert.ok(json.description, `description is missing for /${json.name}`);
    assert.equal(typeof command.execute, "function", `execute is missing for /${json.name}`);
  }
});

test("command names are unique and registered in the command map", () => {
  const names = commands.map((command) => command.data.name);
  assert.equal(new Set(names).size, names.length);

  for (const name of names) {
    assert.ok(commandMap.has(name), `/${name} is missing from the command map`);
  }
});

test("help lists every command with its options", async () => {
  let reply;
  const interaction = {
    client: { commands: commandMap },
    reply: async (payload) => {
      reply = payload;
    },
  };

  await help.execute(interaction);

  const description = reply.embeds[0].toJSON().description;
  assert.match(description, /\/ping/);
  assert.match(description, /\/hello \[user\]/);
  assert.match(description, /\/roll \[sides\]/);
  assert.match(description, /\/help/);
});

test("userinfo shows account details and the join date when available", async () => {
  let reply;
  const user = {
    id: "123456789",
    username: "tester",
    createdTimestamp: 1700000000000,
    displayAvatarURL: () => "https://example.com/avatar.png",
  };
  const interaction = {
    user,
    member: null,
    options: {
      getUser: () => null,
      getMember: () => ({ joinedTimestamp: 1710000000000 }),
    },
    reply: async (payload) => {
      reply = payload;
    },
  };

  await userinfo.execute(interaction);

  const embed = reply.embeds[0].toJSON();
  assert.equal(embed.title, "tester");
  assert.deepEqual(
    embed.fields.map((field) => field.name),
    ["User ID", "Account created", "Joined server"]
  );
});

test("userinfo works without a server member", async () => {
  let reply;
  const user = {
    id: "123456789",
    username: "tester",
    createdTimestamp: 1700000000000,
    displayAvatarURL: () => "https://example.com/avatar.png",
  };
  const interaction = {
    user,
    member: null,
    options: {
      getUser: () => user,
      getMember: () => null,
    },
    reply: async (payload) => {
      reply = payload;
    },
  };

  await userinfo.execute(interaction);

  const embed = reply.embeds[0].toJSON();
  assert.deepEqual(
    embed.fields.map((field) => field.name),
    ["User ID", "Account created"]
  );
});

test("expected slash commands are present", () => {
  assert.deepEqual(
    commands.map((command) => command.data.name).sort(),
    ["coinflip", "hello", "help", "ping", "roll", "serverinfo", "userinfo"]
  );
});
