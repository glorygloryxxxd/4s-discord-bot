import { Client, Events, EmbedBuilder, GuildMember, PartialGuildMember } from "discord.js";
import { sendLog } from "../lib/logChannel.js";

export function registerGuildMemberRemoveEvent(client: Client) {
  client.on(Events.GuildMemberRemove, async (member: GuildMember | PartialGuildMember) => {
    const embed = new EmbedBuilder()
      .setTitle("Member Left")
      .setColor(0xed4245)
      .addFields(
        { name: "User", value: `${member.user?.tag ?? "Unknown"} (${member.id})`, inline: true },
      )
      .setTimestamp();

    await sendLog(client, member.guild.id, embed);
  });
}
