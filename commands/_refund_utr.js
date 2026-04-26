/*CMD
  command: /refund_utr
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

/* Command: /refund_user */
var admin_id = 7796505947; 
if (chat.chatid != admin_id) { return; }

if (!params) {
  Bot.sendMessage("❌ <b>Usage:</b> <code>/refund_user UserID Amount</code>\nExample: /refund_user 123456 500", {parse_mode: "HTML"});
  return;
}

var parts = params.split(" ");
var targetId = parts[0];
var amount = parseFloat(parts[1]);

if (!targetId || isNaN(amount)) { return; }

var walletKey = "wallet_v1_" + targetId;
var currentBal = parseFloat(Bot.getProperty(walletKey) || 0);
Bot.setProperty(walletKey, currentBal + amount, "float");

// Notify Admin
Bot.sendMessage("✅ <b>Refund Processed!</b>\n₹" + amount + " added back to " + targetId);

// Notify User
try {
  Api.sendMessage({
    chat_id: targetId,
    text: "🔄 <b>Refund Issued</b>\n━━━━━━━━━━━━━━\nAdmin has refunded <b>₹" + amount + "</b> to your wallet.\n💰 <b>New Balance:</b> ₹" + (currentBal + amount).toFixed(2),
    parse_mode: "HTML"
  });
} catch(e) {}
