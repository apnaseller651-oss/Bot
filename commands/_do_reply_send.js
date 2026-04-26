/*CMD
  command: /do_reply_send
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

/* Command: /do_reply_send */

var admin_id = 7796505947; 
if (chat.chatid != admin_id) { return; }

// 1. GET THE SECURE TARGET ID
var targetId = User.getProperty("admin_reply_target");

if (!targetId) {
  Bot.sendMessage("❌ <b>Session Expired.</b> Please click the Reply button again.", {parse_mode: "HTML"});
  return;
}

// 2. SAFELY EXTRACT TEXT OR MEDIA
var rawText = "";
if (message) { rawText = message; } 
else if (request && request.caption) { rawText = request.caption; }

var hasMedia = request && (request.photo || request.document || request.video);

if (!rawText && !hasMedia) {
  Bot.sendMessage("❌ <b>Error:</b> Empty message. Please type something.", {parse_mode: "HTML"});
  Bot.runCommand("/do_reply_send"); // Keep listening if they messed up
  return;
}

// 🌐 3. SMART URL EXTRACTOR (For Postimg, Imgur, etc.)
var fileUrl = null;
var urlMatch = rawText.match(/(https?:\/\/[^\s]+(jpg|jpeg|png|gif))/i);

if (urlMatch) {
    fileUrl = urlMatch[0]; // Treat the URL as the image file
    rawText = rawText.replace(fileUrl, "").trim(); // Clean the ugly URL out of the text message
}

// 4. FORMAT THE MESSAGE FOR THE USER
var userMsg = "🔔 <b>New Support Update</b>\n" +
              "━━━━━━━━━━━━━━\n" +
              (rawText ? rawText : "") + "\n\n" +
              "🛡️ <i>MR SELLER Support Team</i>";

// 💬 Add the "Reply" button for the user so they can answer back easily
var userBtns = { 
    inline_keyboard: [[ { text: "📞 Reply to Admin", callback_data: "/report" } ]] 
};

// 5. SEND TO USER (Prioritizes your URL links)
try {
    var apiOptions = { 
        chat_id: targetId, 
        parse_mode: "HTML",
        reply_markup: userBtns 
    };

    // If you pasted an image link, send it as a photo
    if (fileUrl) {
        apiOptions.photo = fileUrl;
        apiOptions.caption = userMsg;
        Api.sendPhoto(apiOptions);
    } 
    // Fallback for native Telegram media if ever needed
    else if (request && request.photo && request.photo.length > 0) {
        apiOptions.photo = request.photo[request.photo.length - 1].file_id;
        apiOptions.caption = userMsg;
        Api.sendPhoto(apiOptions);
    } 
    else if (request && request.video) {
        apiOptions.video = request.video.file_id;
        apiOptions.caption = userMsg;
        Api.sendVideo(apiOptions);
    } 
    else if (request && request.document) {
        apiOptions.document = request.document.file_id;
        apiOptions.caption = userMsg;
        Api.sendDocument(apiOptions);
    } 
    // Standard text delivery
    else {
        apiOptions.text = userMsg;
        Api.sendMessage(apiOptions);
    }

    // 6. SUCCESS RECEIPT FOR ADMIN
    Bot.sendMessage("✅ <b>Reply Delivered Successfully</b>\n" +
                    "━━━━━━━━━━━━━━\n" +
                    "👤 <b>Recipient:</b> <code>" + targetId + "</code>\n" +
                    "📸 <b>Image Link Attached:</b> " + (fileUrl ? "Yes ✅" : "No ❌") + "\n" +
                    "📝 <b>Content:</b>\n" + (rawText ? rawText : "[Media Sent]") + "\n\n" +
                    "<i>Listening mode disabled.</i>", {parse_mode: "HTML"});

    // Clear the session so it doesn't get stuck
    User.setProperty("admin_reply_target", null);

} catch (e) {
    Bot.sendMessage("⚠️ <b>Delivery Failed:</b>\nThe user has blocked the bot or the ID is invalid.", {parse_mode: "HTML"});
    User.setProperty("admin_reply_target", null);
}

