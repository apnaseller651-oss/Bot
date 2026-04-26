/*CMD
  command: /addfunds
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

/* Command: /addfunds */

var userId = chat.chatid;
var userStatus = Bot.getProperty("user_status_" + userId);
if (userStatus === "Banned") { 
    return Bot.sendMessage("⚠️ <b>Access Denied</b>\n━━━━━━━━━━━━━━\nYou have been permanently banned.", {parse_mode: "HTML"}); 
}

// Show loading message while API generates the QR
Bot.sendMessage("⏳ <b>Generating Secure FamPay Gateway...</b>\n<i>Please wait a moment.</i>", {parse_mode: "HTML"});

// Make API Call to generate Dynamic QR
HTTP.get({
    url: "https://fampay.anujbots.xyz/qr.php?upi=8822395894-1@fam&amount=0",
    success: "/on_qr_generated"
});

