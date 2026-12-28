import { EmbedBuilder, MessageFlags, SlashCommandBuilder } from "discord.js";

export default {
  data: new SlashCommandBuilder().setName("serverinfo").setDescription("Show information about this server"),

  async execute(interaction) {
    const guild = interaction.guild;

    if (!guild) {
      await interaction.reply({
        content: "This command can only be used in a server.",
        flags: MessageFlags.Ephemeral,
      });
      return;
    }

    const embed = new EmbedBuilder()
      .setTitle(guild.name)
      .setThumbnail(guild.iconURL({ size: 128 }))
      .addFields(
        { name: "Members", value: String(guild.memberCount), inline: true },
        { name: "Owner", value: `<@${guild.ownerId}>`, inline: true },
        { name: "Created", value: `<t:${Math.floor(guild.createdTimestamp / 1000)}:D>`, inline: true }
      )
      .setColor(0x6c63ff);

    await interaction.reply({ embeds: [embed] });
  },
};
