/*CMD
  command: /check_balance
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

/* Command: /check_balance */

var admin_id = 7796505947; 
if (chat.chatid != admin_id) { return; } // Security check

if (!params) {
  Bot.sendMessage("❌ <b>Missing User ID</b>\n\n<b>Usage:</b> <code>/check_balance [UserID]</code>\n<i>Example:</i> <code>/check_balance 123456789</code>", {parse_mode: "HTML"});
  return;
}

var targetId = params.trim();
var walletKey = "wallet_v1_" + targetId;

// Fetch the balance safely
var rawBalance = Bot.getProperty(walletKey);
var balance = parseFloat(rawBalance || 0).toFixed(2);

// Check if user is banned (optional extra info for admin)
var status = Bot.getProperty("user_status_" + targetId) === "Banned" ? "Banned 🚫" : "Active ✅";

var msg = "🔎 <b>USER BALANCE CHECK</b>\n" +
          "━━━━━━━━━━━━━━\n" +
          "👤 <b>User ID:</b> <code>" + targetId + "</code>\n" +
          "💰 <b>Current Balance:</b> ₹" + balance + "\n" +
          "📈 <b>Account Status:</b> " + status + "\n" +
          "━━━━━━━━━━━━━━\n" +
          "<i>Use /addbal or /removebal to modify this balance.</i>";

Bot.sendMessage(msg, {parse_mode: "HTML"});

