/*CMD
  command: /broadcast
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

/* Command: /broadcast */

var admin_id = 7796505947;
if (chat.chatid != admin_id) { return; }

// 🛑 SMART BROADCAST LOCK (Auto-unlocks after 15 mins)
var lockTime = Bot.getProperty("bc_lock_time");
if (lockTime && (Date.now() - lockTime < 900000)) {
    Bot.sendMessage("⚠️ <b>Broadcast in Progress!</b>\nPlease wait for the current broadcast to finish.\n\n<i>(If it is stuck, it will automatically unlock itself in a few minutes, or type /unlock_bc)</i>", {parse_mode: "HTML"});
    return;
}

var rawText = "";
var fileId = "";

// 1. SAFELY EXTRACT TEXT 
if (request.caption) { rawText = request.caption.replace("/broadcast", "").trim(); } 
else if (message) { rawText = message.replace("/broadcast", "").trim(); }

// 2. SAFELY EXTRACT NATIVE IMAGES
try {
    if (request.photo && request.photo.length > 0) { fileId = request.photo[request.photo.length - 1].file_id; } 
    else if (request.document) { fileId = request.document.file_id; }
} catch (e) {}

// 3. 🌐 SMART URL EXTRACTOR
var urlMatch = rawText.match(/(https?:\/\/[^\s]+(jpg|jpeg|png|gif))/i);
if (!fileId && urlMatch) {
    fileId = urlMatch[0]; 
    rawText = rawText.replace(fileId, "").trim(); 
}

// 4. CHECK IF EMPTY & SHOW MENU
if (!rawText && !fileId) {
  Bot.sendMessage("🌟 <b>ADVANCED BROADCAST SYSTEM</b>\n" +
                  "━━━━━━━━━━━━━━\n" +
                  "<b>1️⃣ Auto-Theming (Start message with):</b>\n" +
                  "• <code>/broadcast Update: Bot is now faster!</code>\n" +
                  "• <code>/broadcast Alert: Servers are down.</code>\n" +
                  "• <code>/broadcast News: New prices added!</code>\n\n" +
                  "<b>2️⃣ Custom Buttons (Use [Name | Link]):</b>\n" +
                  "• <code>/broadcast Join us! [Channel | https://t.me/mrstockupdates]</code>\n\n" +
                  "<b>3️⃣ Smart Triggers:</b>\n" +
                  "• <code>/broadcast Snake Key123</code> (Auto Key Drop)\n" +
                  "• <code>/broadcast Deposit 10%</code> (Auto Bonus)\n" +
                  "• <code>/broadcast Maintenance</code> (Auto Notice)", {parse_mode: "HTML"});
  return;
}

// 5. 🎛️ CUSTOM BUTTON PARSER
var finalKeyboard = null;
var customBtnMatch = rawText.match(/\[(.*?)[\s]*\|[\s]*(.*?)\]/); 

if (customBtnMatch) {
    var btnText = customBtnMatch[1].trim();
    var btnAction = customBtnMatch[2].trim();
    
    if (btnAction.startsWith("http")) { finalKeyboard = { inline_keyboard: [[ { text: btnText, url: btnAction } ]] }; } 
    else { finalKeyboard = { inline_keyboard: [[ { text: btnText, callback_data: btnAction } ]] }; }
    rawText = rawText.replace(customBtnMatch[0], "").trim();
}

// 6. THE AI SENSOR LOGIC
var lowerText = rawText.toLowerCase();
var finalMsg = rawText; 

if (lowerText.startsWith("update:") || lowerText.startsWith("news:") || lowerText.startsWith("alert:")) {
    var parts = rawText.split(":");
    var type = parts[0].toUpperCase();
    var content = parts.slice(1).join(":").trim();
    var emoji = type === "UPDATE" ? "🔄" : (type === "NEWS" ? "📰" : "🚨");
    finalMsg = emoji + " <b>MR SELLER " + type + "</b>\n━━━━━━━━━━━━━━\n" + content;
}
else if (lowerText === "maintenance") {
   finalMsg = "⚠️ <b>MAINTENANCE ALERT</b>\n━━━━━━━━━━━━━━\n<b>MR SELLER</b> will be undergoing scheduled maintenance shortly.\n\n🛠️ <b>What to expect:</b>\n• Shop will be temporarily closed.\n• New stock is being added.\n• Services will resume in 30-60 minutes.";
}
else if (lowerText.includes("deposit") && lowerText.includes("%")) {
   var pctMatch = rawText.match(/(\d+%)/);
   var pct = pctMatch ? pctMatch[1] : "A SPECIAL %";
   finalMsg = "💰 <b>SPECIAL DEPOSIT BONUS!</b>\n━━━━━━━━━━━━━━\nGet an extra <b>" + pct + " BONUS</b> on your next wallet deposit!\n\n💳 <i>Add funds to your wallet now and claim your free bonus money.</i>";
   finalKeyboard = { inline_keyboard: [[ { text: "💳 Deposit Now", callback_data: "/addfunds" } ]] };
}
else if ((lowerText.includes("snake engine") || lowerText.includes("aim carrom king") || lowerText.includes("bitaim")) && lowerText.includes("%")) {
   var pctMatch = rawText.match(/(\d+%)/);
   var pct = pctMatch ? pctMatch[1] : "A MASSIVE %";
   var gameName = "Premium Tool", targetMenu = "/select_game"; 
   
   if (lowerText.includes("snake engine")) { gameName = "🐍 Snake Engine"; targetMenu = "/menu_snake"; } 
   else if (lowerText.includes("aim carrom king")) { gameName = "👑 Aim Carrom King"; targetMenu = "/menu_ack"; } 
   else if (lowerText.includes("bitaim")) { gameName = "🧿 Bitaim+ Premium"; targetMenu = "/menu_bitaim"; }

   finalMsg = "🎁 <b>FLASH SALE ACTIVE!</b>\n━━━━━━━━━━━━━━\nMassive discount on <b>" + gameName + "</b>!\nGet <b>" + pct + " OFF</b> right now.\n\n⚡️ <i>Hurry, this exclusive offer is valid for a limited time only!</i>";
   finalKeyboard = { inline_keyboard: [[ { text: "🛒 Buy Now", callback_data: targetMenu } ]] };
}
else {
   var isKosKey = /^[A-Z0-9]{4,5}(-[A-Z0-9]{4,5})+$/i.test(rawText);
   var isSnakeKey = /^[A-Za-z0-9]{6}$/.test(rawText);
   var isExplicitPrefix = lowerText.startsWith("snake ") || lowerText.startsWith("kos ") || lowerText.startsWith("key ");

   if (isExplicitPrefix || isKosKey || isSnakeKey) {
       var engineType = "Premium", cleanKey = rawText;

       if (lowerText.startsWith("snake ")) { engineType = "🐍 Snake Engine"; cleanKey = rawText.replace(/snake/i, "").trim(); } 
       else if (lowerText.startsWith("kos ")) { engineType = "8️⃣ Kos Engine"; cleanKey = rawText.replace(/kos/i, "").trim(); } 
       else if (lowerText.startsWith("key ")) { cleanKey = rawText.replace(/key/i, "").trim(); } 
       else if (isKosKey) { engineType = "8️⃣ Kos Engine"; } 
       else if (isSnakeKey) { engineType = "🐍 Snake Engine"; }
       
       if (!cleanKey) cleanKey = rawText; 
       finalMsg = "🎁 <b>FREE GIFT KEY!</b>\n━━━━━━━━━━━━━━\nAdmin has dropped a free <b>" + engineType + "</b> key for all active users!\n\n🔑 <b>Key:</b> <code>" + cleanKey + "</code>\n\n⚡️ <i>First come, first served! Redeem it in your app immediately.</i>";
   }
}

// 7. PREPARE DATABASE
var rawList = Bot.getProperty("all_users", []);
var uniqueList = [];
var userList = [];

if (typeof rawList == "string") { try { userList = JSON.parse(rawList); } catch(e) { userList = []; } } 
else if (Array.isArray(rawList)) { userList = rawList; }

for(var i=0; i<userList.length; i++){
  var uid = String(userList[i]).trim();
  if(uniqueList.indexOf(uid) === -1 && uid != "" && uid != "null") { uniqueList.push(uid); }
}

if (uniqueList.length == 0) { return Bot.sendMessage("⚠️ No users found in database."); }

// 🎯 8. GET TARGET MODE
var targetMode = Bot.getProperty("bc_target_mode", "all");
var modeText = targetMode === "all" ? "🌍 All Users" : (targetMode === "zero" ? "😔 ₹0 Balance Only" : "💵 Active Buyers Only");

// 9. SAVE DATA AND START WORKER
Bot.setProperty("bc_lock_time", Date.now(), "integer");
Bot.setProperty("bc_text", finalMsg, "string");
Bot.setProperty("bc_photo", fileId, "string"); 
Bot.setProperty("bc_keyboard", finalKeyboard ? JSON.stringify(finalKeyboard) : "", "string"); 
Bot.setProperty("bc_list", uniqueList, "json");

var statusMsg = "🚀 <b>Broadcast Worker Started!</b>\n" +
                "━━━━━━━━━━━━━━\n" +
                "🎯 <b>Target Audience:</b> " + modeText + "\n" +
                "👥 <b>Max Database Size:</b> " + uniqueList.length + "\n" +
                "🔘 <b>Custom Button:</b> " + (finalKeyboard ? "Yes ✅" : "No ❌") + "\n" +
                "📸 <b>Image Attached:</b> " + (fileId ? "Yes ✅" : "No ❌") + "\n" +
                "━━━━━━━━━━━━━━\n" +
                "<i>Message Preview:</i>\n\n" + finalMsg;

Bot.sendMessage(statusMsg, {parse_mode: "HTML"});
Bot.run({ command: "/broadcast_worker", options: { index: 0, success: 0, fail: 0, skipped: 0 } });

