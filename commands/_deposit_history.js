/*CMD
  command: /deposit_history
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

/* Command: /deposit_history */

// 1. Get the Current Page (Defaults to 1)
var page = params ? parseInt(params) : 1;

// 2. Get the Deposit List
var userDepJSON = Bot.getProperty("deposits_" + chat.chatid);
var list = [];
try { if(userDepJSON) list = JSON.parse(userDepJSON); } catch(e){}

// 3. Handle Empty History
if (!list || list.length === 0) {
    var emptyMsg = "🧾 <b>No Deposit History Found</b>\n" +
                   "━━━━━━━━━━━━━━\n" +
                   "You haven't made any successful deposits yet.";
    var emptyBtn = [[ { title: "⬅️ Back to Menu", command: "/start" } ]];
    
    // FIX: Only edit if we are turning pages. Otherwise, send new!
    if (request.data && params) {
        Bot.editMessage(emptyMsg, request.message.message_id);
        Bot.editInlineKeyboard(emptyBtn, request.message.message_id);
    } else {
        Bot.sendInlineKeyboard(emptyBtn, emptyMsg, { parse_mode: "HTML" });
    }
    return;
}

// 4. PAGINATION MATH
var perPage = 5; // Shows 5 deposits per page
var totalPages = Math.ceil(list.length / perPage);

if(page < 1) page = 1;
if(page > totalPages) page = totalPages;

var start = (page - 1) * perPage;
var end = start + perPage;

// 5. Build the Deposit Page
var msg = "🧾 <b>Your Deposit History</b>\n" +
          "<i>Page " + page + " of " + totalPages + "</i>\n" +
          "━━━━━━━━━━━━━━\n";

for(var i = start; i < end && i < list.length; i++) {
    msg += "💰 <b>₹" + list[i].amount + "</b> | 📅 " + list[i].date + "\n" +
           "🧾 UTR: <code>" + list[i].utr + "</code>\n" +
           "──────────────\n";
}

// 6. 🎛️ SMART PAGINATION BUTTONS
var row1 = [];
var row2 = [];

if(page > 1) {
    row1.push({title: "↩️ First", command: "/deposit_history 1"});
    row1.push({title: "⬅️ Prev", command: "/deposit_history " + (page-1)});
    var minus5 = (page - 5 < 1) ? 1 : page - 5;
    row1.push({title: "↖️ -5", command: "/deposit_history " + minus5});
}

if(page < totalPages) {
    row2.push({title: "➡️ Next", command: "/deposit_history " + (page+1)});
    var plus5 = (page + 5 > totalPages) ? totalPages : page + 5;
    row2.push({title: "↗️ +5", command: "/deposit_history " + plus5});
    row2.push({title: "↪️ Last", command: "/deposit_history " + totalPages});
}

var buttons = [];
if(row1.length > 0) buttons.push(row1);
if(row2.length > 0) buttons.push(row2);

// Add the Back button at the very bottom
buttons.push([ { title: "⬅️ Back to Menu", command: "/start" } ]);

// 7. SMOOTH REFRESH FIX
// Only edit the message if we are actively using the Next/Prev buttons
if(request.data && params) {
    Bot.editMessage(msg, request.message.message_id);
    Bot.editInlineKeyboard(buttons, request.message.message_id);
} else {
    Bot.sendInlineKeyboard(buttons, msg, {parse_mode: "HTML"});
}

