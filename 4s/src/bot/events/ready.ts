import { Client, Events } from "discord.js";
import { logger } from "../../lib/logger.js";

export function registerReadyEvent(client: Client) {
  client.once(Events.ClientReady, (c) => {
    logger.info({ tag: c.user.tag }, "Bot is online");
  });
}
