/*CMD
  command: /purchases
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

/* Command: /purchases */

// 1. Get the Current Page (Defaults to 1)
var page = params ? parseInt(params) : 1;

// 2. Get the History List
var history = User.getProperty("purchase_history");
var list = [];
try { 
  if (history) { list = JSON.parse(history); } 
} catch(e) { list = []; }

// 3. Handle Empty History
if (!list || list.length == 0) {
  var emptyMsg = "📦 <b>No Purchases Found</b>\n" +
                 "━━━━━━━━━━━━━━\n" +
                 "You haven't bought any keys yet. Visit the shop to get started!";
  var emptyBtn = [[ { title: "⬅️ Back to Menu", command: "/start" } ]];
  
  // FIX: Only edit if we are turning pages (params exist). Otherwise, send new!
  if (request.data && params) {
      Bot.editMessage(emptyMsg, request.message.message_id);
      Bot.editInlineKeyboard(emptyBtn, request.message.message_id);
  } else {
      Bot.sendInlineKeyboard(emptyBtn, emptyMsg, { parse_mode: "HTML" });
  }
  return;
}

// 4. PAGINATION MATH
var perPage = 3; // Shows 3 receipts per page to keep it clean
var totalPages = Math.ceil(list.length / perPage);

if(page < 1) page = 1;
if(page > totalPages) page = totalPages;

var start = (page - 1) * perPage;
var end = start + perPage;

// 5. Build the Receipt Page
var report = "📜 <b>Your Purchase History</b>\n" +
             "<i>Page " + page + " of " + totalPages + "</i>\n" +
             "━━━━━━━━━━━━━━\n";

for (var i = start; i < end && i < list.length; i++) {
  var item = list[i];
  
  // Make the game names look professional
  var gameDisplay = item.game.toUpperCase();
  if (gameDisplay === "KOS") gameDisplay = "KOS ENGINE";
  if (gameDisplay === "CARROM" || gameDisplay === "8" || gameDisplay === "SOCCER") gameDisplay += " (SNAKE)";
  if (gameDisplay === "KOS8LITE") gameDisplay = "8BP LITE PREMIUM";
  if (gameDisplay === "KOS8FULL") gameDisplay = "8BP FULL PREMIUM";
  
  report += "\n🎮 <b>" + gameDisplay + "</b>\n" +
            "📅 <b>Date:</b> <code>" + item.date + "</code>\n" +
            "💰 <b>Price:</b> ₹" + item.price + "\n" +
            "🔑 <b>Key:</b> <code>" + item.key + "</code>\n" +
            "━━━━━━━━━━━━━━\n";
}

// 6. 🎛️ SMART PAGINATION BUTTONS
var row1 = [];
var row2 = [];

if(page > 1) {
    row1.push({title: "↩️ First", command: "/purchases 1"});
    row1.push({title: "⬅️ Prev", command: "/purchases " + (page-1)});
    var minus5 = (page - 5 < 1) ? 1 : page - 5;
    row1.push({title: "↖️ -5", command: "/purchases " + minus5});
}

if(page < totalPages) {
    row2.push({title: "➡️ Next", command: "/purchases " + (page+1)});
    var plus5 = (page + 5 > totalPages) ? totalPages : page + 5;
    row2.push({title: "↗️ +5", command: "/purchases " + plus5});
    row2.push({title: "↪️ Last", command: "/purchases " + totalPages});
}

var buttons = [];
if(row1.length > 0) buttons.push(row1);
if(row2.length > 0) buttons.push(row2);

// Add the Back button at the very bottom
buttons.push([ { title: "⬅️ Back to Menu", command: "/start" } ]);

// 7. SMOOTH REFRESH FIX
// Only edit the message if we are actively using the Next/Prev buttons
if(request.data && params) {
    Bot.editMessage(report, request.message.message_id);
    Bot.editInlineKeyboard(buttons, request.message.message_id);
} else {
    Bot.sendInlineKeyboard(buttons, report, {parse_mode: "HTML"});
}

