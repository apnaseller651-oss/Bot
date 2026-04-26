/*CMD
  command: /ban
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

/* Command: /ban */

var admin_id = 7796505947; 
if (chat.chatid != admin_id) { return; }

if (!params) {
  Bot.sendMessage("❌ <b>Usage:</b> /ban UserID\nExample: <code>/ban 123456789</code>", {parse_mode: "HTML"});
  return;
}

var targetId = params.trim();

// 1. Set the Ban Property
Bot.setProperty("user_status_" + targetId, "Banned", "string");

// 2. Notify Admin
Bot.sendMessage("🚫 <b>User Banned!</b>\n\n🆔 <b>ID:</b> <code>" + targetId + "</code>\nThis user can no longer use the bot.", {parse_mode: "HTML"});

// 3. Notify User
try {
  Api.sendMessage({
    chat_id: targetId,
    text: "⚠️ <b>ACCOUNT BANNED</b>\n━━━━━━━━━━━━━━\nYou have been permanently banned from using the <b>MR SELLER</b> bot by the Administrator.\n\n<i>If you believe this is a mistake, please contact support.</i>",
    parse_mode: "HTML"
  });
} catch (e) {
  // Ignore error if the user has blocked the bot
}

