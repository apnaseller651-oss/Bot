/*CMD
  command: /on_qr_generated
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

/* Command: /on_qr_generated */

var res;
try { res = JSON.parse(content); } catch(e) { res = {}; }

if(res.status !== "success" || !res.data) {
    return Bot.sendMessage("❌ <b>Gateway Error:</b> Could not generate QR code. Please try again later.", {parse_mode: "HTML"});
}

var orderId = res.data.order_id;
var qrUrl = res.data.qr_url;

// Save who owns this order (Amount is NOT saved because it is dynamic)
Bot.setProperty("order_user_" + orderId, chat.chatid, "string");

var msg = "⚡ <b>FAMPAY AUTOMATIC GATEWAY</b>\n" +
          "━━━━━━━━━━━━━━\n" +
          "🧾 <b>Order ID:</b> <code>" + orderId + "</code>\n\n" +
          "<b>How to add funds:</b>\n" +
          "1. Scan this QR code using ANY UPI App.\n" +
          "2. Enter <b>ANY amount</b> you want to deposit (Min ₹10).\n" +
          "3. Complete the payment.\n" +
          "4. Click <b>✅ Verify Payment</b> below.\n\n" +
          "⏳ <i>Note: This QR code will expire in 5 minutes!</i>";
          
Api.sendPhoto({
    chat_id: chat.chatid,
    photo: qrUrl,
    caption: msg,
    parse_mode: "HTML",
    reply_markup: {
        inline_keyboard: [
            [{ text: "✅ Verify Payment", callback_data: "/verify_payment " + orderId }],
            [{ text: "❌ Cancel", callback_data: "/start" }]
        ]
    }
});

