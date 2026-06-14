import { Client, TextChannel, EmbedBuilder } from "discord.js";
import { logger } from "../../lib/logger.js";

const LOG_CHANNEL_NAME = "mod-logs";

export async function sendLog(client: Client, guildId: string, embed: EmbedBuilder) {
  try {
    const guild = client.guilds.cache.get(guildId);
    if (!guild) return;

    const channel = guild.channels.cache.find(
      (c) => c.name === LOG_CHANNEL_NAME && c.isTextBased(),
    ) as TextChannel | undefined;

    if (!channel) return;

    await channel.send({ embeds: [embed] });
  } catch (err) {
    logger.warn({ err }, "Failed to send mod log");
  }
}
