import {
  SlashCommandBuilder,
  ChatInputCommandInteraction,
  PermissionFlagsBits,
  GuildMember,
} from "discord.js";

const VERIFIED_ROLE_NAME = "Verified";

export const data = new SlashCommandBuilder()
  .setName("verify")
  .setDescription("Verify a member and grant them the Verified role")
  .setDefaultMemberPermissions(PermissionFlagsBits.ManageRoles)
  .addUserOption((option) =>
    option.setName("user").setDescription("The user to verify").setRequired(true),
  );

export async function execute(interaction: ChatInputCommandInteraction) {
  if (!interaction.guild) {
    await interaction.reply({ content: "This command can only be used in a server.", ephemeral: true });
    return;
  }

  const target = interaction.options.getMember("user") as GuildMember | null;

  if (!target) {
    await interaction.reply({ content: "User not found.", ephemeral: true });
    return;
  }

  let role = interaction.guild.roles.cache.find((r) => r.name === VERIFIED_ROLE_NAME);

  if (!role) {
    try {
      role = await interaction.guild.roles.create({
        name: VERIFIED_ROLE_NAME,
        color: 0x57f287,
        reason: "Auto-created by bot for verification",
      });
    } catch {
      await interaction.reply({
        content: `Could not find or create a "${VERIFIED_ROLE_NAME}" role. Make sure I have Manage Roles permission.`,
        ephemeral: true,
      });
      return;
    }
  }

  if (target.roles.cache.has(role.id)) {
    await interaction.reply({ content: `**${target.user.tag}** is already verified.`, ephemeral: true });
    return;
  }

  await target.roles.add(role, `Verified by ${interaction.user.tag}`);
  await interaction.reply(`Verified **${target.user.tag}** and granted the ${VERIFIED_ROLE_NAME} role.`);
}
