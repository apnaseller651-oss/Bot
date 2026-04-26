/*CMD
  command: /admin_dash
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

/* Command: /admin_dash */
var admin_id = 7796505947;
if(chat.chatid != admin_id) { return; }

var page = params ? parseInt(params) : 1;
var rawList = Bot.getProperty("all_users", []);
var list = [];
try { list = (typeof rawList == "string") ? JSON.parse(rawList) : rawList; } catch(e){ list = []; }

if(list.length == 0) {
    Bot.sendMessage("❌ <b>No users found in database.</b>", {parse_mode: "HTML"});
    return;
}

var perPage = 5; // Shows 5 users per page
var totalPages = Math.ceil(list.length / perPage);

if(page < 1) page = 1;
if(page > totalPages) page = totalPages;

var start = (page - 1) * perPage;
var end = start + perPage;

// Fetch global sales to count purchases quickly
var globalSalesJSON = Bot.getProperty("sales_history_v2");
var globalSales = [];
try{ if(globalSalesJSON) globalSales = JSON.parse(globalSalesJSON); }catch(e){}

var msg = "📊 <b>MASTER USER DASHBOARD</b>\n" +
          "<i>Page " + page + " of " + totalPages + "</i>\n" +
          "━━━━━━━━━━━━━━\n";

for(var i=start; i<end && i<list.length; i++){
    var uid = list[i];
    var bal = parseFloat(Bot.getProperty("wallet_v1_" + uid) || 0).toFixed(2);
    
    // Calculate total deposited money for this user
    var depsJSON = Bot.getProperty("deposits_" + uid);
    var deps = [];
    try{ if(depsJSON) deps = JSON.parse(depsJSON); }catch(e){}
    var totalDep = 0;
    for(var d=0; d<deps.length; d++) totalDep += parseFloat(deps[d].amount || 0);

    // Count purchases for this user
    var purchaseCount = 0;
    for(var s=0; s<globalSales.length; s++){
        if(globalSales[s].user_id == uid) purchaseCount++;
    }

    msg += "👤 <b>ID:</b> <code>" + uid + "</code>\n" +
           "💰 <b>Balance:</b> ₹" + bal + "\n" +
           "📥 <b>Deposits:</b> ₹" + totalDep.toFixed(2) + " (" + deps.length + "x)\n" +
           "🛒 <b>Purchases:</b> " + purchaseCount + " items\n" +
           "──────────────\n";
}

// 🎛️ SMART PAGINATION BUTTONS (Matches your image request)
var row1 = [];
var row2 = [];

if(page > 1) {
    row1.push({title: "↩️ First", command: "/admin_dash 1"});
    row1.push({title: "⬅️ Prev", command: "/admin_dash " + (page-1)});
    var minus5 = (page - 5 < 1) ? 1 : page - 5;
    row1.push({title: "↖️ -5", command: "/admin_dash " + minus5});
}

if(page < totalPages) {
    row2.push({title: "➡️ Next", command: "/admin_dash " + (page+1)});
    var plus5 = (page + 5 > totalPages) ? totalPages : page + 5;
    row2.push({title: "↗️ +5", command: "/admin_dash " + plus5});
    row2.push({title: "↪️ Last", command: "/admin_dash " + totalPages});
}

var buttons = [];
if(row1.length > 0) buttons.push(row1);
if(row2.length > 0) buttons.push(row2);

// Smooth refresh
if(request.data) {
    Bot.editMessage(msg, request.message.message_id);
    Bot.editInlineKeyboard(buttons, request.message.message_id);
} else {
    Bot.sendInlineKeyboard(buttons, msg, {parse_mode: "HTML"});
}

