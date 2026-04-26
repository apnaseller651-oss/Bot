/*CMD
  command: /addkey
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

/* Command: /addkey */
var admin_id = 7796505947; 
if (chat.chatid != admin_id) { return; }

var msg = "➕ <b>RESTOCK INVENTORY</b>\n━━━━━━━━━━━━━━\nWhich game do you want to add keys for?";
var buttons = [
  [ {title: "🐍 Snake Engine", command: "/addkey_menu snake"} ],
  [ {title: "8️⃣ Kos Engine", command: "/addkey_menu kos"} ]
];
Bot.sendInlineKeyboard(buttons, msg, {parse_mode: "HTML"});

