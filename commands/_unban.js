/*CMD
  command: /unban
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

/* Command: /unban */

var admin_id = 7796505947; 
if (chat.chatid != admin_id) { return; }

if (!params) {
  Bot.sendMessage("❌ <b>Usage:</b> /unban UserID\nExample: <code>/unban 123456789</code>", {parse_mode: "HTML"});
  return;
}

var targetId = params.trim();

// 1. Remove the Ban Property
Bot.setProperty("user_status_" + targetId, "Active", "string");

// 2. Notify Admin
Bot.sendMessage("✅ <b>User Unbanned!</b>\n\n🆔 <b>ID:</b> <code>" + targetId + "</code>\nThis user can now use the bot again.", {parse_mode: "HTML"});

// 3. Notify User
try {
  Api.sendMessage({
    chat_id: targetId,
    text: "✅ <b>ACCOUNT RESTORED</b>\n━━━━━━━━━━━━━━\nYour access to the <b>MR SELLER</b> bot has been restored by the Administrator. You can now use the shop again!\n\n👇 <i>Click below to open the menu:</i>",
    reply_markup: { inline_keyboard: [[ { text: "🛍️ Open Shop", callback_data: "/start" } ]] },
    parse_mode: "HTML"
  });
} catch (e) {
  // Ignore error if the user has blocked the bot
}

