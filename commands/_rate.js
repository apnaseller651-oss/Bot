/*CMD
  command: /rate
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

/* Command: /rate */

// 1. Check if already rated
if (User.getProperty("already_rated")) {
  Bot.sendMessage("😊 <b>Already Rated!</b>\n\nYou have already submitted your feedback. Thank you!", {parse_mode: "HTML"});
  return;
}

// 2. Define the Rating Buttons
var title = "🌟 <b>Rate Our Service</b>\n" +
            "━━━━━━━━━━━━━━\n" +
            "How was your experience with <b>MR SELLER</b>?\n" +
            "<i>Please select a rating below:</i>";

var buttons = [
  [ 
    {title: "⭐ 1", command: "/save_rating 1"}, 
    {title: "⭐⭐ 2", command: "/save_rating 2"},
    {title: "⭐⭐⭐ 3", command: "/save_rating 3"} 
  ],
  [ 
    {title: "⭐⭐⭐⭐ 4", command: "/save_rating 4"}, 
    {title: "⭐⭐⭐⭐⭐ 5", command: "/save_rating 5"} 
  ]
];

Bot.sendInlineKeyboard(buttons, title, {parse_mode: "HTML"});

