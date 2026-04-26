/*CMD
  command: /leaderboard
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

/* Command: /leaderboard */

var totalStars = Bot.getProperty("total_5_star_ratings", 0);

var boardMsg = "🏆 <b>MR SELLER - Service Reputation</b>\n" +
               "━━━━━━━━━━━━━━━━━━\n" +
               "🌟 <b>Total 5-Star Ratings:</b> " + totalStars + "\n" +
               "🛡️ <b>Trust Level:</b> " + (totalStars > 10 ? "Verified Seller" : "Rising Star") + "\n\n" +
               "<i>We take pride in providing the best support for Carrom Pool and 8 Ball Pool users!</i>";

Bot.sendMessage(boardMsg);
