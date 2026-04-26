/*CMD
  command: /download_app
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

/* Command: /download_app */

var title = "📥 <b>Download Center</b>\n" +
            "━━━━━━━━━━━━━━\n" +
            "Select the tool you want to download:\n\n" +
            "<i>All apps are safe and updated.</i>";

var buttons = [
  [ {title: "🐍 Snake Engine", command: "/get_apk snake"} ],
  [ {title: "8️⃣ Kos Engine", command: "/get_apk kos"} ],
  [ {title: "👑 Aim Carrom King", command: "/get_apk ack"} ],
  [ {title: "🧿 Bitaim+ Premium", command: "/get_apk bitaim"} ],
  [ {title: "⬅️ Back to Shop", command: "/start"} ]
];

Bot.sendInlineKeyboard(buttons, title, {parse_mode: "HTML"});
