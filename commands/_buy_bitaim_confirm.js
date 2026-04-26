/*CMD
  command: /buy_bitaim_confirm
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

/* Command: /buy_bitaim_confirm */

var price = parseFloat(Bot.getProperty("bitaim_price"));

// 1. GET BALANCE
var walletKey = "wallet_v1_" + chat.chatid;
var balance = parseFloat(Bot.getProperty(walletKey) || 0);

// 2. CHECK FUNDS & SHOW ADD FUNDS BUTTON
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

// 3. ASK FOR DEVICE NAME (ANDROID ONLY)
Bot.sendMessage("📱 <b>Device Registration</b>\n" +
                "━━━━━━━━━━━━━━\n" +
                "Please enter your <b>Android Device Name</b> to proceed.\n" +
                "<i>(Example: Samsung S21, OnePlus 9, Redmi Note 10)</i>\n\n" +
                "⚠️ <i>Note: Bitaim+ Premium only works on Android devices!</i>\n\n" +
                "👇 <i>Type your device name below:</i>", 
                {parse_mode: "HTML"});

// 4. WAIT FOR REPLY
// We pass the price to the next command so it knows how much to deduct
Bot.run({
  command: "/bitaim_delivery",
  options: { price: price, wait_for_reply: true }
});

