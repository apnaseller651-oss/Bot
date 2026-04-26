/*CMD
  command: /send_reply
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

/* Command: /send_reply */

var admin_id = 7796505947;
var targetId = Bot.getProperty("admin_chatting_with");

if (!targetId) {
  Bot.sendMessage("❌ <b>Error:</b> No active chat found.");
  return;
}

// 1. Send your message to the User
try {
  Api.sendMessage({
    chat_id: targetId,
    text: "👨‍💻 <b>Support Response</b>\n" +
          "━━━━━━━━━━━━━━\n" +
          message, // The text you just typed
    parse_mode: "HTML"
  });

  // 2. Confirm to You
  Bot.sendMessage("✅ <b>Reply Sent!</b>\n" +
                  "📤 To: " + targetId + "\n" +
                  "📝 Msg: " + message);

} catch (e) {
  Bot.sendMessage("⚠️ <b>Failed!</b>\nUser has blocked the bot.");
}

// 3. Clear the session
Bot.setProperty("admin_chatting_with", null);

