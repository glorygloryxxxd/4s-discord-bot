import {
  SlashCommandBuilder,
  ChatInputCommandInteraction,
  PermissionFlagsBits,
  TextChannel,
} from "discord.js";

export const data = new SlashCommandBuilder()
  .setName("purge")
  .setDescription("Delete multiple messages at once")
  .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages)
  .addIntegerOption((option) =>
    option
      .setName("amount")
      .setDescription("Number of messages to delete (1-100)")
      .setRequired(true)
      .setMinValue(1)
      .setMaxValue(100),
  );

export async function execute(interaction: ChatInputCommandInteraction) {
  const amount = interaction.options.getInteger("amount", true);
  const channel = interaction.channel as TextChannel;

  if (!channel || !("bulkDelete" in channel)) {
    await interaction.reply({ content: "This command can only be used in text channels.", ephemeral: true });
    return;
  }

  await interaction.deferReply({ ephemeral: true });

  const deleted = await channel.bulkDelete(amount, true);
  await interaction.editReply(`Deleted ${deleted.size} message(s).`);
}
