import {
  SlashCommandBuilder,
  ChatInputCommandInteraction,
  PermissionFlagsBits,
} from "discord.js";

export const data = new SlashCommandBuilder()
  .setName("unban")
  .setDescription("Unban a user by their ID")
  .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers)
  .addStringOption((option) =>
    option.setName("user_id").setDescription("The user ID to unban").setRequired(true),
  )
  .addStringOption((option) =>
    option.setName("reason").setDescription("Reason for the unban"),
  );

export async function execute(interaction: ChatInputCommandInteraction) {
  if (!interaction.guild) {
    await interaction.reply({ content: "This command can only be used in a server.", ephemeral: true });
    return;
  }

  const userId = interaction.options.getString("user_id", true);
  const reason = interaction.options.getString("reason") ?? "No reason provided";

  try {
    const ban = await interaction.guild.bans.fetch(userId);
    await interaction.guild.members.unban(userId, reason);
    await interaction.reply(`Unbanned **${ban.user.tag}** | Reason: ${reason}`);
  } catch {
    await interaction.reply({ content: "Could not find a ban for that user ID.", ephemeral: true });
  }
}
