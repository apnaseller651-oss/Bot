/*CMD
  command: /select_ack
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

/* Command: /select_ack */

// 1. Get Details from Button
// Format was "Name|Price"
var data = params.split("|");
var itemName = data[0];
var itemPrice = data[1];

// 2. Save Selection
User.setProperty("temp_ack_name", itemName, "string");
User.setProperty("temp_ack_price", itemPrice, "string");

// 3. Confirm Menu
var confirmMsg = "🛒 <b>Confirm Purchase</b>\n" +
                 "━━━━━━━━━━━━━━\n" +
                 "📦 <b>Item:</b> " + itemName + "\n" +
                 "💰 <b>Price:</b> ₹" + itemPrice + "\n\n" +
                 "⚠️ <i>Money will be deducted immediately. You will then be asked to send your F-Code.</i>";

var buttons = [
  [ {title: "✅ Confirm & Pay ₹" + itemPrice, command: "/buy_ack"} ],
  [ {title: "❌ Cancel", command: "/menu_ack"} ]
];

Bot.sendInlineKeyboard(buttons, confirmMsg, {parse_mode: "HTML"});

