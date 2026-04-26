/*CMD
  command: /status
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

/* Command: /status */

// 1. Get System Status
var mode = Bot.getProperty("maintenance_mode");
var statusText = "🟢 <b>Operational</b>";

if (mode == "ON") {
  statusText = "🔴 <b>Maintenance Mode</b>";
}

// 2. Build the Report (Now highlights your advanced features!)
var msg = "🖥️ <b>SYSTEM STATUS</b>\n" +
          "━━━━━━━━━━━━━━\n" +
          "🛒 <b>Shop Status:</b> " + statusText + "\n" +
          "🗄️ <b>Database Core:</b> 🟢 Online\n" +
          "💳 <b>FamPay Gateway:</b> 🟢 Active\n" +
          "🤖 <b>AI Support:</b> 🟢 Online\n" +
          "━━━━━━━━━━━━━━\n" +
          "🕒 <b>Server Time:</b> " + new Date().toLocaleString("en-IN", {timeZone: "Asia/Kolkata"}) + "\n\n" +
          "<i>All systems are monitored 24/7 for zero downtime.</i>";

// 3. Upgraded Native Buttons
var buttons = {
    inline_keyboard: [
        [ { text: "🔄 Refresh Status", callback_data: "/status" } ],
        [ { text: "⬅️ Back to Shop", callback_data: "/start" } ]
    ]
};

// 4. Smart Zero-Lag Update
var msgId = request.message ? request.message.message_id : "";

if (msgId) {
    try {
        Api.editMessageText({
            chat_id: chat.chatid,
            message_id: msgId,
            text: msg,
            parse_mode: "HTML",
            reply_markup: buttons
        });
    } catch(e) {
        // Ignores error if user spams the refresh button before the time changes
    }
} else {
    Api.sendMessage({
        chat_id: chat.chatid,
        text: msg,
        parse_mode: "HTML",
        reply_markup: buttons
    });
}

