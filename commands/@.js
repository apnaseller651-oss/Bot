/*CMD
  command: @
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

/* Command: @ */

// 1. SAFETY CHECK
// If the message is empty, do nothing.
if (!message) { return; }

var text = message.toLowerCase();
var isSpam = false;

// 2. SPAM WORD DICTIONARY (The Blacklist)
// These are the words used by the "Guard/Security" virus ads.
var spamWords = [
  "82 usdt", 
  "claim free", 
  "nurox", 
  "bep20", 
  "withdraw the bonus", 
  "free bonus code", 
  "tetherra", 
  "cloud miner", 
  "contest_bot", 
  "bit.ly",
  "t.me/+"
];

// 3. CHECK FOR SPAM
for (var i = 0; i < spamWords.length; i++) {
  if (text.includes(spamWords[i])) {
    isSpam = true;
    break; // Found a match, stop checking
  }
}

// 4. EXECUTE DELETION
if (isSpam) {
  // A. Try to delete the message
  try {
    Api.deleteMessage({
      chat_id: chat.chatid,
      message_id: request.message_id
    });
  } catch (err) {
    // If bot isn't admin or message is too old, it might fail. 
    // We ignore the error to keep the bot running.
  }

  // B. STOP execution (Do not reply to the spam)
  return; 
}

// -------------------------------------------------
// 5. NORMAL CHAT LOGIC (Optional)
// If the user says something normal (not spam), the bot can reply here.
// You can leave this blank if you only use buttons.
// -------------------------------------------------

