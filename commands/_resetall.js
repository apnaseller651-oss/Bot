/*CMD
  command: /resetall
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

/* Command: /resetall */

var admin_id = 7796505947; // ✅ Your Real ID

// 1. Security Check
if (chat.chatid != admin_id) { 
  Bot.sendMessage("⛔ <b>Access Denied!</b>", {parse_mode: "HTML"});
  return; 
}

Bot.sendMessage("⏳ <b>Starting Global Wallet Wipe...</b>\n\n<i>Resetting everyone's 'wallet_v1' to ₹0.00...</i>", {parse_mode: "HTML"});

// 2. Get User Database Safely
var rawData = Bot.getProperty("all_users");
var userList = [];

// Handle Text vs JSON formats (prevents crashes)
if (typeof rawData == "string") {
  try { userList = JSON.parse(rawData); } catch(e) { userList = []; }
} else if (Array.isArray(rawData)) {
  userList = rawData;
}

if (userList.length == 0) {
  Bot.sendMessage("⚠️ <b>Database Empty!</b> No users to reset.");
  return;
}

var count = 0;

// 3. The Reset Loop
for (var i = 0; i < userList.length; i++) {
  var userId = userList[i];

  // Skip invalid IDs or yourself (Optional: remove '&& userId != admin_id' if you want to wipe your own wallet too)
  if (!userId || userId == admin_id) continue;

  // ✅ RESET WALLET V1 (This is the critical fix)
  Bot.setProperty("wallet_v1_" + userId, 0, "float");
  
  count++;
}

// 4. Final Report
Bot.sendMessage("✅ <b>Global Wipe Complete!</b>\n\n" +
                "🗑️ <b>Users Reset:</b> " + count + "\n" +
                "💰 <b>New Balance:</b> ₹0.00 for everyone.\n\n" +
                "<i>(Your own wallet was skipped for safety)</i>", {parse_mode: "HTML"});

