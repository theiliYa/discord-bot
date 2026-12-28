import { SlashCommandBuilder } from "discord.js";

export default {
  data: new SlashCommandBuilder().setName("ping").setDescription("Check the bot's response time"),

  async execute(interaction) {
    const sent = await interaction.reply({ content: "Pinging...", fetchReply: true });
    const roundtrip = sent.createdTimestamp - interaction.createdTimestamp;
    const websocket = Math.round(interaction.client.ws.ping);
    await interaction.editReply(`Pong! Roundtrip: **${roundtrip} ms** · WebSocket: **${websocket} ms**`);
  },
};
