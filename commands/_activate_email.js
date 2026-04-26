/*CMD
  command: /activate_email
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

/* Command: /activate_email */

// Because we used Bot.runCommand(), the user's text is now in 'message'
var email = message ? message.trim() : "";
var plan = User.getProperty("pending_bitaim_plan");

if(!plan) {
  return Bot.sendMessage("❌ You don't have any pending Bitaim+ activations.");
}

// Smart Check: Ensure it looks like an email
if(!email || !email.includes("@")) {
  Bot.sendMessage("❌ <b>Invalid email format.</b>\nPlease enter a valid Gmail address (e.g., example@gmail.com):", {parse_mode: "HTML"});
  Bot.runCommand("/activate_email"); // Puts the bot back in listening mode to try again
  return;
}

var admin_id = 7796505947;
var reqId = Date.now(); 
Bot.setProperty("bitaim_req_user_" + reqId, chat.chatid, "string");
Bot.setProperty("bitaim_req_plan_" + reqId, plan, "string");

// Clear pending
User.setProperty("pending_bitaim_plan", null);

// Send to Admin
var adminMsg = "🧿 <b>NEW BITAIM+ ACTIVATION REQUEST!</b>\n" +
               "━━━━━━━━━━━━━━\n" +
               "👤 <b>User:</b> " + user.first_name + " (<code>" + chat.chatid + "</code>)\n" +
               "⏳ <b>Plan:</b> " + plan + "\n" +
               "📧 <b>Gmail:</b> <code>" + email + "</code>\n\n" +
               "👇 <i>Activate this email in your Bitaim reseller panel, then click the button below to notify the user.</i>";

var adminBtns = [[ {text: "✅ Notify User it's Activated", callback_data: "/notify_bitaim " + reqId} ]];
Api.sendMessage({chat_id: admin_id, text: adminMsg, reply_markup: {inline_keyboard: adminBtns}, parse_mode: "HTML"});

Bot.sendMessage("✅ <b>Email Submitted!</b>\n\nAdmin has been notified and will upgrade <code>" + email + "</code> to Premium shortly. You will receive a message here once it is ready.", {parse_mode: "HTML"});

