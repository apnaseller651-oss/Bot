/*CMD
  command: /send_ack_creds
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

/* Command: /send_ack_creds */

var admin_id = 7796505947;
var targetId = Bot.getProperty("admin_processing_order");

if (!targetId) {
  Bot.sendMessage("❌ <b>Error:</b> No active order found to process.", {parse_mode: "HTML"});
  return;
}

// 1. Process Admin Input
// Format: Username Password Flogin
var parts = message.split(" ");
var username = parts[0] || "N/A";
var password = parts[1] || "N/A";
var flogin = parts[2] || "N/A";

// 2. Send Credentials with Video Button
Api.sendMessage({
  chat_id: targetId,
  text: "✅ <b>SUBSCRIPTION ACTIVATED!</b>\n" +
        "━━━━━━━━━━━━━━\n" +
        "Your Aim Carrom King license is ready.\n\n" +
        "👤 <b>Username:</b> <code>" + username + "</code>\n" +
        "🔑 <b>Password:</b> <code>" + password + "</code>\n" +
        "🔐 <b>FLOGIN:</b> <code>" + flogin + "</code>\n\n" +
        "👇 <i>Watch the video below if you don't know how to login.</i>",
  parse_mode: "HTML",
  reply_markup: {
    inline_keyboard: [
      [ { text: "📺 Watch Login Tutorial", url: "https://youtu.be/RiKjPorKNkE?si=xtttYlVYImWvLfRx" } ]
    ]
  }
});

// 3. Confirm Delivery to Admin
Bot.sendMessage("✅ <b>Credentials Sent!</b>\n" +
                "━━━━━━━━━━━━━━\n" +
                "👤 <b>User:</b> " + username + "\n" +
                "🔑 <b>Pass:</b> " + password + "\n" +
                "🔐 <b>Flogin:</b> " + flogin + "\n\n" +
                "🚀 <i>Order marked as complete.</i>", {parse_mode: "HTML"});

// 4. Clear the Order Queue
Bot.setProperty("admin_processing_order", null);

