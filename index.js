require("dotenv").config({
  path: "/home/container/.env"
});

const {
  Client,
  GatewayIntentBits,
  EmbedBuilder,
  ActivityType,
  Events
} = require("discord.js");

const token = process.env.DISCORD_TOKEN;

if (!token) {
  console.error("ERROR: DISCORD_TOKEN is missing!");
  process.exit(1);
}
console.log("DISCORD_TOKEN detected:", !!process.env.DISCORD_TOKEN);
console.log("TOKEN-related variables:", Object.keys(process.env).filter(k => k.toUpperCase().includes("TOKEN")));
console.log("Environment check:", {
  tokenExists: Boolean(process.env.DISCORD_TOKEN),
  variableNames: Object.keys(process.env).filter(
    key => key.includes("TOKEN")
  )
});

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers
  ]
});

// Bot startup
client.once(Events.ClientReady, (bot) => {
  console.log(`Logged in as ${bot.user.tag}`);

  bot.user.setActivity("Hosted by host.cogitdev.net", {
    type: ActivityType.Playing
  });

  console.log("EYEKONSWORLD welcome bot is online!");
});

// Welcome new members
client.on(Events.GuildMemberAdd, async (member) => {
  try {
    const channelId = process.env.WELCOME_CHANNEL_ID;

    if (!channelId) {
      console.error("WELCOME_CHANNEL_ID is missing!");
      return;
    }

    const channel = await member.guild.channels.fetch(channelId);

    if (!channel || !channel.isTextBased()) {
      console.error("Welcome channel not found!");
      return;
    }

    const rulesChannel = process.env.RULES_CHANNEL_ID;
    const rulesText = rulesChannel ? `<#${rulesChannel}>` : "#rules";
    const gif = process.env.WELCOME_GIF_URL;

    const embed = new EmbedBuilder()
      .setColor("#D8B4F8")
      .setTitle("Welcome to EYEKONSWORLD!")
      .setDescription(
        `Hey **${member.user.username}**! ` +
        "This is the Discord server for the amazing KATSEYE community. " +
        `Don't forget to check out our rules in ${rulesText} ` +
        "and explore the server!"
      )
      .setFooter({
        text: `Member #${member.guild.memberCount}`
      })
      .setTimestamp();

    if (gif) {
      embed.setThumbnail(gif);
    }

    await channel.send({
      content: `${member}`,
      embeds: [embed]
    });

    console.log(`Welcomed ${member.user.tag}`);

  } catch (error) {
    console.error("Welcome message error:", error);
  }
});

// Login
client.login(token).catch((error) => {
  console.error("Discord login failed:", error.message);
});
