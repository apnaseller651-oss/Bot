/*CMD
  command: /on_verify_error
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

/* Command: /on_verify_error */

var args = params.split(" ");
var orderId = args[0];
var msgId = args[1];
var userId = Bot.getProperty("order_user_" + orderId);

var errorMsg = "⚠️ <b>Gateway Connection Error</b>\nOur payment server is currently responding slowly. Please wait a minute and click Verify again.";
var retryBtns = { inline_keyboard: [[{ text: "🔄 Verify Again", callback_data: "/verify_payment " + orderId }]] };

if (msgId && msgId !== "undefined") {
    Api.editMessageCaption({ chat_id: userId, message_id: msgId, caption: errorMsg, parse_mode: "HTML", reply_markup: retryBtns });
} else {
    Api.sendMessage({ chat_id: userId, text: errorMsg, parse_mode: "HTML", reply_markup: retryBtns });
}

