/*CMD
  command: /sales_logs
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

/* Command: /sales_logs */

var admin_id = 7796505947; 
if (chat.chatid != admin_id) { return; }

var historyJSON = Bot.getProperty("sales_history_v2");
if (!historyJSON || historyJSON.length < 5) {
  Bot.sendMessage("📂 <b>Sales Log Empty</b>\nNo sales recorded yet.");
  return;
}

var list = JSON.parse(historyJSON);

// Prepare the 3 sections
var snakeSection = "";
var ackSection = "";
var bitaimSection = "";

// Loop through history and sort items
for (var i = 0; i < list.length; i++) {
  var sale = list[i];
  
  // Standardize variables (handle both 'game' and 'item')
  var itemName = sale.game || sale.item || "Unknown";
  var price = sale.price || 0;
  var key = sale.key || "N/A";
  var date = sale.date || "Unknown Date";
  var user = sale.user_name || sale.name || "User";
  
  // Create the text entry
  var entry = "👤 " + user + " (₹" + price + ")\n" +
              "🔑 <code>" + key + "</code>\n" +
              "🕒 " + date + "\n" +
              "------------------\n";

  // SORT INTO CATEGORIES
  if (itemName.includes("Snake") || itemName.includes("8 Ball")) {
    snakeSection += entry;
  } 
  else if (itemName.includes("Aim Carrom") || itemName.includes("ACK")) {
    ackSection += entry;
  } 
  else if (itemName.includes("Bitaim")) {
    bitaimSection += entry;
  }
}

// Build the Final Message
var msg = "📊 <b>SALES REPORT</b>\n━━━━━━━━━━━━━━\n\n";

if (snakeSection) {
  msg += "🐍 <b>SNAKE ENGINE</b>\n" + snakeSection + "\n";
}

if (ackSection) {
  msg += "👑 <b>AIM CARROM KING</b>\n" + ackSection + "\n";
}

if (bitaimSection) {
  msg += "🧿 <b>BITAIM+</b>\n" + bitaimSection;
}

if (!snakeSection && !ackSection && !bitaimSection) {
  msg += "<i>No categorized sales found.</i>";
}

Bot.sendMessage(msg, {parse_mode: "HTML"});
