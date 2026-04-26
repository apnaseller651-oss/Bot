/*CMD
  command: /reset_all_history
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

/* Command: /reset_all_history */
var admin_id = 7796505947; 

if (chat.chatid != admin_id) { return; }

var userList = Bot.getProperty("all_users", []);

if (userList.length == 0) {
  Bot.sendMessage("⚠️ No users found in database.");
  return;
}

var count = 0;
for (var i = 0; i < userList.length; i++) {
  var userId = parseInt(userList[i]); // Ensure it is a number
  
  // Directly targeting the property for existing users
  Bot.setProperty("purchase_history_" + userId, "[]", "string");
  count++;
}

Bot.sendMessage("✅ Reset history for " + count + " users.");

