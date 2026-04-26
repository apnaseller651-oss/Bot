/*CMD
  command: /sales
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

/* Command: /sales */

var admin_id = 7796505947; 

// 1. Security Check
if (chat.chatid != admin_id) { return; }

// 2. Fetch Data
var totalEarnings = Bot.getProperty("total_earnings", 0);
var totalOrders = Bot.getProperty("total_orders", 0);
var lastRestock = Bot.getProperty("last_restock_date", "Never");

// 3. Display Report
Bot.sendMessage("📊 <b>MR SELLER - Revenue Report</b>\n" +
                "━━━━━━━━━━━━━━\n" +
                "💰 <b>Total Revenue:</b> ₹" + parseFloat(totalEarnings).toFixed(2) + "\n" +
                "📦 <b>Total Keys Sold:</b> " + totalOrders + "\n" +
                "📈 <b>Average Order:</b> ₹" + (totalOrders > 0 ? (totalEarnings / totalOrders).toFixed(2) : "0.00") + "\n" +
                "━━━━━━━━━━━━━━\n" +
                "🕒 <i>Report generated on: " + new Date().toLocaleString() + "</i>", 
                {parse_mode: "HTML"});

