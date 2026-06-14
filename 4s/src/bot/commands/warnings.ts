import {
  SlashCommandBuilder,
  ChatInputCommandInteraction,
  EmbedBuilder,
  PermissionFlagsBits,
  GuildMember,
} from "discord.js";
import { getWarnings, clearWarnings } from "../lib/warnings.js";

export const data = new SlashCommandBuilder()
  .setName("warnings")
  .setDescription("View or clear warnings for a user")
  .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers)
  .addSubcommand((sub) =>
    sub
      .setName("list")
      .setDescription("List warnings for a user")
      .addUserOption((o) =>
        o.setName("user").setDescription("User to check").setRequired(true),
      ),
  )
  .addSubcommand((sub) =>
    sub
      .setName("clear")
      .setDescription("Clear all warnings for a user")
      .addUserOption((o) =>
        o.setName("user").setDescription("User to clear").setRequired(true),
      ),
  );

export async function execute(interaction: ChatInputCommandInteraction) {
  if (!interaction.guild) {
    await interaction.reply({ content: "This command can only be used in a server.", ephemeral: true });
    return;
  }

  const sub = interaction.options.getSubcommand();
  const target = interaction.options.getMember("user") as GuildMember | null;

  if (!target) {
    await interaction.reply({ content: "User not found.", ephemeral: true });
    return;
  }

  if (sub === "list") {
    const warnings = getWarnings(interaction.guild.id, target.id);

    if (warnings.length === 0) {
      await interaction.reply(`**${target.user.tag}** has no warnings.`);
      return;
    }

    const embed = new EmbedBuilder()
      .setTitle(`Warnings for ${target.user.tag}`)
      .setColor(0xf59e0b)
      .setDescription(
        warnings
          .map(
            (w, i) =>
              `**#${i + 1}** — ${w.reason}\nBy <@${w.moderatorId}> on ${new Date(w.timestamp).toUTCString()}`,
          )
          .join("\n\n"),
      );

    await interaction.reply({ embeds: [embed] });
  } else if (sub === "clear") {
    clearWarnings(interaction.guild.id, target.id);
    await interaction.reply(`Cleared all warnings for **${target.user.tag}**.`);
  }
}
