/*CMD
  command: /removebal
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

/* Command: /removebal */

var admin_id = 7796505947; 

// 1. Security Check
if (chat.chatid != admin_id) {
  Bot.sendMessage("⛔ <b>Access Denied!</b>", {parse_mode: "HTML"});
  return;
}

// 2. Validate Input
if (!params) {
  Bot.sendMessage("❌ <b>Usage:</b> /removebal UserID Amount\nExample: <code>/removebal 123456789 50</code>", {parse_mode: "HTML"});
  return;
}

var parts = params.split(" ");
var targetId = parts[0].trim();
var amount = parseFloat(parts[1]);

if (!targetId || isNaN(amount)) {
  Bot.sendMessage("❌ <b>Error:</b> Invalid Format.\nUse: UserID Amount");
  return;
}

// 3. GET CURRENT WALLET
// We use 'wallet_v1_' to match your /addbal and /execute_buy commands
var walletKey = "wallet_v1_" + targetId;
var currentBal = parseFloat(Bot.getProperty(walletKey, 0));

// 4. CALCULATE NEW BALANCE
var newBal = currentBal - amount;
var actualRemoved = amount;

// Safety: Prevent negative balance
if (newBal < 0) {
  actualRemoved = currentBal; // We can only remove what they have
  newBal = 0;
}

// 5. SAVE CHANGES
Bot.setProperty(walletKey, newBal, "float");

// 6. NOTIFY USER (Professional Alert)
try {
  Api.sendMessage({
    chat_id: targetId,
    text: "⚠️ <b>Wallet Adjustment</b>\n" +
          "━━━━━━━━━━━━━━\n" +
          "📉 <b>Debit:</b> -₹" + actualRemoved.toFixed(2) + "\n" +
          "💳 <b>New Balance:</b> ₹" + newBal.toFixed(2) + "\n\n" +
          "👨‍💻 <i>Admin has updated your balance.</i>",
    parse_mode: "HTML"
  });
} catch (e) {
  // User might have blocked the bot, we ignore this error
}

// 7. CONFIRM TO ADMIN
Bot.sendMessage("✅ <b>Funds Removed Successfully!</b>\n" +
                "━━━━━━━━━━━━━━\n" +
                "👤 <b>User:</b> <code>" + targetId + "</code>\n" +
                "📉 <b>Removed:</b> ₹" + actualRemoved.toFixed(2) + "\n" +
                "💰 <b>Remaining:</b> ₹" + newBal.toFixed(2), 
                {parse_mode: "HTML"});

