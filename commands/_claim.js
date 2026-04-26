/*CMD
  command: /claim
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

/* Command: /claim */

var userId = chat.chatid;
var lastClaim = Bot.getProperty("last_claim_" + userId);
var now = Date.now();
var cooldown = 24 * 60 * 60 * 1000; // 24 hours in milliseconds

// 1. Check Cooldown Timer
if (lastClaim && (now - lastClaim < cooldown)) {
    var timeLeft = cooldown - (now - lastClaim);
    var hours = Math.floor(timeLeft / (1000 * 60 * 60));
    var minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
    
    Bot.sendMessage("⏳ <b>Daily Reward Not Ready!</b>\n━━━━━━━━━━━━━━\nYou have already claimed your daily bonus.\n\n🕒 <b>Come back in:</b> " + hours + "h " + minutes + "m", {parse_mode: "HTML"});
    return;
}

// 2. Give ₹0.10 Reward
var walletKey = "wallet_v1_" + userId;
var currentBal = parseFloat(Bot.getProperty(walletKey) || 0);
var newBal = currentBal + 0.10; // Exactly 0.1₹
Bot.setProperty(walletKey, newBal, "float");

// 3. Save new timestamp
Bot.setProperty("last_claim_" + userId, now, "integer");

// 4. Send Success Message
var msg = "🎁 <b>DAILY REWARD CLAIMED!</b>\n" +
          "━━━━━━━━━━━━━━\n" +
          "💸 <b>Bonus:</b> +₹0.10\n" +
          "💳 <b>New Balance:</b> ₹" + newBal.toFixed(2) + "\n\n" +
          "<i>Come back tomorrow for another free bonus!</i>";

var buttons = { inline_keyboard: [[ { text: "⬅️ Back to Menu", callback_data: "/start" } ]] };
Api.sendMessage({ chat_id: userId, text: msg, parse_mode: "HTML", reply_markup: buttons });

