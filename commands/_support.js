/*CMD
  command: /support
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

/* Command: /support */

// 1. Build a Professional Support Menu
var supportMsg = "🛠️ <b>MR SELLER - Support Center</b>\n" +
                 "━━━━━━━━━━━━━━\n" +
                 "Need assistance with a purchase, payment, or technical issue? Our team is here to help.\n\n" +
                 "🕒 <b>Response Time:</b> 10 Minutes - 2 Hours\n" +
                 "👤 <b>Admin:</b> @Mrsellerr22\n\n" +
                 "📢 <b>Main Channel:</b> @mrsellerofficial22\n" +
                 "📦 <b>Restock Updates:</b> @mrstockupdates\n" +
                 "━━━━━━━━━━━━━━\n" +
                 "👇 <i>Choose an option below:</i>";

// 2. Add Interactive Buttons
var buttons = [
  [ { title: "📝 Open Support Ticket", command: "/report" } ],
  [ { title: "📢 Main Channel", url: "https://t.me/mrsellerofficial22" }, { title: "📦 Restocks", url: "https://t.me/mrstockupdates" } ],
  [ { title: "⬅️ Back to Menu", command: "/start" } ]
];

// 3. Send with Keyboard
Bot.sendInlineKeyboard(buttons, supportMsg, { parse_mode: "HTML" });

