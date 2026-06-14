import { Client, Events, ChatInputCommandInteraction, Collection } from "discord.js";
import { logger } from "../../lib/logger.js";

interface Command {
  execute: (interaction: ChatInputCommandInteraction) => Promise<void>;
}

export function registerInteractionCreateEvent(client: Client, commands: Collection<string, Command>) {
  client.on(Events.InteractionCreate, async (interaction) => {
    if (!interaction.isChatInputCommand()) return;

    const command = commands.get(interaction.commandName);
    if (!command) return;

    try {
      await command.execute(interaction);
    } catch (err) {
      logger.error({ err, command: interaction.commandName }, "Command execution failed");
      const msg = { content: "An error occurred while running this command.", ephemeral: true };
      if (interaction.replied || interaction.deferred) {
        await interaction.followUp(msg);
      } else {
        await interaction.reply(msg);
      }
    }
  });
}
