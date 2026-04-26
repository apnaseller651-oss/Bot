/*CMD
  command: /createpromo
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

/* Command: /createpromo */
var admin_id = 7796505947;
if (chat.chatid != admin_id) { return; }

var p = params ? params.split(" ") : [];
if (p.length < 3) {
    return Bot.sendMessage("⚠️ <b>Format:</b> <code>/createpromo CODE AMOUNT USES</code>\nExample: <code>/createpromo YT50 50 100</code> (Gives ₹50 to the first 100 people)", {parse_mode: "HTML"});
}

var code = p[0].toUpperCase();
var amount = parseFloat(p[1]);
var limit = parseInt(p[2]);

var promoData = { amount: amount, limit: limit, users: [] };
Bot.setProperty("promo_" + code, JSON.stringify(promoData), "string");

Bot.sendMessage("✅ <b>PROMO CODE CREATED</b>\n━━━━━━━━━━━━━━\n🎟️ <b>Code:</b> <code>" + code + "</code>\n💰 <b>Value:</b> ₹" + amount + "\n👥 <b>Max Uses:</b> " + limit + "\n\n<i>Share this code with your users!</i>", {parse_mode: "HTML"});

