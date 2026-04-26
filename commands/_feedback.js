/*CMD
  command: /feedback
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

/* Command: /feedback */

Bot.sendMessage("📝 <b>Send Your Feedback</b>\n" +
                "━━━━━━━━━━━━━━\n" +
                "We value your opinion! Please type your review, suggestion, or complaint below.\n\n" +
                "👇 <b>Type your message now:</b>", 
                {parse_mode: "HTML"});

// Wait for the user's next message
Bot.run({
  command: "/save_feedback",
  options: { wait_for_reply: true }
});

