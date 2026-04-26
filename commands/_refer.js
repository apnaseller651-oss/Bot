/*CMD
  command: /refer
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

/* Command: /refer */

var userId = chat.chatid;
var botUsername = "mrsellerr_bot"; 

var refLink = "https://t.me/" + botUsername + "?start=ref" + userId;
var totalRefs = Bot.getProperty("ref_count_" + userId, 0);
var totalEarned = Bot.getProperty("ref_earned_" + userId, 0);

var msg = "🤝 <b>PREMIUM AFFILIATE PROGRAM</b>\n" +
          "━━━━━━━━━━━━━━\n" +
          "Invite friends and earn a <b>₹10.00 Bonus</b> directly into your wallet!\n\n" +
          "🎯 <b>How it works:</b>\n" +
          "1. Share your unique invite link.\n" +
          "2. Your friend joins the bot.\n" +
          "3. Once they deposit a total of <b>₹200 or more</b>, you get paid instantly!\n\n" +
          "🔗 <b>Your Unique Invite Link:</b>\n<code>" + refLink + "</code>\n\n" +
          "📊 <b>Your Affiliate Stats:</b>\n" +
          "👥 <b>Qualified Invites:</b> " + totalRefs + "\n" +
          "💰 <b>Total Earned:</b> ₹" + parseFloat(totalEarned).toFixed(2) + "\n\n" +
          "⚠️ <i>Note: Creating fake accounts or self-referring will trigger an automatic permanent ban.</i>";

var btns = { inline_keyboard: [[ { text: "📤 Share Link", url: "https://t.me/share/url?url=" + encodeURIComponent(refLink) + "&text=" + encodeURIComponent("Get the best premium gaming tools instantly from MR SELLER! 🚀") } ]] };

Api.sendMessage({ chat_id: userId, text: msg, parse_mode: "HTML", reply_markup: btns });

