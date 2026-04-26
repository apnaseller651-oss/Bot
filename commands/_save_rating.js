/*CMD
  command: /save_rating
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

/* Command: /save_rating */

var admin_id = 7796505947; // ✅ Your Real ID

// 1. Double-Check Lock (Prevents double clicking)
if (User.getProperty("already_rated")) {
  Bot.sendMessage("⚠️ You have already rated us.");
  return;
}

var stars = params; // Gets "1", "2", "5" etc. from the button

// 2. GLOBAL STATISTICS
var totalRatings = Bot.getProperty("total_ratings_count", 0);
Bot.setProperty("total_ratings_count", totalRatings + 1, "integer");

if (stars == "5") {
  var totalFiveStars = Bot.getProperty("total_5_star_ratings", 0);
  Bot.setProperty("total_5_star_ratings", totalFiveStars + 1, "integer");
}

// 3. NOTIFY ADMIN
Api.sendMessage({
  chat_id: admin_id,
  text: "🌟 <b>NEW RATING!</b>\n" +
        "━━━━━━━━━━━━━━\n" +
        "👤 <b>User:</b> " + user.first_name + " (ID: <code>" + chat.chatid + "</code>)\n" +
        "⭐ <b>Score:</b> " + stars + "/5 Stars",
  parse_mode: "HTML"
});

// 4. UPDATE USER MESSAGE (Cool Effect)
// This replaces the buttons with a Thank You message
Bot.editMessage("✅ <b>Thank You!</b>\n" +
                "━━━━━━━━━━━━━━\n" +
                "Your <b>" + stars + "-Star</b> rating has been recorded.\n\n" +
                "<i>We appreciate your support for MR SELLER!</i>", 
                request.message.message_id);

// 5. LOCK USER
User.setProperty("already_rated", true, "boolean");

