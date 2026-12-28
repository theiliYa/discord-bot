import { SlashCommandBuilder } from "discord.js";
import { flipCoin } from "../lib/random.js";

export default {
  data: new SlashCommandBuilder().setName("coinflip").setDescription("Flip a coin"),

  async execute(interaction) {
    await interaction.reply(`🪙 It's **${flipCoin()}**!`);
  },
};
