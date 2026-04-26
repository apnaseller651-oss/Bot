/*CMD
  command: /menu_ack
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

/* Command: /menu_ack */

var msg = "👑 <b>AIM CARROM KING - SUBSCRIPTIONS</b>\n" +
          "━━━━━━━━━━━━━━\n" +
          "Select your preferred hack version below.\n\n" +
          "🎮 <b>Autoplay Normal:</b> Standard Auto-Aim.\n" +
          "👑 <b>Autoplay Queue:</b> Advanced Auto-Play with Queue bypass.\n\n" +
          "👇 <i>Choose an option:</i>";

var buttons = [
  [ {title: "🎮 Autoplay Normal", command: "/menu_ack_type normal"} ],
  [ {title: "👑 Autoplay Queue", command: "/menu_ack_type queue"} ],
  [ {title: "⬅️ Back to Shop", command: "/start"} ]
];

Bot.sendInlineKeyboard(buttons, msg, {parse_mode: "HTML"});
