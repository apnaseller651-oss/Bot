/*CMD
  command: /addbal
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

/* Command: /addbal */

var admin_id = 7796505947; // ✅ Your Real ID

// 1. Security Check
if (chat.chatid != admin_id) { 
  Bot.sendMessage("⛔ <b>Access Denied!</b>", {parse_mode: "HTML"});
  return; 
}

if (!params) {
  Bot.sendMessage("❌ <b>Usage:</b> /addbal UserID Amount\nExample: <code>/addbal 123456789 100</code>", {parse_mode: "HTML"});
  return;
}

var parts = params.split(" ");
var targetId = parts[0];
var amount = parseFloat(parts[1]);

if (!targetId || isNaN(amount)) {
  Bot.sendMessage("❌ <b>Error:</b> Invalid ID or Amount.");
  return;
}

// 2. UPDATE WALLET (Fixed to match your Shop)
// We use 'wallet_v1_' because that is what your /execute_buy command looks for.
var walletKey = "wallet_v1_" + targetId;
var currentBal = parseFloat(Bot.getProperty(walletKey, 0));
var newBal = currentBal + amount;

// Save the new balance
Bot.setProperty(walletKey, newBal, "float");

// 3. NOTIFY THE USER (The message you asked for)
try {
  Api.sendMessage({
    chat_id: targetId,
    text: "✅ <b>Deposit Confirmed!</b>\n\n" +
          "💰 <b>Credited:</b> ₹" + amount + "\n" +
          "💳 <b>Current Balance:</b> ₹" + newBal.toFixed(2) + "\n\n" +
          "🛍️ <i>Your funds have been added. You can now buy hacks!</i>",
    parse_mode: "HTML"
  });
} catch (e) {
  Bot.sendMessage("⚠️ Money added, but could not message user (User might have blocked bot).");
}

// 4. CONFIRM TO ADMIN
Bot.sendMessage("✅ <b>Success!</b>\n" +
                "👤 User: <code>" + targetId + "</code>\n" +
                "💰 Added: ₹" + amount + "\n" +
                "🏦 New Balance: ₹" + newBal.toFixed(2), {parse_mode: "HTML"});

