/*CMD
  command: /start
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

/* Command: /start */

var userId = chat.chatid;
var admin_id = 7796505947;

// 🚧 1. MAINTENANCE MODE CHECK 
var currentStatus = Bot.getProperty("maintenance_mode");
if (currentStatus == "ON" && userId != admin_id) {
    Bot.sendMessage("🚧 <b>SYSTEM UPGRADE</b>\n━━━━━━━━━━━━━━\nWe are currently performing maintenance to add new stock and features. Please check back in a few minutes!", {parse_mode: "HTML"});
    return; // Stops the bot here if maintenance is ON
}

// 🚫 2. THE BAN CHECK 
var userStatus = Bot.getProperty("user_status_" + userId);
if (userStatus === "Banned") {
  Bot.sendMessage("⚠️ <b>Access Denied</b>\n━━━━━━━━━━━━━━\nYou have been permanently banned from using MR SELLER.\n\n<i>If you think this is a mistake, please contact the Administrator.</i>", {parse_mode: "HTML"});
  return; 
}

// 🎁 3. THE REFERRAL CATCHER (Pending Status)
if (params && params.startsWith("ref")) {
    var referrerId = params.replace("ref", "").trim();
    var hasStartedBefore = Bot.getProperty("has_started_" + userId);
    
    // Check if they are actually a new user and not referring themselves
    if (!hasStartedBefore && referrerId != userId) {
        
        // Save the referrer ID to this new user's profile (Payment happens later!)
        Bot.setProperty("referred_by_" + userId, referrerId, "string");
        
        // Alert the Referrer that someone joined
        Api.sendMessage({ 
            chat_id: referrerId, 
            text: "👀 <b>NEW PENDING REFERRAL!</b>\nSomeone just joined using your link! Once they deposit at least <b>₹200</b>, your ₹10 bonus will automatically unlock.", 
            parse_mode: "HTML" 
        });
    }
}
Bot.setProperty("has_started_" + userId, true, "boolean"); // Mark user as existing

// 💾 4. INVISIBLE DATABASE SAVER (Optimized)
if (userId) {
  var rawList = Bot.getProperty("all_users", []);
  var userList = [];
  
  if (typeof rawList == "string") {
    try { userList = JSON.parse(rawList); } catch(e) { userList = []; }
  } else if (Array.isArray(rawList)) {
    userList = rawList;
  }

  // Convert to string to avoid duplicate ID bugs
  var uidStr = String(userId).trim();
  if (userList.indexOf(uidStr) === -1) {
    userList.push(uidStr);
    Bot.setProperty("all_users", userList, "json");
  }
}

// 👑 5. WELCOME MENU
var welcomeText = "👑 <b>MR SELLER AUTOMATED STORE</b>\n" +
                  "━━━━━━━━━━━━━━━━━━━━━━━\n" +
                  "Welcome! Upgrade your gameplay instantly with our premium tools.\n\n" +
                  "⚡️ <b>Instant Auto-Delivery</b>\n" +
                  "🔒 <b>Secure Wallet System</b>\n" +
                  "🟢 <b>24/7 Live Inventory</b>\n\n" +
                  "👇 <i>Select a product category below to begin:</i>";

// ⚡ 6. UPGRADED NATIVE BUTTONS (Zero Lag)
var buttons = {
    inline_keyboard: [
        [ { text: "🐍 Snake Engine", callback_data: "/menu_snake" } ],
        [ { text: "8️⃣ Kos Engine", callback_data: "/menu_kos" } ],
        [ { text: "👑 Aim Carrom King", callback_data: "/menu_ack" } ],
        [ { text: "🧿 Bitaim+ Premium", callback_data: "/menu_bitaim" } ],
        [ { text: "👤 My Profile", callback_data: "/profile" }, { text: "💰 Add Funds", callback_data: "/addfunds" } ],
        [ { text: "📞 Support", callback_data: "/report" }, { text: "📥 Download App", callback_data: "/download_app" } ]
    ]
};

Api.sendMessage({
    chat_id: userId,
    text: welcomeText,
    parse_mode: "HTML",
    reply_markup: buttons
});

