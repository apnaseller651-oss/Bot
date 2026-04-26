/*CMD
  command: /close_ticket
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

/* Command: /close_ticket */

var admin_id = 7796505947; 
if (chat.chatid != admin_id) { return; } // Security check

var ticketID = params ? params.trim() : "Unknown";

// This instantly edits the message you clicked on, removing the buttons and marking it closed!
try {
    Api.editMessageText({
        chat_id: admin_id,
        message_id: request.message.message_id,
        text: "✅ <b>TICKET RESOLVED & CLOSED</b>\n" +
              "━━━━━━━━━━━━━━\n" +
              "🎫 <b>Ticket:</b> " + ticketID + "\n" +
              "🧹 <i>This support request has been handled.</i>",
        parse_mode: "HTML"
    });
} catch (e) {
    Bot.sendMessage("❌ Error closing ticket. It might be too old to edit.");
}

