/*CMD
  command: /addkey_game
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

/* Command: /addkey_game */
var admin_id = 7796505947; 
if (chat.chatid != admin_id) { return; }

var game = params;
var msg = "➕ <b>RESTOCK: " + game.toUpperCase() + "</b>\n━━━━━━━━━━━━━━\nSelect the duration:";
var buttons = [];

if (game == "soccer") {
   // Soccer Star only has 3, 10, 30
   buttons = [
     [ {title: "3 Days", command: "/addkey_listen soccer 3"}, {title: "10 Days", command: "/addkey_listen soccer 10"} ],
     [ {title: "30 Days", command: "/addkey_listen soccer 30"} ],
     [ {title: "⬅️ Back", command: "/addkey_menu snake"} ]
   ];
} else {
   // Carrom and 8 Ball have 3, 10, 30, 90
   buttons = [
     [ {title: "3 Days", command: "/addkey_listen " + game + " 3"}, {title: "10 Days", command: "/addkey_listen " + game + " 10"} ],
     [ {title: "30 Days", command: "/addkey_listen " + game + " 30"}, {title: "90 Days", command: "/addkey_listen " + game + " 90"} ],
     [ {title: "⬅️ Back", command: "/addkey_menu snake"} ]
   ];
}

Bot.sendInlineKeyboard(buttons, msg, {parse_mode: "HTML"});

