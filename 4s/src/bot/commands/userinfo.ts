import {
  SlashCommandBuilder,
  ChatInputCommandInteraction,
  EmbedBuilder,
  GuildMember,
} from "discord.js";

export const data = new SlashCommandBuilder()
  .setName("userinfo")
  .setDescription("Get information about a user")
  .addUserOption((option) =>
    option.setName("user").setDescription("The user to look up (defaults to yourself)"),
  );

export async function execute(interaction: ChatInputCommandInteraction) {
  if (!interaction.guild) {
    await interaction.reply({ content: "This command can only be used in a server.", ephemeral: true });
    return;
  }

  const target = (interaction.options.getMember("user") as GuildMember | null) ??
    (interaction.member as GuildMember);

  const roles = target.roles.cache
    .filter((r) => r.id !== interaction.guild!.id)
    .map((r) => r.toString())
    .join(", ") || "None";

  const embed = new EmbedBuilder()
    .setTitle(target.user.tag)
    .setThumbnail(target.user.displayAvatarURL())
    .setColor(target.displayHexColor === "#000000" ? 0x5865f2 : parseInt(target.displayHexColor.replace("#", ""), 16))
    .addFields(
      { name: "User ID", value: target.id, inline: true },
      { name: "Nickname", value: target.nickname ?? "None", inline: true },
      {
        name: "Account Created",
        value: `<t:${Math.floor(target.user.createdTimestamp / 1000)}:R>`,
        inline: true,
      },
      {
        name: "Joined Server",
        value: target.joinedTimestamp
          ? `<t:${Math.floor(target.joinedTimestamp / 1000)}:R>`
          : "Unknown",
        inline: true,
      },
      { name: "Bot", value: target.user.bot ? "Yes" : "No", inline: true },
      { name: "Roles", value: roles },
    )
    .setFooter({ text: `Requested by ${interaction.user.tag}` })
    .setTimestamp();

  await interaction.reply({ embeds: [embed] });
}
