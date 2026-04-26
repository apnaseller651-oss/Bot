/*CMD
  command: *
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

/* Command: * */

var admin_id = 7796505947; 

// 1. ADMIN EXCEPTION: Don't spam the Admin if they type something wrong
if (chat.chatid == admin_id) { 
    return; 
}

// 2. CHECK IF THEY SENT MEDIA ONLY
var isMedia = request.photo || request.document || request.video || request.sticker || request.voice;
var userText = message ? message.toLowerCase() : "";

// 3. IGNORE COMMANDS THAT START WITH A SLASH (just in case)
if (userText.startsWith("/")) {
    return;
}

// 4. PROFESSIONAL AUTO-REPLY
var fallbackMsg = "🤖 <b>Command Not Recognized</b>\n" +
                  "━━━━━━━━━━━━━━\n" +
                  "I am an automated system and cannot process direct text messages or media here.\n\n" +
                  "👇 <i>Please use the official menu buttons below to interact with me, buy keys, or get support.</i>";

var menuBtns = [
    [ { title: "📱 Open Main Menu", command: "/start" } ],
    [ { title: "📞 Contact Support", command: "/report" } ]
];

Bot.sendInlineKeyboard(menuBtns, fallbackMsg, {parse_mode: "HTML"});

