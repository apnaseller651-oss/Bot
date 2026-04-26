/*CMD
  command: /exec_bitaim_priv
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

/* Command: /exec_bitaim_priv */

var userId = chat.chatid;
var userStatus = Bot.getProperty("user_status_" + userId);
if (userStatus === "Banned") { return Bot.sendMessage("⚠️ Banned."); }

var duration = User.getProperty("temp_bitaim_dur");
var price = parseFloat(User.getProperty("temp_bitaim_price"));

if (!duration || !price) { return Bot.sendMessage("❌ Session Expired."); }

var walletKey = "wallet_v1_" + chat.chatid;
var balance = parseFloat(Bot.getProperty(walletKey) || 0);

if (balance < price) {
  var failMsg = "❌ <b>Insufficient Funds!</b>\n💰 Your Balance: ₹" + balance.toFixed(2) + "\n🏷️ Cost: ₹" + price;
  var buttons = [[ { title: "💰 Add Funds", command: "/addfunds" } ]];
  Bot.sendInlineKeyboard(buttons, failMsg, {parse_mode: "HTML"});
  
  // 🛒 START ABANDONED CART RECOVERY TIMER
  Bot.run({
      command: "/cart_recovery",
      run_after: 60 * 60 * 24, // 24 Hours
      options: { target_user: chat.chatid, game: "Bitaim+ Premium" }
  });
  return;
}

// 1. Transaction Processing
var newBal = balance - price;
Bot.setProperty(walletKey, newBal, "float");

User.setProperty("temp_bitaim_dur", null);
User.setProperty("temp_bitaim_price", null);

var displayDur = duration == "Lifetime" ? "Lifetime" : duration + " Days";
var itemName = "Bitaim+ Private (" + displayDur + ")";

Bot.run({ command: "log_purchase", options: { item: itemName, price: price, key: "Pending Activation" } });

var totalSales = parseFloat(Bot.getProperty("total_earnings") || 0);
Bot.setProperty("total_earnings", totalSales + price, "float");
Bot.setProperty("total_orders", parseInt(Bot.getProperty("total_orders") || 0) + 1, "integer");

// 2. Receipt and Instructions for Email
var msg = "✅ <b>Payment Successful!</b>\n\n" +
          "💰 <b>Paid:</b> ₹" + price + "\n" +
          "💳 <b>Remaining Balance:</b> ₹" + newBal.toFixed(2) + "\n\n" +
          "⚠️ <b>ACTION REQUIRED:</b>\n" +
          "To activate your plan, please type your <b>Gmail address</b> below and send it to me:";

// 🛡️ BLOCKER CRASH FIX
try {
    Api.sendMessage({ chat_id: chat.chatid, text: msg, parse_mode: "HTML" });
    
    // Save what they bought so the next command knows
    User.setProperty("pending_bitaim_plan", displayDur, "string");

    // 🎧 PUT BOT IN LISTENING MODE
    Bot.runCommand("/activate_email");
} catch(e) {
    Api.sendMessage({
        chat_id: 7796505947,
        text: "🚨 <b>DELIVERY FAILED (USER BLOCKED BOT)</b>\n👤 User: <code>" + chat.chatid + "</code>\nItem: Bitaim+ Private\n⚠️ <i>Money charged, but bot failed to ask for their Gmail.</i>",
        parse_mode: "HTML"
    });
}

// 3. 📢 AUTO-POST TO SALES CHANNEL
var sales_channel = "-1003813905280"; 
var saleMsg = "🛍️ <b>NEW AUTOMATED SALE!</b>\n━━━━━━━━━━━━━━\n👤 <b>User:</b> " + user.first_name + " (<code>" + chat.chatid + "</code>)\n🎮 <b>Item Bought:</b> Bitaim+ Premium (Private)\n⏳ <b>Plan:</b> " + displayDur + "\n💰 <b>Price Paid:</b> ₹" + price + "\n✅ <i>Waiting for User Gmail</i>";
try { Api.sendMessage({ chat_id: sales_channel, text: saleMsg, parse_mode: "HTML" }); } catch(e) {}

