import { Client, Events, EmbedBuilder, GuildMember } from "discord.js";
import { sendLog } from "../lib/logChannel.js";

export function registerGuildMemberAddEvent(client: Client) {
  client.on(Events.GuildMemberAdd, async (member: GuildMember) => {
    const embed = new EmbedBuilder()
      .setTitle("Member Joined")
      .setColor(0x57f287)
      .addFields(
        { name: "User", value: `${member.user.tag} (${member.id})`, inline: true },
        {
          name: "Account Age",
          value: `<t:${Math.floor(member.user.createdTimestamp / 1000)}:R>`,
          inline: true,
        },
        { name: "Member Count", value: member.guild.memberCount.toString(), inline: true },
      )
      .setThumbnail(member.user.displayAvatarURL())
      .setTimestamp();

    await sendLog(client, member.guild.id, embed);
  });
}
