import { EmbedBuilder, SlashCommandBuilder } from "discord.js";

export default {
  data: new SlashCommandBuilder()
    .setName("userinfo")
    .setDescription("Show information about a user")
    .addUserOption((option) =>
      option.setName("user").setDescription("The user to look up (default: you)").setRequired(false)
    ),

  async execute(interaction) {
    const user = interaction.options.getUser("user") ?? interaction.user;
    const member = interaction.options.getMember("user") ?? interaction.member;

    const embed = new EmbedBuilder()
      .setTitle(user.username)
      .setThumbnail(user.displayAvatarURL({ size: 128 }))
      .addFields(
        { name: "User ID", value: user.id, inline: true },
        {
          name: "Account created",
          value: `<t:${Math.floor(user.createdTimestamp / 1000)}:D>`,
          inline: true,
        }
      )
      .setColor(0x6c63ff);

    if (member && member.joinedTimestamp) {
      embed.addFields({
        name: "Joined server",
        value: `<t:${Math.floor(member.joinedTimestamp / 1000)}:D>`,
        inline: true,
      });
    }

    await interaction.reply({ embeds: [embed] });
  },
};
