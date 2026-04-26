/*CMD
  command: /snake_durations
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

/* Command: /snake_durations */

var game_code = params;

if (!game_code) {
  Bot.sendMessage("❌ <b>Session Expired.</b> Please start again.", {parse_mode: "HTML"}); 
  return;
}

var msg = "";
var buttons = [];

if (game_code == "carrom") {
  msg = "🎯 <b>SNAKE ENGINE: CARROM POOL</b>\n━━━━━━━━━━━━━━\nSelect a duration below to purchase an instant key:\n\n👇 <i>Choose your plan:</i>";
  buttons = [
    [ {title: "💎 3 Days - ₹230", command: "/select_game carrom 3"} ],
    [ {title: "💎 10 Days - ₹550", command: "/select_game carrom 10"} ],
    [ {title: "💎 30 Days - ₹1100", command: "/select_game carrom 30"} ],
    [ {title: "💎 90 Days - ₹2900", command: "/select_game carrom 90"} ],
    [ {title: "⬅️ Back", command: "/menu_snake"} ]
  ];
} 
else if (game_code == "8") {
  msg = "🎱 <b>SNAKE ENGINE: 8 BALL POOL</b>\n━━━━━━━━━━━━━━\nSelect a duration below to purchase an instant key:\n\n👇 <i>Choose your plan:</i>";
  buttons = [
    [ {title: "💎 3 Days - ₹500", command: "/select_game 8 3"} ],
    [ {title: "💎 10 Days - ₹1200", command: "/select_game 8 10"} ],
    [ {title: "💎 30 Days - ₹2400", command: "/select_game 8 30"} ],
    [ {title: "💎 90 Days - ₹7500", command: "/select_game 8 90"} ],
    [ {title: "⬅️ Back", command: "/menu_snake"} ]
  ];
} 
else if (game_code == "soccer") {
  msg = "⚽ <b>SNAKE ENGINE: SOCCER STAR</b>\n━━━━━━━━━━━━━━\nSelect a duration below to purchase an instant key:\n\n👇 <i>Choose your plan:</i>";
  buttons = [
    [ {title: "💎 3 Days - ₹250", command: "/select_game soccer 3"} ],
    [ {title: "💎 10 Days - ₹600", command: "/select_game soccer 10"} ],
    [ {title: "💎 30 Days - ₹1200", command: "/select_game soccer 30"} ],
    [ {title: "⬅️ Back", command: "/menu_snake"} ]
  ];
}

Bot.sendInlineKeyboard(buttons, msg, {parse_mode: "HTML"});

