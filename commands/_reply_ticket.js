/*CMD
  command: /reply_ticket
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

/* Command: /reply_ticket */

var admin_id = 7796505947; 
if (chat.chatid != admin_id) { return; }

var targetId = params; // Gets the ID from the button

// 1. Save who we are talking to
Bot.setProperty("admin_chatting_with", targetId, "string");

// 2. Ask Admin for the message
Bot.sendMessage("✍️ <b>Reply Mode Active</b>\n" +
                "You are replying to User: <code>" + targetId + "</code>\n\n" +
                "👇 <i>Type your message now:</i>", {parse_mode: "HTML"});

// 3. Wait for your answer
Bot.run({
  command: "/send_reply",
  options: { wait_for_reply: true }
});

