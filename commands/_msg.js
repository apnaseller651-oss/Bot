/*CMD
  command: /msg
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

/* Command: /msg */

var admin_id = 7796505947; 
if (chat.chatid != admin_id) { return; } // Security check

if (!params) {
  Bot.sendMessage("❌ <b>Incorrect Format</b>\n\n<b>Usage:</b> <code>/msg [UserID] [Your Message]</code>\n<i>Example:</i> <code>/msg 123456789 Hello, here is your replacement key!</code>", {parse_mode: "HTML"});
  return;
}

// 1. Separate the User ID from the Message
var args = params.split(" ");
var targetId = args[0].trim();
var textMessage = params.replace(targetId, "").trim();

if (!textMessage) {
  Bot.sendMessage("❌ <b>Missing Message</b>\nYou entered the ID, but forgot to type the message!", {parse_mode: "HTML"});
  return;
}

// 2. Send the Message safely directly from the Bot
try {
  Api.sendMessage({
    chat_id: targetId,
    text: textMessage,
    parse_mode: "HTML"
  });
  
  // 3. Send Success Receipt to Admin
  Bot.sendMessage("✅ <b>Message Sent Successfully!</b>\n" +
                  "━━━━━━━━━━━━━━\n" +
                  "👤 <b>Target ID:</b> <code>" + targetId + "</code>\n" +
                  "📝 <b>Message Sent:</b>\n" + textMessage, {parse_mode: "HTML"});
} catch (e) {
  Bot.sendMessage("❌ <b>Delivery Failed</b>\nThe user might have blocked the bot, or the ID is incorrect.", {parse_mode: "HTML"});
}

