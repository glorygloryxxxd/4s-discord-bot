import { Client, Events, EmbedBuilder, Message, PartialMessage } from "discord.js";
import { sendLog } from "../lib/logChannel.js";

export function registerMessageDeleteEvent(client: Client) {
  client.on(Events.MessageDelete, async (message: Message | PartialMessage) => {
    if (!message.guild || message.author?.bot) return;

    const embed = new EmbedBuilder()
      .setTitle("Message Deleted")
      .setColor(0xfee75c)
      .addFields(
        { name: "Author", value: message.author ? `${message.author.tag} (${message.author.id})` : "Unknown", inline: true },
        { name: "Channel", value: `<#${message.channelId}>`, inline: true },
        { name: "Content", value: message.content?.slice(0, 1024) || "*(empty or not cached)*" },
      )
      .setTimestamp();

    await sendLog(client, message.guild.id, embed);
  });
}
