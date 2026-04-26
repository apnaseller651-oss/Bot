/*CMD
  command: /profile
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

/* Command: /profile */

var userId = chat.chatid;
var walletKey = "wallet_v1_" + userId;
var balance = parseFloat(Bot.getProperty(walletKey) || 0);

// 1. Join Date Tracker
var joinDate = Bot.getProperty("join_date_" + userId);
if (!joinDate) {
    var dateStr = new Date().toLocaleDateString("en-US", {timeZone: "Asia/Kolkata"});
    Bot.setProperty("join_date_" + userId, dateStr, "string");
    joinDate = dateStr;
}

// 2. Calculate Lifetime Deposits to assign VIP Tier
var depJSON = Bot.getProperty("deposits_" + userId);
var totalDeposited = 0;
if (depJSON) {
    try {
        var deps = JSON.parse(depJSON);
        for(var i=0; i<deps.length; i++) { totalDeposited += parseFloat(deps[i].amount); }
    } catch(e) {}
}

// 🎯 ACCURATE LIFETIME BACKUP (Syncs with FamPay upgrades)
var exactLifetime = parseFloat(Bot.getProperty("lifetime_dep_" + userId) || 0);
if (exactLifetime > totalDeposited) { totalDeposited = exactLifetime; }

// 3. Dynamic VIP Logic (Now displays exact discounts)
var vipTier = "🥉 Bronze Member";
if (totalDeposited >= 2000) vipTier = "🥇 Gold VIP (10% OFF)";
else if (totalDeposited >= 500) vipTier = "🥈 Silver VIP (5% OFF)";

var msg = "👤 <b>ADVANCED USER PROFILE</b>\n" +
          "━━━━━━━━━━━━━━\n" +
          "📛 <b>Name:</b> " + user.first_name + "\n" +
          "🆔 <b>User ID:</b> <code>" + userId + "</code>\n" +
          "📅 <b>Joined:</b> " + joinDate + "\n" +
          "━━━━━━━━━━━━━━\n" +
          "💳 <b>Current Balance:</b> ₹" + balance.toFixed(2) + "\n" +
          "📈 <b>Lifetime Deposits:</b> ₹" + totalDeposited.toFixed(2) + "\n" +
          "👑 <b>Account Status:</b> " + vipTier + "\n" +
          "━━━━━━━━━━━━━━\n" +
          "<i>" + (totalDeposited >= 2000 ? "Thank you for being a top supporter!" : "Deposit more to upgrade your VIP tier!") + "</i>";

// 4. Send Profile with Native Telegram Buttons (Including Affiliate Button)
var buttons = {
    inline_keyboard: [
        [ { text: "💰 Add Funds", callback_data: "/addfunds" }, { text: "🎁 Daily Claim", callback_data: "/claim" } ],
        [ { text: "🤝 Refer & Earn (₹10 Bonus)", callback_data: "/refer" } ],
        [ { text: "📜 Purchases", callback_data: "/purchases" }, { text: "🧾 Deposit History", callback_data: "/deposit_history" } ],
        [ { text: "⬅️ Back to Menu", callback_data: "/start" } ]
    ]
};

// ⚡ ZERO-LAG SMART RENDER (Edits message if clicked, sends new if typed)
var msgId = request.message ? request.message.message_id : null;

if (msgId) {
    try {
        Api.editMessageText({
            chat_id: userId,
            message_id: msgId,
            text: msg,
            parse_mode: "HTML",
            reply_markup: buttons
        });
    } catch (e) {
        // Fallback in case the message text is exactly the same
        Api.sendMessage({ chat_id: userId, text: msg, parse_mode: "HTML", reply_markup: buttons });
    }
} else {
    Api.sendMessage({ chat_id: userId, text: msg, parse_mode: "HTML", reply_markup: buttons });
}

