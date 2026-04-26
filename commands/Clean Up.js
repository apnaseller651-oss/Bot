/*CMD
  command: Clean Up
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

/* Command: /fix_db */
var admin_id = 7796505947;
if (chat.chatid != admin_id) { return; }

var list = Bot.getProperty("all_users", []);
var unique = [];
for(var i=0; i<list.length; i++){
 if(unique.indexOf(list[i]) === -1) unique.push(list[i]);
}
Bot.setProperty("all_users", unique, "json");
Bot.sendMessage("✅ <b>Database Fixed!</b>\nDuplicates removed. Size reduced from " + list.length + " to " + unique.length, {parse_mode:"HTML"});

