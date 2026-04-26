/*CMD
  command: set_bc_target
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

/* Command: /set_bc_target */
var admin_id = 7796505947;
if (chat.chatid != admin_id) { return; }

var mode = params || "all";
Bot.setProperty("bc_target_mode", mode.trim(), "string");

var msgId = request.message ? request.message.message_id : "";
var modeText = mode === "all" ? "🌍 All Users" : (mode === "zero" ? "😔 ₹0 Balance Only" : "💵 Active Buyers Only");

var txt = "✅ <b>Target Locked: " + modeText + "</b>\n━━━━━━━━━━━━━━\nNow, simply use your normal <code>/broadcast</code> command. The system will automatically filter out the wrong users!";

if (msgId) {
    Api.editMessageText({ chat_id: admin_id, message_id: msgId, text: txt, parse_mode: "HTML" });
} else {
    Bot.sendMessage(txt, { parse_mode: "HTML" });
}

