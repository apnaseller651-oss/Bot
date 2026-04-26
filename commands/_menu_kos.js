/*CMD
  command: /menu_kos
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

/* Command: /menu_kos */

var msg = "8️⃣ <b>KOS ENGINE - GAME SELECTION</b>\n" +
          "━━━━━━━━━━━━━━\n" +
          "Select the game you want to purchase a Kos Engine key for:\n\n" +
          "👇 <i>Choose an option:</i>";

var buttons = [
  [ {title: "🎯 Carrom Pool", command: "/kos_menu carrom"} ],
  [ {title: "🎱 8 Ball Pool", command: "/kos_menu 8bp"} ],
  [ {title: "⬅️ Back to Shop", command: "/start"} ]
];

Bot.sendInlineKeyboard(buttons, msg, {parse_mode: "HTML"});

