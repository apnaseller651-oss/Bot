/*CMD
  command: /addkey_menu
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

/* Command: /addkey_menu */
var admin_id = 7796505947; 
if (chat.chatid != admin_id) { return; }

var selection = params;

if (selection == "snake") {
   var msg = "➕ <b>RESTOCK: SNAKE ENGINE</b>\n━━━━━━━━━━━━━━\nWhich game are you adding keys for?";
   var buttons = [
     [ {title: "🎯 Carrom Pool", command: "/addkey_game carrom"} ],
     [ {title: "🎱 8 Ball Pool", command: "/addkey_game 8"} ],
     [ {title: "⚽ Soccer Star", command: "/addkey_game soccer"} ],
     [ {title: "⬅️ Back", command: "/addkey"} ]
   ];
   Bot.sendInlineKeyboard(buttons, msg, {parse_mode: "HTML"});
   
} else if (selection == "kos") {
   var msg = "➕ <b>RESTOCK: KOS ENGINE</b>\n━━━━━━━━━━━━━━\nWhich game are you adding keys for?";
   var buttons = [
     [ {title: "🎯 Carrom Pool", command: "/addkey_menu kos_carrom"} ],
     [ {title: "🟢 8BP (Lite Premium)", command: "/addkey_menu kos_8lite"} ],
     [ {title: "🔴 8BP (Full Premium)", command: "/addkey_menu kos_8full"} ],
     [ {title: "⬅️ Back", command: "/addkey"} ]
   ];
   Bot.sendInlineKeyboard(buttons, msg, {parse_mode: "HTML"});

} else if (selection == "kos_carrom") {
   var msg = "➕ <b>RESTOCK: KOS (Carrom)</b>\n━━━━━━━━━━━━━━\nSelect the duration:";
   var buttons = [
     [ {title: "⏱️ 1 Day", command: "/addkey_listen kos 1"}, {title: "📅 7 Days", command: "/addkey_listen kos 7"} ],
     [ {title: "📆 15 Days", command: "/addkey_listen kos 15"}, {title: "🗓️ 30 Days", command: "/addkey_listen kos 30"} ],
     [ {title: "⬅️ Back", command: "/addkey_menu kos"} ]
   ];
   Bot.sendInlineKeyboard(buttons, msg, {parse_mode: "HTML"});

} else if (selection == "kos_8lite") {
   var msg = "➕ <b>RESTOCK: KOS (8BP LITE)</b>\n━━━━━━━━━━━━━━\nSelect the duration:";
   var buttons = [
     [ {title: "⏱️ 1 Day", command: "/addkey_listen kos8lite 1"}, {title: "📅 7 Days", command: "/addkey_listen kos8lite 7"} ],
     [ {title: "📆 15 Days", command: "/addkey_listen kos8lite 15"}, {title: "🗓️ 30 Days", command: "/addkey_listen kos8lite 30"} ],
     [ {title: "⬅️ Back", command: "/addkey_menu kos"} ]
   ];
   Bot.sendInlineKeyboard(buttons, msg, {parse_mode: "HTML"});

} else if (selection == "kos_8full") {
   var msg = "➕ <b>RESTOCK: KOS (8BP FULL)</b>\n━━━━━━━━━━━━━━\nSelect the duration:";
   var buttons = [
     [ {title: "⏱️ 1 Day", command: "/addkey_listen kos8full 1"}, {title: "📅 7 Days", command: "/addkey_listen kos8full 7"} ],
     [ {title: "📆 15 Days", command: "/addkey_listen kos8full 15"}, {title: "🗓️ 30 Days", command: "/addkey_listen kos8full 30"} ],
     [ {title: "⬅️ Back", command: "/addkey_menu kos"} ]
   ];
   Bot.sendInlineKeyboard(buttons, msg, {parse_mode: "HTML"});
}

