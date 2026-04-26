/*CMD
  command: /clean_database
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

/* Command: /clean_database */
var admin_id = 7796505947; 
if (chat.chatid != admin_id) { return; }

var oldList = Bot.getProperty("all_users", []);
var cleanList = [];
var removed = 0;

// Handle edge cases if string
if (typeof oldList == "string") {
  try { oldList = JSON.parse(oldList); } catch(e) { oldList = []; }
}

for (var i = 0; i < oldList.length; i++) {
  var checkID = parseInt(oldList[i]);
  
  // Strict Rules: Must be valid number, longer than 5 digits, and not a duplicate
  if (checkID && checkID > 99999) {
    if (cleanList.indexOf(checkID) === -1) {
      cleanList.push(checkID);
    } else {
      removed++; // Duplicate found
    }
  } else {
    removed++; // Corrupt/Fake ID found
  }
}

Bot.setProperty("all_users", cleanList, "json");

Bot.sendMessage("🧹 <b>Database Optimization Complete</b>\n" +
                "━━━━━━━━━━━━━━\n" +
                "✅ <b>Status:</b> Healthy\n" +
                "🗑️ <b>Spam/Duplicates Removed:</b> " + removed + "\n" +
                "👥 <b>Total Verified Users:</b> " + cleanList.length, {parse_mode: "HTML"});
