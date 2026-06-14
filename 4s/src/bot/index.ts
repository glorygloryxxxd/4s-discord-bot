import {
  Client,
  GatewayIntentBits,
  Partials,
  Collection,
} from "discord.js";
import { logger } from "../lib/logger.js";
import { deployCommands } from "./deploy-commands.js";
import { registerReadyEvent } from "./events/ready.js";
import { registerInteractionCreateEvent } from "./events/interactionCreate.js";
import { registerGuildMemberAddEvent } from "./events/guildMemberAdd.js";
import { registerGuildMemberRemoveEvent } from "./events/guildMemberRemove.js";
import { registerMessageDeleteEvent } from "./events/messageDelete.js";
import { registerMessageUpdateEvent } from "./events/messageUpdate.js";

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

const commandModules = [
  ping, kick, ban, unban, warn, warnings, mute, unmute, purge, userinfo, serverinfo, verify,
];

export async function startBot() {
  const token = process.env["DISCORD_TOKEN"];
  if (!token) {
    logger.warn("DISCORD_TOKEN not set — bot will not start");
    return;
  }

  await deployCommands();

  const client = new Client({
    intents: [
      GatewayIntentBits.Guilds,
      GatewayIntentBits.GuildMembers,
      GatewayIntentBits.GuildMessages,
      GatewayIntentBits.MessageContent,
      GatewayIntentBits.GuildModeration,
    ],
    partials: [Partials.Message, Partials.Channel, Partials.GuildMember],
  });

  const commands = new Collection<string, { execute: (i: any) => Promise<void> }>();
  for (const mod of commandModules) {
    commands.set(mod.data.name, { execute: mod.execute });
  }

  registerReadyEvent(client);
  registerInteractionCreateEvent(client, commands);
  registerGuildMemberAddEvent(client);
  registerGuildMemberRemoveEvent(client);
  registerMessageDeleteEvent(client);
  registerMessageUpdateEvent(client);

  await client.login(token);
}
