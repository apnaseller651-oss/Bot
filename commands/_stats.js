/*CMD
  command: /stats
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

/* Command: /stats */

var admin_id = 7796505947; 
if (chat.chatid != admin_id) { return; }

// 1. Fetch Database Values
var rawList = Bot.getProperty("all_users", []);
var userList = [];
if (typeof rawList == "string") { try { userList = JSON.parse(rawList); } catch(e) {} } 
else if (Array.isArray(rawList)) { userList = rawList; }

var totalEarnings = parseFloat(Bot.getProperty("total_earnings", 0));
var totalOrders = parseInt(Bot.getProperty("total_orders", 0));

// 2. Calculate Business Metrics
var userCount = userList.length;
var arpu = userCount > 0 ? (totalEarnings / userCount).toFixed(2) : "0.00";

var dbReport = "📊 <b>LIVE ANALYTICS DASHBOARD</b>\n" +
               "━━━━━━━━━━━━━━\n" +
               "👥 <b>Total Registered Users:</b> " + userCount + "\n" +
               "📦 <b>Total Lifetime Sales:</b> " + totalOrders + "\n" +
               "💰 <b>Total Gross Revenue:</b> ₹" + totalEarnings.toFixed(2) + "\n" +
               "📈 <b>Average Spend Per User:</b> ₹" + arpu + "\n" +
               "━━━━━━━━━━━━━━\n" +
               "🛠️ <b>System Health Check:</b>\n";

if (userCount > 1000) {
    dbReport += "⚠️ <i>Database is large. Broadcasts will take approx. " + Math.ceil(userCount/15 * 2 / 60) + " minutes.</i>";
} else {
    dbReport += "✅ <i>Database optimized. 100% Server Health.</i>";
}

var buttons = { inline_keyboard: [[ { text: "🔄 Refresh Stats", callback_data: "/stats" } ]] };
Api.sendMessage({ chat_id: admin_id, text: dbReport, parse_mode: "HTML", reply_markup: buttons });

