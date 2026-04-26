/*CMD
  command: /reset_history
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

/* Command: /reset_history */

var admin_id = 7796505947; 

// 1. Security Check
if (chat.chatid != admin_id) { return; }

// 2. Check Input
if (!params) {
  Bot.sendMessage("❌ <b>Usage:</b> /reset_history UserID", {parse_mode: "HTML"});
  return;
}

var targetId = params.trim();

// 3. WIPE HISTORY SAFELY
// We use a try-catch block so the bot doesn't crash if the user is missing
try {
  Bot.setProperty({
    "name": "purchase_history",
    "value": "[]", 
    "type": "json",
    "user_id": targetId
  });

  Bot.sendMessage("✅ <b>History Cleared!</b>\n\n👤 <b>User:</b> <code>" + targetId + "</code>\n🗑️ Purchase records deleted.", {parse_mode: "HTML"});
  
  // Try to notify the user (might fail if they blocked bot)
  try {
    Api.sendMessage({
      chat_id: targetId,
      text: "🗑️ <b>System Update</b>\n\nYour purchase history has been cleared by the Admin.",
      parse_mode: "HTML"
    });
  } catch (e) {
    // User blocked bot, ignore silently
  }

} catch (err) {
  // THIS CATCHES THE "User not exist" ERROR
  Bot.sendMessage("⚠️ <b>Warning:</b> User <code>" + targetId + "</code> not found in database.\n(They may have never started the bot).", {parse_mode: "HTML"});
}

