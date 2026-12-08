/* ============================================================
   LITTLE SMP REBORN - EDIT THIS FILE TO CHANGE THE WEBSITE
   Save the file, then upload it again (or save it on GitHub).
   - Rules: change the lines under "rules"
   - Lands: add or delete a line under "lands"
   - Countries, IP, version, Discord link: all near the top
   Keep the quotes "" and commas , exactly as they are.
   ============================================================ */
const SITE = {
  name: "Little SMP Reborn",
  tagline: "A new SMP based on the original Little SMP, revamped with new concepts and rules.",
  ip: "littlesmp.joinmc.world",
  version: "Version 26.3",
  discord: "https://discord.gg/yfdP3Z6sAA",
  about: "Little SMP Reborn is a brand new SMP based on the original Little SMP, now revamped with new concepts and new rules. It is a survival multiplayer server built around a close community: friends building, exploring and causing a little chaos together.",
  features: [
    { title: "Based on Little SMP", text: "The original Little SMP, rebuilt with new concepts and new rules." },
    { title: "Survival first", text: "Vanilla-style survival with a fresh world and a shared spawn town." },
    { title: "Friendly community", text: "Small player count, active members and a welcoming chat." },
    { title: "Build together", text: "Team projects, community builds and seasonal events." }
  ],
  // Add, remove or change countries here. "flag" can be any emoji. "players" is optional.
  countries: [
    { flag: "🏰", name: "Alicilia" },
    { flag: "⛰️", name: "Antirelan" },
    { flag: "🛡️", name: "The Bastion" }
  ],
  steps: [
    "Join our <a href=\"https://discord.gg/yfdP3Z6sAA\"><b>Discord</b></a> and ask to be whitelisted with your Minecraft username.",
    "Once you are whitelisted, open Minecraft and pick <b>Multiplayer</b>.",
    "Choose <b>Add Server</b> and paste the server IP.",
    "Click <b>Join Server</b> and say hi in chat."
  ],
  // LANDS: add or delete a line when a land is created or disbanded.
  // Format: { name: "Land name", leader: "Leader name", country: "Country (optional)", note: "Short note (optional)" },
  lands: [
  ],
  // Rules change often: edit, add or remove lines here. Each rule is [title, optional details].
  rules: [
    { title: "Server rules", items: [
      ["No cheating", "No mods, clients or websites (such as seedfinder) that alter your gameplay to give you an advantage. Unsure what counts as a cheat? Ask in the questions channel on Discord."],
      ["Listen to staff", "Our staff team knows the rules very well, so what they say is final. If you think they are being unfair, contact LiL A."],
      ["No ban evading", "Using a separate account to play while you are supposed to be banned is not allowed."],
      ["Keep chat civil and safe", "Like the Discord rules: no slurs or harmful messages."]
    ]},
    { title: "Land rules", items: [
      ["At least 3 citizens", "You need at least 3 citizens to create a land."],
      ["A leader to contact", "Every land needs an initial leader to talk to about land matters. If the land is communism related, a representative marked as the leader works."],
      ["Stay close together", "Lands must be relatively close to one another, no more than 10K blocks away from other lands."],
      ["Appropriate, short names", "Land names must be appropriate and 1 to 2 words long."],
      ["Stay active", "If no players from a land join within 14 days of its last activity without a reason, the land will be disbanded."],
      ["Create lands with a ticket", "Lands must be created using a ticket in the support-tickets channel."],
      ["Max 15 players", "A land can have up to 15 players. This may change later."]
    ]},
    { title: "PVP rules", items: [
      ["No combat logging"],
      ["No spawn killing"],
      ["Crystal PVP is prohibited"]
    ]},
    { title: "Discord rules", items: [
      ["No slurs or hostility", "Stay civil and kind. If someone is rude to you, do not make the situation worse."],
      ["No spamming"],
      ["No NSFW", "No emojis, GIFs, images or any content that looks unsettling or inappropriate."],
      ["Have common sense", "Do not try to get someone banned or timed out for silly reasons. If you are serious, privately contact a mod or report again."],
      ["Use the assigned channels", "Keep conversation in general chat and questions in the questions channel."],
      ["No leaking personal info"],
      ["Follow the rules and stay updated", "Both the Discord and Minecraft rules change often. Announcements are made whenever a rule is changed, removed or added."]
    ]}
  ]
};
