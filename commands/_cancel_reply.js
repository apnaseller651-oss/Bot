/*CMD
  command: /cancel_reply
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

/* Command: /cancel_reply */

var admin_id = 7796505947; 
if (chat.chatid != admin_id) { return; }

// Clear the saved target ID
User.setProperty("admin_reply_target", null);

// Clear the listening mode
Bot.runCommand(""); 

Bot.sendMessage("🛑 <b>Reply Cancelled.</b>\nThe bot is no longer listening for a response.", {parse_mode: "HTML"});

