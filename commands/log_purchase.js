/*CMD
  command: log_purchase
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

/* Command: log_purchase */

var itemName = options.item || options.game || "Unknown Item"; 
var price = options.price || 0;
var keyData = options.key || "N/A";
var date = new Date().toLocaleString("en-US", {timeZone: "Asia/Kolkata"});

var userLog = {
  user_name: user.first_name,
  user_id: user.telegramid,
  game: itemName,
  price: price,
  key: keyData,
  date: date
};

var historyJSON = Bot.getProperty("sales_history_v2");
var history = [];

try { 
  if (historyJSON && historyJSON !== "[]" && historyJSON !== "[object Object]") {
    history = JSON.parse(historyJSON); 
  }
} catch (e) { history = []; }

history.unshift(userLog);
if (history.length > 50) { history = history.slice(0, 50); }

Bot.setProperty("sales_history_v2", JSON.stringify(history), "string");

// Notify Admin
Api.sendMessage({
  chat_id: 7796505947, 
  text: "💰 <b>NEW SALE LOGGED!</b>\n" +
        "━━━━━━━━━━━━━━\n" +
        "🎮 <b>Item:</b> " + itemName + "\n" +
        "👤 <b>User:</b> " + user.first_name + " (<code>" + user.telegramid + "</code>)\n" +
        "💵 <b>Paid:</b> ₹" + price,
  parse_mode: "HTML"
});
