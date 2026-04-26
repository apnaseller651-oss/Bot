/*CMD
  command: /all_deposits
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

/* Command: /all_deposits */

var admin_id = 7796505947;
if (chat.chatid != admin_id) { return; }

var page = parseInt(params) || 1; 
var globalDepJSON = Bot.getProperty("global_deposits");
var list = [];
try { if(globalDepJSON) list = JSON.parse(globalDepJSON); } catch(e){}

if (list.length === 0) {
    Bot.sendMessage("📂 <b>No deposits recorded yet.</b>", {parse_mode: "HTML"});
    return;
}

var perPage = 10; // Shows 10 deposits per page
var totalPages = Math.ceil(list.length / perPage);

if (page > totalPages) page = totalPages;
if (page < 1) page = 1;

var start = (page - 1) * perPage;
var end = start + perPage;

var msg = "🏦 <b>GLOBAL DEPOSIT LOGS</b> (Page " + page + "/" + totalPages + ")\n━━━━━━━━━━━━━━\n";

for (var i = start; i < end && i < list.length; i++) {
    msg += "👤 ID: <code>" + list[i].user + "</code>\n" +
           "💰 <b>₹" + list[i].amount + "</b> | UTR: <code>" + list[i].utr + "</code>\n" +
           "🕒 " + list[i].date + "\n──────────────\n";
}

var buttons = [];
var row = [];

// Pagination Buttons
if (page > 1) { row.push({ text: "⬅️ Prev", command: "/all_deposits " + (page - 1) }); }
if (page < totalPages) { row.push({ text: "Next ➡️", command: "/all_deposits " + (page + 1) }); }
if (row.length > 0) { buttons.push(row); }

// Smart Edit Message (updates smoothly instead of sending a new message)
if (request.data) {
    Bot.editMessage(msg, request.message.message_id);
    Bot.editInlineKeyboard(buttons, request.message.message_id);
} else {
    Bot.sendInlineKeyboard(buttons, msg, {parse_mode: "HTML"});
}
