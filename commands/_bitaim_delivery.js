/*CMD
  command: /bitaim_delivery
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

/* Command: /bitaim_delivery */

var deviceName = message; 
var price = options.price;

// 🛡️ ANTI-CRASH PROTECTION: Ensure they typed text, not a photo
if (!deviceName) {
  Bot.sendMessage("❌ <b>Error:</b> Please <b>TYPE</b> your Android device name (e.g., Samsung S21).\nDo not send photos or screenshots.\n\n👇 <i>Type your device name below:</i>", {parse_mode: "HTML"});
  Bot.run({ command: "/bitaim_delivery", options: { price: price, wait_for_reply: true } });
  return;
}

if (!price) {
  Bot.sendMessage("❌ <b>Error:</b> Session expired. Please click Buy again.", {parse_mode: "HTML"});
  return;
}

// FINANCIALS
var walletKey = "wallet_v1_" + chat.chatid;
var balance = parseFloat(Bot.getProperty(walletKey) || 0);
if (balance < price) {
  Bot.sendMessage("❌ <b>Insufficient Funds.</b>");
  return;
}
Bot.setProperty(walletKey, (balance - price), "float");

var totalSales = Bot.getProperty("total_earnings", 0);
Bot.setProperty("total_earnings", totalSales + price, "float");

// FORCE SAVE TO BITAIM USER LIST
var listJSON = Bot.getProperty("bitaim_active_users");
var usersList = [];
try { if (listJSON && listJSON !== "[]") { usersList = JSON.parse(listJSON); } } catch (err) { usersList = []; }
usersList.push({ name: user.first_name, id: user.telegramid, device: deviceName, date: new Date().toLocaleString("en-US", {timeZone: "Asia/Kolkata"}) });
Bot.setProperty("bitaim_active_users", JSON.stringify(usersList), "string");

var dateStr = new Date().toLocaleString("en-US", {timeZone: "Asia/Kolkata"});

// DIRECT SAVE TO MASTER SALES LOG (Admin /sales_logs)
var masterLog = { user_name: user.first_name, user_id: user.telegramid, game: "Bitaim Account", price: price, key: deviceName, date: dateStr };
var historyJSON = Bot.getProperty("sales_history_v2");
var history = [];
try { if (historyJSON && historyJSON !== "[]" && historyJSON !== "[object Object]") { history = JSON.parse(historyJSON); } } catch (e) { history = []; }
history.unshift(masterLog);
if (history.length > 50) { history = history.slice(0, 50); }
Bot.setProperty("sales_history_v2", JSON.stringify(history), "string");

// ---------------------------------------------------------
// 🔥 NEW: SAVE TO USER'S PERSONAL HISTORY (/purchases)
// ---------------------------------------------------------
var myHistory = User.getProperty("purchase_history");
var myList = [];
try { myList = myHistory ? JSON.parse(myHistory) : []; } catch(e) { myList = []; }
if (!Array.isArray(myList)) myList = [];

myList.unshift({ 
  game: "Bitaim+", 
  date: dateStr, 
  key: deviceName, 
  price: price 
});

if(myList.length > 10) myList.pop(); 
User.setProperty("purchase_history", JSON.stringify(myList), "string");
// ---------------------------------------------------------

// Notify Admin
Api.sendMessage({
  chat_id: 7796505947, 
  text: "💰 <b>NEW BITAIM SALE!</b>\n━━━━━━━━━━━━━━\n📱 <b>Device:</b> " + deviceName + "\n👤 <b>User:</b> " + user.first_name + " (<code>" + user.telegramid + "</code>)\n💵 <b>Paid:</b> ₹" + price,
  parse_mode: "HTML"
});

// SEND CREDENTIALS
var email = Bot.getProperty("bitaim_email");
var pass = Bot.getProperty("bitaim_pass");

Bot.sendMessage("✅ <b>Purchase Successful!</b>\n━━━━━━━━━━━━━━\n📱 <b>Device Registered:</b> " + deviceName + "\n📧 <b>Email:</b> <code>" + email + "</code>\n🔑 <b>Password:</b> <code>" + pass + "</code>\n━━━━━━━━━━━━━━\n\n📜 <b>INSTRUCTIONS:</b>\nThis is a Google Account. Follow these steps:\n\n1️⃣ Copy the <b>Email</b> and <b>Password</b> above.\n2️⃣ Go to <b>Bitaim+ App</b>.\n3️⃣ Click on <b>PREMIUM PLAN</b>.\n4️⃣ Click on <b>Sign In</b> → <b>Add another account</b>.\n5️⃣ Enter the Email → Next → Enter Password → Next.\n6️⃣ It will login and you will see the plan activated for the purchased days.\n\n⚠️ <b>NOTE:</b>\n<b>Don't try to change the password or do anything with this Google Account otherwise your phone will be reset.</b>\nJust use it in Bitaim+ then no problem.", {parse_mode: "HTML"});
