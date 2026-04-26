/*CMD
  command: /checkstock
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

/* Command: /checkstock */
var admin_id = 7796505947; 
if (chat.chatid != admin_id) { return; }

var msg = "📦 <b>INVENTORY MANAGEMENT</b>\n━━━━━━━━━━━━━━\nSelect a product to view stock.";
var buttons = [
  [ {title: "🐍 Snake Engine", command: "/stock_view snake"} ],
  [ {title: "8️⃣ Kos Engine", command: "/stock_view kos"} ]
];
Bot.sendInlineKeyboard(buttons, msg, {parse_mode: "HTML"});

