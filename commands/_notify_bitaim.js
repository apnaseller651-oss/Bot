/*CMD
  command: /notify_bitaim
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

/* Command: /notify_bitaim */

var admin_id = 7796505947;
if(chat.chatid != admin_id) return;

var reqId = params;
var targetUser = Bot.getProperty("bitaim_req_user_" + reqId);
var plan = Bot.getProperty("bitaim_req_plan_" + reqId);

if(!targetUser) {
    return Bot.sendMessage("⚠️ Request data not found or already processed.");
}

// 1. Send Success Message to User
var userMsg = "🎉 <b>BITAIM+ PREMIUM ACTIVATED!</b>\n" +
              "━━━━━━━━━━━━━━\n" +
              "Your private Gmail has been successfully upgraded to Premium!\n\n" +
              "⏳ <b>Plan:</b> " + plan + "\n\n" +
              "🚀 <i>Restart your Bitaim+ app, log in with your Gmail, and enjoy your premium features!</i>";

Api.sendMessage({chat_id: targetUser, text: userMsg, parse_mode: "HTML"});

// 2. Update Admin Ticket
Api.editMessageText({
  chat_id: admin_id,
  message_id: request.message.message_id,
  text: "✅ <b>BITAIM+ ACTIVATED</b>\n👤 <b>User ID:</b> <code>" + targetUser + "</code>\n⏳ <b>Plan:</b> " + plan + "\n<i>User has been notified!</i>",
  parse_mode: "HTML"
});

// Clean up DB
Bot.setProperty("bitaim_req_user_" + reqId, null);

