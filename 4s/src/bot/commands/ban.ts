import {
  SlashCommandBuilder,
  ChatInputCommandInteraction,
  PermissionFlagsBits,
  GuildMember,
} from "discord.js";

export const data = new SlashCommandBuilder()
  .setName("ban")
  .setDescription("Ban a member from the server")
  .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers)
  .addUserOption((option) =>
    option.setName("user").setDescription("The user to ban").setRequired(true),
  )
  .addStringOption((option) =>
    option.setName("reason").setDescription("Reason for the ban"),
  )
  .addIntegerOption((option) =>
    option
      .setName("delete_days")
      .setDescription("Number of days of messages to delete (0-7)")
      .setMinValue(0)
      .setMaxValue(7),
  );

export async function execute(interaction: ChatInputCommandInteraction) {
  if (!interaction.guild) {
    await interaction.reply({
      content: "This command can only be used in a server.",
      ephemeral: true,
    });
    return;
  }

  const target = interaction.options.getMember("user") as GuildMember | null;
  const reason =
    interaction.options.getString("reason") ?? "No reason provided";
  const deleteDays = interaction.options.getInteger("delete_days") ?? 0;

  if (!target) {
    await interaction.reply({ content: "User not found.", ephemeral: true });
    return;
  }

  if (!target.bannable) {
    await interaction.reply({
      content: "I cannot ban this user. They may have a higher role than me.",
      ephemeral: true,
    });
    return;
  }

  if (target.id === interaction.user.id) {
    await interaction.reply({
      content: "You cannot ban yourself.",
      ephemeral: true,
    });
    return;
  }

  await target.ban({ reason, deleteMessageSeconds: deleteDays * 86400 });
  await interaction.reply(`Banned **${target.user.tag}** | Reason: ${reason}`);
}
