
const config = {
  name: "RANZZ BOT",
  version: "1.0.0",
  owner: "RANZZ",
  prefix: "/"
};

const menu = `
╭━━━「 🤖 RANZZ BOT 」━━━
┃
┃ 👋 Halo! Selamat datang.
┃
┃ /menu  - Daftar menu
┃ /ai    - AI Assistant
┃ /game  - Gaming info
┃ /tools - Tools
┃ /info  - Informasi bot
┃
╰━━━━━━━━━━━━━━━━━━
`;

function handleMessage(message) {
  const command = message.trim().toLowerCase();

  switch (command) {
    case "/menu":
      return menu;

    case "/ai":
      return "🤖 Fitur AI RANZZ sedang disiapkan!";

    case "/game":
      return "🎮 Selamat datang di Gaming Info!";

    case "/tools":
      return "🛠️ Fitur tools sedang disiapkan!";

    case "/info":
      return `Nama: ${config.name}\nVersi: ${config.version}`;

    default:
      return "Pesan belum dikenali. Ketik /menu untuk melihat fitur.";
  }
}

console.log("RANZZ BOT berhasil dimuat!");
console.log(handleMessage("/menu"));
