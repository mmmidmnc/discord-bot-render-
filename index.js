const { Client, GatewayIntentBits } = require("discord.js");
const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent] });

const TOKEN = "MTQzNDUyNDM4OTM5OTA2ODY5Mg.GVnepk.Cyj4O4Ns1He-J6y8MiU6KQUaKZUcefUpPxC5Sw";
const CHANNEL_ID = "1434453693129949265"; 

// ตั้งค่าพื้นฐานเวลา
let startTime = new Date("2025-01-01T00:00:00Z"); // วันเริ่มในโรล
let rpTime = new Date(startTime);
const ratio = 2; // 1 วันจริง = 2 วันโรล → เวลาเร็วขึ้น 2 เท่า

function updateRPTime() {
  const now = new Date();
  const elapsed = now - startTime; // ความต่างเวลาในโลกจริง (ms)
  const rpElapsed = elapsed * ratio;
  rpTime = new Date(startTime.getTime() + rpElapsed);
  return rpTime;
}

async function postTime() {
  const channel = await client.channels.fetch(CHANNEL_ID);
  const current = updateRPTime();
  const formatted = current.toLocaleString("th-TH", { timeZone: "Asia/Bangkok" });
  await channel.send(`🕰️ ตอนนี้คือเวลาโรล: ${formatted}`);
}

client.on("messageCreate", message => {
  if (message.author.bot) return;

  // คำสั่งดูเวลาในโลกโรล
  if (message.content === "!เวลา") {
    const current = updateRPTime();
    const formatted = current.toLocaleString("th-TH", { timeZone: "Asia/Bangkok" });
    message.reply(`🕰️ ตอนนี้คือเวลาโรล: ${formatted}`);
  }

  // คำสั่งรีเซ็ตเวลาโรล (สำหรับแอดมิน)
  if (message.content === "!รีเซ็ตเวลา" && message.member.permissions.has("Administrator")) {
    startTime = new Date(); // ตั้งเวลาเริ่มใหม่เป็นตอนนี้
    message.reply("🔄 รีเซ็ตเวลาโรลเพลย์แล้ว!");
  }
});

client.once("ready", () => {
  console.log(`✅ บอทออนไลน์ในชื่อ ${client.user.tag}`);
  // ส่งข้อความทุก 1 ชั่วโมงจริง (3600000 มิลลิวินาที)
  setInterval(postTime, 3600000);
}); 

client.login(TOKEN);
