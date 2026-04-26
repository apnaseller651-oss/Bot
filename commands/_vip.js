/*CMD
  command: /vip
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

/* Command: /vip */

var userId = chat.chatid;
var depJSON = Bot.getProperty("deposits_" + userId);
var totalDeposited = 0;

if (depJSON) {
    try {
        var deps = JSON.parse(depJSON);
        for(var i=0; i<deps.length; i++) { totalDeposited += parseFloat(deps[i].amount); }
    } catch(e) {}
}

var vipTier = "🥉 Bronze VIP";
var discount = "0%";
var nextTier = "🥈 Silver VIP (Requires ₹500)";
var progress = (totalDeposited / 500) * 100;

if (totalDeposited >= 2000) { 
    vipTier = "🥇 Gold VIP"; 
    discount = "10%"; 
    nextTier = "Max Tier Reached!"; 
    progress = 100; 
} else if (totalDeposited >= 500) { 
    vipTier = "🥈 Silver VIP"; 
    discount = "5%"; 
    nextTier = "🥇 Gold VIP (Requires ₹2000)"; 
    progress = (totalDeposited / 2000) * 100; 
}

// Progress Bar Visualizer
var filledBars = Math.floor(progress / 10);
var emptyBars = 10 - filledBars;
var barVisual = "🟩".repeat(filledBars) + "⬜️".repeat(emptyBars);

var msg = "👑 <b>VIP LOYALTY PROGRAM</b>\n" +
          "━━━━━━━━━━━━━━\n" +
          "Unlock permanent store-wide discounts automatically by adding funds to your wallet!\n\n" +
          "👤 <b>Current Status:</b> " + vipTier + "\n" +
          "💰 <b>Total Deposited:</b> ₹" + totalDeposited.toFixed(2) + "\n" +
          "🛍️ <b>Your Discount:</b> " + discount + " OFF all items\n\n" +
          "🎯 <b>Next Unlock:</b> " + nextTier + "\n" +
          "📊 " + barVisual + " (" + progress.toFixed(1) + "%)\n\n" +
          "<i>*Discounts are automatically calculated at checkout when you buy keys.</i>";

var btns = { inline_keyboard: [[ { text: "💳 Deposit to Level Up", callback_data: "/addfunds" } ]] };

Api.sendMessage({ chat_id: userId, text: msg, parse_mode: "HTML", reply_markup: btns });

