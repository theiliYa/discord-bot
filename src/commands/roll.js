import { SlashCommandBuilder } from "discord.js";
import { rollDice } from "../lib/random.js";

export default {
  data: new SlashCommandBuilder()
    .setName("roll")
    .setDescription("Roll a dice")
    .addIntegerOption((option) =>
      option
        .setName("sides")
        .setDescription("Number of sides (2-1000, default: 6)")
        .setMinValue(2)
        .setMaxValue(1000)
        .setRequired(false)
    ),

  async execute(interaction) {
    const sides = interaction.options.getInteger("sides") ?? 6;
    const result = rollDice(sides);
    await interaction.reply(`You rolled a **${result}** (1-${sides})`);
  },
};
