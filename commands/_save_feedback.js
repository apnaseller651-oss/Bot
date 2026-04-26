/*CMD
  command: /save_feedback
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

/* Command: /save_feedback */

var admin_id = 7796505947; // ✅ Your Real ID

// 1. Validate Input
if (!message || message.length < 5) {
  Bot.sendMessage("❌ <b>Error:</b> Message too short. Please try again with more details.");
  return;
}

// 2. Notify Admin
// We include the UserID so you can reply or ban if they are rude
Api.sendMessage({
  chat_id: admin_id,
  text: "📩 <b>NEW FEEDBACK RECEIVED</b>\n" +
        "━━━━━━━━━━━━━━\n" +
        "👤 <b>User:</b> " + user.first_name + " (ID: <code>" + chat.chatid + "</code>)\n" +
        "📝 <b>Message:</b>\n" +
        "<i>" + message + "</i>\n" +
        "━━━━━━━━━━━━━━\n" +
        "🕒 <i>Received just now</i>",
  parse_mode: "HTML"
});

// 3. Confirm to User
Bot.sendMessage("✅ <b>Feedback Sent!</b>\n" +
                "━━━━━━━━━━━━━━\n" +
                "Thank you for helping us improve <b>MR SELLER</b>.\n" +
                "Your message has been delivered to the Admin directly.", 
                {parse_mode: "HTML"});

