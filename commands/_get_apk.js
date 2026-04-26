/*CMD
  command: /get_apk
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

/* Command: /get_apk */

var appType = params; // Gets 'snake', 'ack', 'kos', or 'bitaim' from the button
var fileId = "";
var caption = "";

// 1. SELECT THE CORRECT FILE
if (appType == "snake") {
  fileId = "BQACAgUAAxkBAAEowt9p69H7uGnh4GofWhxmlK9T7ROeWwACMh8AAprzWFeRvcjvk_tlmTsE"; 
  caption = "📦 <b>Snake Engine</b>\n" +
            "━━━━━━━━━━━━━━\n" +
            "✅ <b>Version:</b> Latest 2.2.3\n" +
            "🛡️ <b>Status:</b> Safe & Powerful";
} 
else if (appType == "ack") {
  fileId = "BQACAgUAAxkBAAEh7NRps-vjV1uUsQO5HnO1atZ3hhISagACMhwAAs4EoFVdt42Ui8pnOToE"; 
  caption = "📦 <b>Aim Carrom King</b>\n" +
            "━━━━━━━━━━━━━━\n" +
            "✅ <b>Version:</b> Latest Global\n" +
            "👑 <b>Feature:</b> Auto-Play & Auto-Queue";
} 
else if (appType == "kos") {
  fileId = "BQACAgUAAxkBAAEowuFp69JIGzJT7So0o6DdkIgsXraLxQAC5BsAAledCFf8yjCA8oZRujsE"; 
  caption = "📦 <b>Kos Engine 8️⃣</b>\n" +
            "━━━━━━━━━━━━━━\n" +
            "✅ <b>Version:</b> Latest Premium\n" +
            "🚀 <b>Status:</b> Safe & Secure";
}
else if (appType == "bitaim") {
  fileId = "BQACAgUAAxkBAAEowuNp69M1bre-m1XdcxojdehiTcETawACyBoAAqKC2VUDBmT_rrTnEjsE"; 
  caption = "📦 <b>Bitaim+</b>\n" +
            "━━━━━━━━━━━━━━\n" +
            "✅ <b>Version:</b> Latest Premium\n" +
            "🧿 <b>Feature:</b> AI Aim Prediction";
}

// 2. SEND THE FILE
try {
  Api.sendDocument({
    chat_id: chat.chatid,
    document: fileId,
    caption: caption + "\n\n<i>Click to install and enjoy your subscription!</i>",
    parse_mode: "HTML"
  });
} catch (err) {
  Bot.sendMessage("❌ <b>Error:</b> Could not send file.\n" + JSON.stringify(err), {parse_mode: "HTML"});
}

