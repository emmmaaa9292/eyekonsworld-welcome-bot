
const {
  Client,
  GatewayIntentBits,
  EmbedBuilder,
  ActivityType,
  Events
} = require("discord.js");

// Create the bot
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers
  ]
});

// When the bot starts
client.once(Events.ClientReady, (bot) => {
  console.log(`Logged in as ${bot.user.tag}`);

  // Required free-host branding
  bot.user.setActivity("Hosted by host.cogitdev.net", {
    type: ActivityType.Playing
  });
});

// When somebody joins the server
client.on(Events.GuildMemberAdd, async (member) => {
  try {
    const channel = await member.guild.channels.fetch(
      process.env.WELCOME_CHANNEL_ID
    );

    if (!channel || !channel.isTextBased()) {
      console.log("Welcome channel not found.");
      return;
    }

    const rulesChannel = process.env.RULES_CHANNEL_ID;

    const rulesText = rulesChannel
      ? `<#${rulesChannel}>`
      : "#rules";

    const gif = process.env.WELCOME_GIF_URL;

    const embed = new EmbedBuilder()
      .setColor("#D8B4F8")
      .setTitle("Welcome to EYEKONSWORLD!")
      .setDescription(
        `Hey **${member.user.username}**! ` +
        `This is the Discord server for the amazing KATSEYE community. ` +
        `Don't forget to check out our rules in ${rulesText} ` +
        `and explore the server!`
      )
      .setFooter({
        text: `Member #${member.guild.memberCount}`
      })
      .setTimestamp();

    // Add a thumbnail if a GIF URL is configured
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

// Connect to Discord
client.login(process.env.DISCORD_TOKEN);
