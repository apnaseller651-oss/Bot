/*CMD
  command: /activate_ack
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

/* Command: /activate_ack */

var admin_id = 7796505947;
if (chat.chatid != admin_id) { return; }

var targetId = params; // Gets UserID from button

// Save who we are replying to
Bot.setProperty("admin_processing_order", targetId, "string");

Bot.sendMessage("✍️ <b>Admin Activation Mode</b>\n" +
                "Processing Order for User: <code>" + targetId + "</code>\n" +
                "━━━━━━━━━━━━━━\n" +
                "👇 <b>Type the credentials separated by spaces:</b>\n\n" +
                "Format: <code>Username Password FLOGIN</code>\n" +
                "Example: <code>MrSeller123 MyPass77 FKey998877</code>", 
                {parse_mode: "HTML"});

Bot.run({
  command: "/send_ack_creds",
  options: { wait_for_reply: true }
});

