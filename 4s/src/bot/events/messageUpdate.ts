import { Client, Events, EmbedBuilder, Message, PartialMessage } from "discord.js";
import { sendLog } from "../lib/logChannel.js";

export function registerMessageUpdateEvent(client: Client) {
  client.on(
    Events.MessageUpdate,
    async (oldMessage: Message | PartialMessage, newMessage: Message | PartialMessage) => {
      if (!newMessage.guild || newMessage.author?.bot) return;
      if (oldMessage.content === newMessage.content) return;

      const embed = new EmbedBuilder()
        .setTitle("Message Edited")
        .setColor(0x5865f2)
        .addFields(
          { name: "Author", value: newMessage.author ? `${newMessage.author.tag} (${newMessage.author.id})` : "Unknown", inline: true },
          { name: "Channel", value: `<#${newMessage.channelId}>`, inline: true },
          { name: "Jump to Message", value: newMessage.url, inline: true },
          { name: "Before", value: oldMessage.content?.slice(0, 512) || "*(not cached)*" },
          { name: "After", value: newMessage.content?.slice(0, 512) || "*(empty)*" },
        )
        .setTimestamp();

      await sendLog(client, newMessage.guild.id, embed);
    },
  );
}
