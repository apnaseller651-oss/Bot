/*CMD
  command: /addkey_listen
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

/* Command: /addkey_listen */
var admin_id = 7796505947; 
if (chat.chatid != admin_id) { return; }

var args = params.split(" ");
User.setProperty("addkey_game", args[0], "string");
User.setProperty("addkey_days", args[1], "string");

var msg = "📝 <b>SEND KEYS NOW</b>\n━━━━━━━━━━━━━━\nGame: <b>" + args[0].toUpperCase() + " (" + args[1] + " Days)</b>\n\n" +
          "Send the key(s) you want to add below.\n" +
          "<i>Tip: You can send multiple keys by putting them on new lines or separating with a comma!</i>";
Bot.sendMessage(msg, {parse_mode: "HTML"});
Bot.run({command: "/addkey_process", options: {wait_for_reply: true}});

