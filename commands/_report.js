/*CMD
  command: /report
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

/* Command: /report */

// 1. Anti-spam Check (5 Minutes)
var lastReport = User.getProperty("last_report_time");
var currentTime = new Date().getTime();

if (lastReport && (currentTime - lastReport < 300000)) {
  var remaining = Math.ceil((300000 - (currentTime - lastReport)) / 60000);
  Bot.sendMessage("⏳ <b>Limit Reached</b>\n\nYou have recently submitted a report.\nPlease wait <b>" + remaining + " minutes</b> before contacting support again.", {parse_mode: "HTML"});
  return;
}

// 2. Professional Prompt (Clears old buttons & Shows instructions)
// We use Bot.sendKeyboard with "" to ensure the user has a clean typing area
Bot.sendKeyboard("", "📝 <b>New Support Request</b>\n" +
                     "━━━━━━━━━━━━━━\n" +
                     "Please describe your issue below. Our team will review it shortly.\n\n" +
                     "✅ <b>Helpful Details:</b>\n" +
                     "• Payment UTR / Screenshot\n" +
                     "• Game Name & Duration\n" +
                     "• Exact Error Message\n\n" +
                     "👇 <i>Type your message or upload a photo now:</i>");

// 3. Force Bot to Wait for Reply
Bot.run({
  command: "/submit_report",
  options: { wait_for_reply: true }
});

