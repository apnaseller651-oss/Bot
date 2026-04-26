/*CMD
  command: /kos_menu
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

/* Command: /kos_menu */

var selection = params;

if (selection == "carrom") {
  var msg = "🎯 <b>KOS ENGINE: CARROM POOL</b>\n━━━━━━━━━━━━━━\nSelect a duration below to purchase an instant activation key.\n\n👇 <i>Choose your plan:</i>";
  var buttons = [
    [ {title: "⏱️ 24 Hours - ₹140", command: "/buy_kos kos 1 140"} ],
    [ {title: "📅 7 Days - ₹370", command: "/buy_kos kos 7 370"} ],
    [ {title: "📆 15 Days - ₹650", command: "/buy_kos kos 15 650"} ],
    [ {title: "🗓️ 30 Days - ₹1300", command: "/buy_kos kos 30 1300"} ],
    [ {title: "⬅️ Back", command: "/menu_kos"} ]
  ];
  Bot.sendInlineKeyboard(buttons, msg, {parse_mode: "HTML"});
}
else if (selection == "8bp") {
  var msg = "🎱 <b>KOS ENGINE: 8 BALL POOL</b>\n━━━━━━━━━━━━━━\nSelect your premium tier:\n\n" +
            "🟢 <b>Lite Premium:</b> Manual Play Only\n" +
            "🔴 <b>Full Premium:</b> AutoPlay + AutoQueue\n\n" +
            "👇 <i>Choose a tier:</i>";
  var buttons = [
    [ {title: "🟢 Lite Premium (Manual)", command: "/kos_menu 8bp_lite"} ],
    [ {title: "🔴 Full Premium (Auto)", command: "/kos_menu 8bp_full"} ],
    [ {title: "⬅️ Back", command: "/menu_kos"} ]
  ];
  Bot.sendInlineKeyboard(buttons, msg, {parse_mode: "HTML"});
}
else if (selection == "8bp_lite") {
  var msg = "🟢 <b>8BP: LITE PREMIUM (Manual)</b>\n━━━━━━━━━━━━━━\nSelect a duration below:\n\n👇 <i>Choose your plan:</i>";
  var buttons = [
    [ {title: "⏱️ 1 Day - ₹150", command: "/buy_kos kos8lite 1 150"} ],
    [ {title: "📅 7 Days - ₹500", command: "/buy_kos kos8lite 7 500"} ],
    [ {title: "📆 15 Days - ₹800", command: "/buy_kos kos8lite 15 800"} ],
    [ {title: "🗓️ 30 Days - ₹1400", command: "/buy_kos kos8lite 30 1400"} ],
    [ {title: "⬅️ Back", command: "/kos_menu 8bp"} ]
  ];
  Bot.sendInlineKeyboard(buttons, msg, {parse_mode: "HTML"});
}
else if (selection == "8bp_full") {
  var msg = "🔴 <b>8BP: FULL PREMIUM (Auto)</b>\n━━━━━━━━━━━━━━\nSelect a duration below:\n\n👇 <i>Choose your plan:</i>";
  var buttons = [
    [ {title: "⏱️ 1 Day - ₹200", command: "/buy_kos kos8full 1 200"} ],
    [ {title: "📅 7 Days - ₹600", command: "/buy_kos kos8full 7 600"} ],
    [ {title: "📆 15 Days - ₹1100", command: "/buy_kos kos8full 15 1100"} ],
    [ {title: "🗓️ 30 Days - ₹1800", command: "/buy_kos kos8full 30 1800"} ],
    [ {title: "⬅️ Back", command: "/kos_menu 8bp"} ]
  ];
  Bot.sendInlineKeyboard(buttons, msg, {parse_mode: "HTML"});
}

