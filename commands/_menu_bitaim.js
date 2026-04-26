/*CMD
  command: /menu_bitaim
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

/* Command: /menu_bitaim */

var msg = "🧿 <b>Bitaim+ Premium Plans</b>\n" +
          "━━━━━━━━━━━━━━\n" +
          "Choose your preferred subscription type below:\n\n" +
          "🟢 <b>Private Account Activation</b>\n" +
          "<i>(Admin activates Premium directly on your personal Gmail)</i>\n\n" +
          "👥 <b>Shared Account</b>\n" +
          "<i>(Instantly receive a shared login ID and password)</i>\n\n" +
          "👇 <i>Select a plan:</i>";

var buttons = [
  [ {title: "🗓️ 1 Week - ₹59", command: "/buy_bitaim_private 7 59"} ],
  [ {title: "🗓️ 1 Month - ₹149", command: "/buy_bitaim_private 30 149"} ],
  [ {title: "🗓️ 3 Months - ₹359", command: "/buy_bitaim_private 90 359"} ],
  [ {title: "💎 Lifetime - ₹1999", command: "/buy_bitaim_private Lifetime 1999"} ],
  [ {title: "👥 Shared Account", command: "/bitaim_shared"} ],
  [ {title: "⬅️ Back", command: "/start"} ]
];

Bot.sendInlineKeyboard(buttons, msg, {parse_mode: "HTML"});

