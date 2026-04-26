/*CMD
  command: /buy_ack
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

/* Command: /buy_ack */

var price = parseFloat(User.getProperty("temp_ack_price"));
var item = User.getProperty("temp_ack_name");

// 1. Check Balance
var walletKey = "wallet_v1_" + chat.chatid;
var balance = parseFloat(Bot.getProperty(walletKey) || 0);

if (balance < price) {
  var failMsg = "❌ <b>Insufficient Funds!</b>\n\n" +
                "💰 <b>Your Balance:</b> ₹" + balance.toFixed(2) + "\n" +
                "🏷️ <b>Cost:</b> ₹" + price + "\n\n" +
                "👇 <i>Please add funds to continue.</i>";
                
  var buttons = [
    [ { title: "💰 Add Funds", command: "/addfunds" } ]
  ];

  Bot.sendInlineKeyboard(buttons, failMsg, {parse_mode: "HTML"});
  return;
}

// 2. Deduct Money
var newBal = balance - price;
Bot.setProperty(walletKey, newBal, "float");

// 3. Record Sale & Orders
var totalSales = parseFloat(Bot.getProperty("total_earnings") || 0);
Bot.setProperty("total_earnings", totalSales + price, "float");

var salesCount = parseInt(Bot.getProperty("total_orders") || 0);
Bot.setProperty("total_orders", salesCount + 1, "integer");

// 4. Ask for F-Code
Bot.sendMessage("✅ <b>Payment Successful!</b>\n" +
                "━━━━━━━━━━━━━━\n" +
                "🛍️ <b>Item:</b> " + item + "\n" +
                "💰 <b>Remaining Balance:</b> ₹" + newBal.toFixed(2) + "\n\n" +
                "📝 <b>ACTION REQUIRED:</b>\n" +
                "Please copy your <b>F-Code</b> from the App and paste it here now.\n\n" +
                "👇 <i>Type your F-Code below:</i>", 
                {parse_mode: "HTML"});

// Wait for user reply
Bot.run({
  command: "/submit_fcode",
  options: { wait_for_reply: true }
});
