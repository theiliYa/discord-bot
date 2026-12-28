import { EmbedBuilder, SlashCommandBuilder } from "discord.js";

export default {
  data: new SlashCommandBuilder().setName("help").setDescription("List all available commands"),

  async execute(interaction) {
    const commands = interaction.client.commands ?? new Map();

    const lines = [...commands.values()].map((command) => {
      const json = command.data.toJSON();
      const options = (json.options ?? [])
        .map((option) => (option.required ? `<${option.name}>` : `[${option.name}]`))
        .join(" ");
      return `**/${json.name}${options ? " " + options : ""}** — ${json.description}`;
    });

    const embed = new EmbedBuilder()
      .setTitle("Commands")
      .setDescription(lines.join("\n"))
      .setColor(0x6c63ff);

    await interaction.reply({ embeds: [embed] });
  },
};
