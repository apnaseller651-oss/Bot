/*CMD
  command: /firewall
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

/* Command: /firewall */

var admin_id = 7796505947; 
if (chat.chatid != admin_id) { return; }

// These are the common hidden variables that free templates use to store virus ads.
// We are aggressively overwriting them so the virus has nothing to send.
var spamProperties = [
  "ad_text", "sponsor", "broadcast_url", "auto_post", 
  "global_ad", "spam_msg", "bg_run", "timer", "nurox_link",
  "promo_msg", "system_update", "claim_bonus"
];

var wipedCount = 0;

for (var i = 0; i < spamProperties.length; i++) {
  Bot.setProperty(spamProperties[i], null, "string");
  wipedCount++;
}

Bot.sendMessage("🛡️ <b>FIREWALL ACTIVATED</b>\n" +
                "━━━━━━━━━━━━━━\n" +
                "✅ Wiped " + wipedCount + " hidden ad memory banks.\n\n" +
                "<i>If the virus tries to run now, it will find an empty text box and fail to send the ad.</i>", 
                {parse_mode: "HTML"});
