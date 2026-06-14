import {
  SlashCommandBuilder,
  ChatInputCommandInteraction,
  PermissionFlagsBits,
  GuildMember,
} from "discord.js";
import { addWarning, getWarnings } from "../lib/warnings.js";

export const data = new SlashCommandBuilder()
  .setName("warn")
  .setDescription("Warn a member")
  .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers)
  .addUserOption((option) =>
    option.setName("user").setDescription("The user to warn").setRequired(true),
  )
  .addStringOption((option) =>
    option.setName("reason").setDescription("Reason for the warning").setRequired(true),
  );

export async function execute(interaction: ChatInputCommandInteraction) {
  if (!interaction.guild) {
    await interaction.reply({ content: "This command can only be used in a server.", ephemeral: true });
    return;
  }

  const target = interaction.options.getMember("user") as GuildMember | null;
  const reason = interaction.options.getString("reason", true);

  if (!target) {
    await interaction.reply({ content: "User not found.", ephemeral: true });
    return;
  }

  if (target.id === interaction.user.id) {
    await interaction.reply({ content: "You cannot warn yourself.", ephemeral: true });
    return;
  }

  addWarning(interaction.guild.id, target.id, interaction.user.id, reason);
  const warnings = getWarnings(interaction.guild.id, target.id);

  await interaction.reply(
    `Warned **${target.user.tag}** | Reason: ${reason}\nThis user now has **${warnings.length}** warning(s).`,
  );

  try {
    await target.send(
      `You have been warned in **${interaction.guild.name}**.\nReason: ${reason}\nYou now have ${warnings.length} warning(s).`,
    );
  } catch {
    // DMs may be closed
  }
}
