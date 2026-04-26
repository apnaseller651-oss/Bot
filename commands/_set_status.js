/*CMD
  command: /set_status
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

/* Command: /set_status */

var admin_id = 7796505947; 
if (chat.chatid != admin_id) { return; }

if (!params) {
  Bot.sendMessage("❌ <b>Usage:</b> <code>/set_status [UserID] [New Status]</code>\nExample: <code>/set_status 123456789 Checking your payment now...</code>", {parse_mode: "HTML"});
  return;
}

var parts = params.split(" ");
var targetId = parts[0];
var newStatus = params.replace(targetId, "").trim();

// Convert ID to a Number to fix the "User not exist" error
var targetNum = parseInt(targetId);

// Save property using standard BJS format
Bot.setProperty("ticket_status_" + targetNum, newStatus, "string");

try {
  Api.sendMessage({
    chat_id: targetNum,
    text: "🎫 <b>Support Ticket Update</b>\n━━━━━━━━━━━━━━\n👨‍💻 <b>Admin:</b> " + newStatus + "\n\n<i>Reply using /report if you need further help.</i>",
    parse_mode: "HTML"
  });
  Bot.sendMessage("✅ <b>Status sent to " + targetNum + "</b>\nMessage: " + newStatus, {parse_mode: "HTML"});
} catch (e) {
  Bot.sendMessage("⚠️ <b>Failed!</b> User record not found or they blocked the bot.", {parse_mode: "HTML"});
}

