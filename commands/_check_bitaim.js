/*CMD
  command: /check_bitaim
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

/* Command: /check_bitaim */

var admin_id = 7796505947;
if (chat.chatid != admin_id) { return; }

var listJSON = Bot.getProperty("bitaim_active_users");

// Handle empty or missing list
if (!listJSON || listJSON == "[]" || listJSON == "null") {
  Bot.sendMessage("📂 <b>Bitaim User List</b>\nNo active users found.");
  return;
}

try {
  var users = JSON.parse(listJSON);
  var msg = "👥 <b>Active Bitaim Users (" + users.length + ")</b>\n" +
            "<i>(List clears when you reset the account)</i>\n" +
            "━━━━━━━━━━━━━━\n\n";

  for (var i = 0; i < users.length; i++) {
    msg += "👤 <b>" + users[i].name + "</b>\n" +
           "📱 <b>Device:</b> " + users[i].device + "\n" +
           "🆔 <code>" + users[i].id + "</code>\n" +
           "📅 " + users[i].date + "\n" +
           "------------------\n";
  }

  Bot.sendMessage(msg, {parse_mode: "HTML"});

} catch (e) {
  Bot.sendMessage("⚠️ List Error. Resetting...");
  Bot.setProperty("bitaim_active_users", "[]", "string");
}
