/*CMD
  command: /redeem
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

/* Command: /redeem */
var code = params ? params.trim().toUpperCase() : "";

if (!code) {
    return Bot.sendMessage("🎫 <b>Redeem Promo Code</b>\n━━━━━━━━━━━━━━\nDo you have a gift code?\n\nUsage: <code>/redeem YOURCODE</code>\nExample: <code>/redeem FREE50</code>", {parse_mode: "HTML"});
}

var promoJSON = Bot.getProperty("promo_" + code);
if (!promoJSON) { return Bot.sendMessage("❌ <b>Invalid Code.</b> Please check the spelling and try again.", {parse_mode: "HTML"}); }

var promo = JSON.parse(promoJSON);

// Security Checks
if (promo.users.includes(chat.chatid)) { return Bot.sendMessage("⚠️ You have already redeemed this promo code!"); }
if (promo.users.length >= promo.limit) { return Bot.sendMessage("😔 <b>Too late!</b> This promo code has reached its maximum usage limit.", {parse_mode: "HTML"}); }

// Apply Reward
promo.users.push(chat.chatid);
Bot.setProperty("promo_" + code, JSON.stringify(promo), "string");

var walletKey = "wallet_v1_" + chat.chatid;
var currentBal = parseFloat(Bot.getProperty(walletKey) || 0);
var newBal = currentBal + promo.amount;
Bot.setProperty(walletKey, newBal, "float");

Bot.sendMessage("🎉 <b>PROMO CODE REDEEMED!</b>\n━━━━━━━━━━━━━━\n💸 <b>Added:</b> +₹" + promo.amount + "\n💳 <b>New Balance:</b> ₹" + newBal.toFixed(2) + "\n\n🛒 <i>Enjoy your free funds!</i>", {parse_mode: "HTML"});

