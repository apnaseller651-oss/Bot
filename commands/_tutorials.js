/*CMD
  command: /tutorials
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

/* Command: /tutorials */

var msg = "📺 <b>MR SELLER TUTORIALS</b>\n" +
          "━━━━━━━━━━━━━━\n" +
          "Learn exactly how to set up and use your premium tools.\n\n" +
          "👇 <i>Select a game below to watch the official YouTube guide:</i>";

// Using 'url' instead of 'command' opens the video directly in the YouTube app!
var buttons = [
  [ {title: "🐍 Snake Engine", url: "https://youtu.be/uLVrvExGua8?si=0h6R7w4PG-y8zRul"} ],
  [ {title: "8️⃣ Kos Engine", url: "https://youtu.be/Af6thqeWtaY?si=XDiXU5hfoNwsvB_u"} ],
  [ {title: "👑 Aim Carrom King", url: "https://youtu.be/RiKjPorKNkE?si=-iQqtYiC4yL5-Z0V"} ],
  [ {title: "🧿 Bitaim+ Premium", url: "https://youtube.com/shorts/-wEr8NnQ5do?si=vCCiZk9YrHiVri0A"} ],
  [ {title: "⬅️ Back to Help", command: "/help"} ]
];

Bot.sendInlineKeyboard(buttons, msg, {parse_mode: "HTML"});
