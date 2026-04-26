/*CMD
  command: /maintenance
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

/* Command: /maintenance */

var admin_id = 7796505947; 
if (chat.chatid != admin_id) { return; }

var currentStatus = Bot.getProperty("maintenance_mode");

if (currentStatus == "ON") {
  Bot.setProperty("maintenance_mode", "OFF", "string");
  Bot.sendMessage("🟢 <b>SYSTEM ONLINE</b>\n" +
                  "━━━━━━━━━━━━━━\n" +
                  "✅ Maintenance mode is now <b>OFF</b>.\n" +
                  "🌍 The shop is fully open and users can make purchases.", {parse_mode: "HTML"});
} else {
  Bot.setProperty("maintenance_mode", "ON", "string");
  Bot.sendMessage("🔴 <b>SYSTEM OFFLINE (MAINTENANCE)</b>\n" +
                  "━━━━━━━━━━━━━━\n" +
                  "🚧 The bot is now <b>LOCKED</b>.\n" +
                  "🚫 Regular users will see a maintenance screen.\n" +
                  "👑 <i>You (Admin) bypass this lock automatically.</i>", {parse_mode: "HTML"});
}

