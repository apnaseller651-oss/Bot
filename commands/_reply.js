/*CMD
  command: /reply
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

/* Command: /reply */

var admin_id = 7796505947; 

// 🛡️ SECURITY LOCK: CRITICAL FIX
if (chat.chatid != admin_id) { return; }

var targetId = params ? params.trim() : ""; 

if (!targetId) {
  Bot.sendMessage("❌ <b>Error:</b> User ID missing.\n<i>Please click the Reply button on a ticket.</i>", {parse_mode: "HTML"});
  return;
}

// 🔒 SAVE SESSION SAFELY
User.setProperty("admin_reply_target", targetId, "string");

// 🖥️ PROFESSIONAL ADMIN CONSOLE UI
var consoleMsg = "👨‍💻 <b>ADMIN SUPPORT CONSOLE</b>\n" +
                 "━━━━━━━━━━━━━━\n" +
                 "👤 <b>Target User:</b> <code>" + targetId + "</code>\n" +
                 "🟢 <b>System Status:</b> <i>Listening for input...</i>\n\n" +
                 "💡 <b>Tip:</b> You can send text, photos, documents, or videos. The user will receive it perfectly formatted.\n\n" +
                 "👇 <i>Type your response below:</i>";

// ✅ FIXED: Changed 'text' to 'title' so Bots.Business understands it
var buttons = [[ { title: "❌ Cancel Reply", command: "/cancel_reply" } ]];

Bot.sendInlineKeyboard(buttons, consoleMsg, {parse_mode: "HTML"});

// 🎧 ACTIVATE SMART LISTENER
// This tells the bot to route your VERY NEXT message straight to /do_reply_send
Bot.runCommand("/do_reply_send");

