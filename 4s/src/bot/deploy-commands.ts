import { REST, Routes } from "discord.js";
import { logger } from "../lib/logger.js";
import * as ping from "./commands/ping.js";
import * as kick from "./commands/kick.js";
import * as ban from "./commands/ban.js";
import * as unban from "./commands/unban.js";
import * as warn from "./commands/warn.js";
import * as warnings from "./commands/warnings.js";
import * as mute from "./commands/mute.js";
import * as unmute from "./commands/unmute.js";
import * as purge from "./commands/purge.js";
import * as userinfo from "./commands/userinfo.js";
import * as serverinfo from "./commands/serverinfo.js";
import * as verify from "./commands/verify.js";

const commands = [
  ping, kick, ban, unban, warn, warnings, mute, unmute, purge, userinfo, serverinfo, verify,
].map((c) => c.data.toJSON());

export async function deployCommands() {
  const token = process.env["DISCORD_TOKEN"];
  const clientId = process.env["DISCORD_CLIENT_ID"];
  const guildId = process.env["DISCORD_GUILD_ID"];

  if (!token || !clientId || !guildId) {
    logger.error("Missing DISCORD_TOKEN, DISCORD_CLIENT_ID, or DISCORD_GUILD_ID");
    return;
  }

  const rest = new REST().setToken(token);

  try {
    logger.info({ count: commands.length }, "Registering slash commands");
    await rest.put(Routes.applicationGuildCommands(clientId, guildId), { body: commands });
    logger.info("Slash commands registered");
  } catch (err) {
    logger.error({ err }, "Failed to register slash commands");
  }
}
