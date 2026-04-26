/*CMD
  command: /menu_snake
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

/* Command: /menu_snake */

var msg = "🐍 <b>SNAKE ENGINE - GAME SELECTION</b>\n" +
          "━━━━━━━━━━━━━━\n" +
          "Select the game you want to purchase a Snake Engine key for:\n\n" +
          "👇 <i>Choose an option:</i>";

var buttons = [
  [ {title: "🎯 Carrom Pool", command: "/snake_durations carrom"} ],
  [ {title: "🎱 8 Ball Pool", command: "/snake_durations 8"} ],
  [ {title: "⚽ Soccer Star", command: "/snake_durations soccer"} ],
  [ {title: "⬅️ Back to Shop", command: "/start"} ]
];

Bot.sendInlineKeyboard(buttons, msg, {parse_mode: "HTML"});

