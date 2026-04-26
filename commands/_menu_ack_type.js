/*CMD
  command: /menu_ack_type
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

/* Command: /menu_ack_type */

var type = params; 

if (type == "normal") {
    var msg = "🎮 <b>ACK: AUTOPLAY NORMAL</b>\n" +
              "━━━━━━━━━━━━━━\n" +
              "Select your subscription duration below:\n\n" +
              "👇 <i>Choose a plan:</i>";
              
    var buttons = [
      [ {title: "⏱️ 3 Days - ₹250", command: "/select_ack ACK Normal (3 Days)|250"} ],
      [ {title: "📅 1 Week - ₹450", command: "/select_ack ACK Normal (1 Week)|450"} ],
      [ {title: "🗓️ 1 Month - ₹1250", command: "/select_ack ACK Normal (1 Month)|1250"} ],
      [ {title: "🏆 3 Months - ₹2500", command: "/select_ack ACK Normal (3 Months)|2500"} ],
      [ {title: "⬅️ Back", command: "/menu_ack"} ]
    ];
    Bot.sendInlineKeyboard(buttons, msg, {parse_mode: "HTML"});
    
} else if (type == "queue") {
    var msg = "👑 <b>ACK: AUTOPLAY QUEUE</b>\n" +
              "━━━━━━━━━━━━━━\n" +
              "Select your subscription duration below:\n\n" +
              "👇 <i>Choose a plan:</i>";
              
    var buttons = [
      [ {title: "⏱️ 3 Days - ₹350", command: "/select_ack ACK Queue (3 Days)|350"} ],
      [ {title: "📅 1 Week - ₹550", command: "/select_ack ACK Queue (1 Week)|550"} ],
      [ {title: "🗓️ 1 Month - ₹1450", command: "/select_ack ACK Queue (1 Month)|1450"} ],
      [ {title: "🏆 3 Months - ₹3000", command: "/select_ack ACK Queue (3 Months)|3000"} ],
      [ {title: "⬅️ Back", command: "/menu_ack"} ]
    ];
    Bot.sendInlineKeyboard(buttons, msg, {parse_mode: "HTML"});
}
