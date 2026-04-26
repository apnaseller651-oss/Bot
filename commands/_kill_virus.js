/*CMD
  command: /kill_virus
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

/* Command: /kill_virus */

var admin_id = 7796505947; 
if (chat.chatid != admin_id) { return; }

// 1. WIPE VIRUS DATA
// We set all possible virus variables to NULL.
// When the virus tries to read these, it will fail and stop looping.
Bot.setProperty("broadcast", null);
Bot.setProperty("broadcast_message", null);
Bot.setProperty("ad_timer", null);
Bot.setProperty("timer", null);
Bot.setProperty("check", null);
Bot.setProperty("guard_timer", null);
Bot.setProperty("referral_timer", null);
Bot.setProperty("referral_link", null);
Bot.setProperty("db_version", null);

// 2. STOP "GUARD" & "SECURITY" FAKE MODES
Bot.setProperty("guard_active", null);
Bot.setProperty("security_check", null);

Bot.sendMessage("🛑 <b>VIRUS DATA DELETED.</b>\n" +
                "━━━━━━━━━━━━━━\n" +
                "I have wiped the memory of the virus.\n" +
                "The ads should stop now because the bot no longer knows what to send.\n\n" +
                "⚠️ <b>FINAL CHECK:</b>\n" +
                "If ads STILL come, it means there is a <b>Hidden Command</b> in your list.\n" +
                "Check your commands list for names like: <code>check</code>, <code>verify</code>, or <code>system</code>.", 
                {parse_mode: "HTML"});
