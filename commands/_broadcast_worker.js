/*CMD
  command: /broadcast_worker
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

/* Command: /broadcast_worker */

var BATCH_SIZE = 15; 
var userList = Bot.getProperty("bc_list", []);
var msgText = Bot.getProperty("bc_text", "");
var photoId = Bot.getProperty("bc_photo", ""); 
var kbStr = Bot.getProperty("bc_keyboard", "");
var targetMode = Bot.getProperty("bc_target_mode", "all"); // 🎯 Fetch Target Rules

var startIndex = options.index || 0;
var successCount = options.success || 0;
var failCount = options.fail || 0;
var skippedCount = options.skipped || 0; // 🎯 Track Skipped Users

if (!userList || userList.length == 0) {
    Bot.setProperty("bc_lock_time", 0, "integer"); 
    return;
}

// 1. SAFELY PARSE KEYBOARD
var keyboard = null;
try { if (kbStr && kbStr !== "" && kbStr !== "null") { keyboard = JSON.parse(kbStr); } } catch(e) {}

// 2. PROCESS BATCH 
for (var i = startIndex; i < startIndex + BATCH_SIZE; i++) {
  if (i >= userList.length) break; 

  var targetID = userList[i];
  
  // 🎯 SMART TARGET FILTERING
  var userBalance = parseFloat(Bot.getProperty("wallet_v1_" + targetID) || 0);
  
  if (targetMode === "zero" && userBalance > 0) {
      skippedCount++; // Skip users who already have money
      continue; 
  }
  if (targetMode === "paid" && userBalance <= 0) {
      skippedCount++; // Skip users who have never added funds
      continue;
  }
  
  // 3. SEND MESSAGE
  try {
    var apiOptions = { chat_id: targetID, parse_mode: "HTML" };
    if (keyboard) { apiOptions.reply_markup = keyboard; }

    if (photoId && photoId !== "" && photoId !== "null") {
       apiOptions.photo = photoId;
       if (msgText && msgText !== "") { apiOptions.caption = msgText; }
       Api.sendPhoto(apiOptions);
    } else {
       apiOptions.text = msgText || "📢 <i>Broadcast Update</i>";
       Api.sendMessage(apiOptions);
    }
    successCount++;
  } catch (e) {
    failCount++; 
  }
}

// 4. SCHEDULE NEXT BATCH OR FINISH
var nextIndex = startIndex + BATCH_SIZE;

if (nextIndex < userList.length) {
  Bot.setProperty("bc_lock_time", Date.now(), "integer"); // Refresh Lock
  Bot.run({
    command: "/broadcast_worker",
    run_after: 2, 
    options: { index: nextIndex, success: successCount, fail: failCount, skipped: skippedCount }
  });
} else {
  // 🏁 BROADCAST FINISHED
  var admin_id = 7796505947;
  var totalUsers = userList.length;
  var actualTargets = totalUsers - skippedCount; // Calculate true delivery rate
  var successRate = 0;
  if (actualTargets > 0) { successRate = ((successCount / actualTargets) * 100).toFixed(1); }
  
  // 🧹 MEMORY CLEANUP
  Bot.setProperty("bc_lock_time", 0, "integer"); 
  Bot.setProperty("bc_running", false, "boolean"); 
  Bot.setProperty("bc_list", [], "json"); 
  Bot.setProperty("bc_keyboard", "", "string"); 
  Bot.setProperty("bc_photo", "", "string");
  Bot.setProperty("bc_text", "", "string");
  
  var finalReport = "✅ <b>TARGETED BROADCAST COMPLETE!</b>\n" +
                    "━━━━━━━━━━━━━━\n" +
                    "🎯 <b>Target Mode:</b> " + targetMode.toUpperCase() + "\n" +
                    "📊 <b>Total Database:</b> " + totalUsers + "\n" +
                    "⏭️ <b>Filtered / Skipped:</b> " + skippedCount + " users\n" +
                    "━━━━━━━━━━━━━━\n" +
                    "🟢 <b>Successfully Delivered:</b> " + successCount + "\n" +
                    "🔴 <b>Failed (Blocked):</b> " + failCount + "\n" +
                    "📈 <b>Delivery Rate:</b> " + successRate + "%\n" +
                    "━━━━━━━━━━━━━━\n" +
                    "🔓 <i>System unlocked & ready.</i>";

  Api.sendMessage({ chat_id: admin_id, text: finalReport, parse_mode: "HTML" });
}

