import { SlashCommandBuilder } from "discord.js";

export default {
  data: new SlashCommandBuilder()
    .setName("hello")
    .setDescription("Say hello to someone")
    .addUserOption((option) =>
      option.setName("user").setDescription("Who should I greet? (default: you)").setRequired(false)
    ),

  async execute(interaction) {
    const user = interaction.options.getUser("user") ?? interaction.user;
    await interaction.reply(`Hello, ${user}! 👋`);
  },
};
