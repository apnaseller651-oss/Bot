/*CMD
  command: /execute_buy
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

/* Command: /execute_buy */

// 🚫 THE BAN CHECK (Security First)
var userId = chat.chatid;
var userStatus = Bot.getProperty("user_status_" + userId);
if (userStatus === "Banned") {
  Bot.sendMessage("⚠️ <b>Access Denied</b>\n━━━━━━━━━━━━━━\nYou have been permanently banned from using MR SELLER.", {parse_mode: "HTML"});
  return; 
}

var originalPrice = parseFloat(User.getProperty("temp_price"));
var game_code = User.getProperty("temp_game_code");
var duration = User.getProperty("temp_duration");

if (!originalPrice || !game_code || !duration) {
  Bot.sendMessage("❌ <b>Session Expired.</b>\nPlease select a game again.", {parse_mode: "HTML"});
  return;
}

// 🔒 LOCK SESSION
User.setProperty("temp_price", null);
User.setProperty("temp_game_code", null);
User.setProperty("temp_duration", null);

// Setup display name early so it can be used in cart recovery
var displayGame = game_code.toUpperCase();
if (game_code == "8") displayGame = "8 BALL POOL";
if (game_code == "soccer") displayGame = "SOCCER STAR";
if (game_code == "kos") displayGame = "CARROM"; 
if (game_code == "kos8lite") displayGame = "8BP LITE PREMIUM";
if (game_code == "kos8full") displayGame = "8BP FULL PREMIUM";

var walletKey = "wallet_v1_" + userId;
var balance = parseFloat(Bot.getProperty(walletKey) || 0);

// 👑 THE VIP DISCOUNT ENGINE
var depJSON = Bot.getProperty("deposits_" + userId);
var totalDeposited = 0;
if (depJSON) {
    try {
        var deps = JSON.parse(depJSON);
        for(var i=0; i<deps.length; i++) { totalDeposited += parseFloat(deps[i].amount); }
    } catch(e) {}
}

var discountPercent = 0;
var vipTier = "🥉 Bronze";

if (totalDeposited >= 2000) { 
    discountPercent = 10; 
    vipTier = "🥇 Gold VIP"; 
} else if (totalDeposited >= 500) { 
    discountPercent = 5; 
    vipTier = "🥈 Silver VIP"; 
}

var finalPrice = originalPrice - (originalPrice * (discountPercent / 100));
finalPrice = parseFloat(finalPrice.toFixed(2)); // Clean up decimals

// 💳 BALANCE CHECK (Using the discounted final price)
if (balance < finalPrice) {
  var failMsg = "❌ <b>Insufficient Funds!</b>\n\n💰 <b>Your Balance:</b> ₹" + balance.toFixed(2) + "\n🏷️ <b>Cost:</b> ₹" + finalPrice.toFixed(2);
  if (discountPercent > 0) { failMsg += " <i>(includes " + discountPercent + "% VIP discount)</i>"; }
  failMsg += "\n\n👇 <i>Please add funds to continue.</i>";
  
  var buttons = [[ { title: "💰 Add Funds", command: "/addfunds" } ]];
  Bot.sendInlineKeyboard(buttons, failMsg, {parse_mode: "HTML"});
  
  // 🛒 START ABANDONED CART RECOVERY TIMER (Runs in 24 hours)
  Bot.run({
      command: "/cart_recovery",
      run_after: 60 * 60 * 24, // 24 Hours
      options: { target_user: userId, game: displayGame }
  });
  return;
}

var queueName = "queue_" + game_code + "_" + duration;
var listData = Bot.getProperty(queueName);
var keyList = [];
try { keyList = listData ? JSON.parse(listData) : []; } catch (e) { keyList = []; }

// 🚨 SMART OUT OF STOCK & WAITLIST SYSTEM
var engineName = (game_code.includes("kos")) ? "Kos Engine" : "Snake Engine";
var fullItemName = engineName + " " + displayGame + " (" + duration + " Days)";

if (keyList.length == 0) {
  var outMsg = "❌ <b>Out of Stock!</b>\n\n" + fullItemName + " is currently unavailable. Admin has been notified and will be restocked soon.\n\n🔄 <i>Please try another game.</i>";
  Bot.sendMessage(outMsg, {parse_mode: "HTML"});
  
  var waitlistKey = "waitlist_" + game_code + "_" + duration;
  var waitlistData = Bot.getProperty(waitlistKey);
  var waitlist = [];
  try { waitlist = waitlistData ? JSON.parse(waitlistData) : []; } catch(e) { waitlist = []; }
  
  if (waitlist.indexOf(userId) === -1) {
      waitlist.push(userId);
      Bot.setProperty(waitlistKey, JSON.stringify(waitlist), "string");
  }
  
  var admin_id = 7796505947;
  var alertMsg = "⚠️ <b>OUT OF STOCK ALERT!</b>\n━━━━━━━━━━━━━━\nA user tried to buy a key but you have 0 left!\n\n🛒 <b>Item:</b> " + fullItemName + "\n👥 <b>Users Waiting:</b> " + waitlist.length + "\n\n👇 <i>Click below to restock now!</i>";
  var alertBtns = [[ {text: "➕ Add Key Now", callback_data: "/addkey_listen " + game_code + " " + duration} ]];
  Api.sendMessage({chat_id: admin_id, text: alertMsg, reply_markup: {inline_keyboard: alertBtns}, parse_mode: "HTML"});
  return;
}

// 💸 TRANSACTION PROCESSING (Deducting final price)
var newBal = balance - finalPrice;
Bot.setProperty(walletKey, newBal, "float");

var key = keyList.shift();
Bot.setProperty(queueName, JSON.stringify(keyList), "string");

var remainingStock = keyList.length;
Bot.setProperty("stock_" + game_code + "_" + duration, remainingStock, "integer"); 

Bot.run({ command: "log_purchase", options: { item: game_code.toUpperCase() + " (" + duration + " Days)", price: finalPrice, key: key } });

var totalSales = parseFloat(Bot.getProperty("total_earnings") || 0);
Bot.setProperty("total_earnings", totalSales + finalPrice, "float");

var salesCount = parseInt(Bot.getProperty("total_orders") || 0);
Bot.setProperty("total_orders", salesCount + 1, "integer");

var history = User.getProperty("purchase_history");
var list = [];
try { list = JSON.parse(history); } catch(e) { list = []; }
if(!Array.isArray(list)) list = [];
var date = new Date().toLocaleString("en-US", {timeZone: "Asia/Kolkata"});
list.unshift({ game: game_code, date: date, key: key, price: finalPrice });
if(list.length > 10) list.pop(); 
User.setProperty("purchase_history", JSON.stringify(list), "string");

// Format Game Display
if(game_code == "kos" || game_code == "snake") displayGame += " ENGINE";
if(game_code == "kos8lite") displayGame = "KOS ENGINE (8BP LITE)";
if(game_code == "kos8full") displayGame = "KOS ENGINE (8BP FULL)";

var successMsg = "✅ <b>Purchase Successful!</b>\n━━━━━━━━━━━━━━\n" +
                 "🎮 <b>Game:</b> " + displayGame + "\n" +
                 "⏳ <b>Duration:</b> " + duration + (duration == "1" ? " Day" : " Days") + "\n";

if (discountPercent > 0) {
    successMsg += "👑 <b>" + vipTier + " Discount:</b> -" + discountPercent + "% (Saved ₹" + (originalPrice - finalPrice).toFixed(2) + ")\n";
}

successMsg += "💰 <b>Paid:</b> ₹" + finalPrice.toFixed(2) + "\n" +
              "💳 <b>Remaining Balance:</b> ₹" + newBal.toFixed(2) + "\n\n" +
              "🔑 <b>Your Key:</b>\n<code>" + key + "</code>\n\n" +
              "💡 <i>Tip: Use 📜 My Purchases to view your history!</i>";

// 🛡️ BLOCKER CRASH FIX: Safely deliver the key
try {
    Api.sendMessage({ chat_id: userId, text: successMsg, parse_mode: "HTML" });
} catch (e) {
    Api.sendMessage({
        chat_id: 7796505947,
        text: "🚨 <b>DELIVERY FAILED (USER BLOCKED BOT)</b>\n👤 User: <code>" + userId + "</code>\n🔑 Key: <code>" + key + "</code>\n⚠️ <i>Their money was charged, but the bot could not send them the message.</i>",
        parse_mode: "HTML"
    });
}

// 📢 AUTO-POST TO SALES CHANNEL
var sales_channel = "-1003813905280"; 
var saleMsg = "🛍️ <b>NEW AUTOMATED SALE!</b>\n━━━━━━━━━━━━━━\n👤 <b>User:</b> " + user.first_name + " (<code>" + userId + "</code>)\n🎮 <b>Item Bought:</b> " + displayGame + "\n⏳ <b>Plan:</b> " + duration + (duration == "1" ? " Day" : " Days") + "\n💰 <b>Price Paid:</b> ₹" + finalPrice.toFixed(2);

if (discountPercent > 0) { saleMsg += " <i>(Used " + vipTier + " Discount)</i>"; }
saleMsg += "\n✅ <i>Key Auto-Delivered Instantly</i>";

try { Api.sendMessage({ chat_id: sales_channel, text: saleMsg, parse_mode: "HTML" }); } catch(e) {}

// 📦 3.A AI INVENTORY SENSOR (Auto-Restock Alert)
if (remainingStock <= 2) {
    var stockWarning = "⚠️ <b>LOW STOCK ALERT!</b>\n━━━━━━━━━━━━━━\n🎮 <b>Item:</b> " + displayGame + " (" + duration + " Days)\n📉 <b>Remaining:</b> Only " + remainingStock + " keys left!\n\n👉 <i>Please use /addkey to restock soon.</i>";
    Api.sendMessage({ chat_id: 7796505947, text: stockWarning, parse_mode: "HTML" });
}

