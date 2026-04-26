/*CMD
  command: /verify_payment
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

/* Command: /verify_payment */

var orderId = params ? params.trim() : "";
if (!orderId) { return; }

var isPaid = Bot.getProperty("paid_" + orderId);
if (isPaid) {
    return Bot.sendMessage("⚠️ <b>Notice:</b> This Order ID has already been verified.", {parse_mode: "HTML"});
}

var msgId = request.message ? request.message.message_id : "";

// Visual Loading Effect
if (msgId) {
    try { 
        Api.editMessageReplyMarkup({
            chat_id: chat.chatid,
            message_id: msgId,
            reply_markup: { inline_keyboard: [[{ text: "🔄 Verifying with FamPay...", callback_data: "loading" }]] }
        });
    } catch(e) {}
}

// 🌐 Make Verify API Call with your NEW API Key
HTTP.get({
    url: "https://fampay.anujbots.xyz/verify.php?order_id=" + orderId + "&api_key=FAM_e94bf8b352387ec053c6e03de56914a3aa902c94ca214d36",
    success: "/on_verify_success " + orderId + " " + msgId,
    error: "/on_verify_error " + orderId + " " + msgId
});

