/*CMD
  command: /cart_recovery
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

/* Command: /cart_recovery */

// 1. Ensure this was triggered by the bot's background worker, not typed manually
if (!options || !options.target_user) { return; }

var userId = options.target_user;
var gameName = options.game || "Premium Key";

// 2. Check if they already added funds since yesterday
var walletKey = "wallet_v1_" + userId;
var currentBal = parseFloat(Bot.getProperty(walletKey) || 0);

// 3. If they still have a low balance, send the reminder!
if (currentBal < 50) {
    var msg = "🛒 <b>Did you forget something?</b>\n" +
              "━━━━━━━━━━━━━━\n" +
              "You tried to purchase <b>" + gameName + "</b> yesterday but your wallet was empty!\n\n" +
              "💰 Add funds via FamPay today to grab your key before we run out of stock.";
              
    var btns = { 
        inline_keyboard: [
            [ { text: "💰 Add Funds Now", callback_data: "/addfunds" } ],
            [ { text: "🛒 Return to Shop", callback_data: "/start" } ]
        ] 
    };
    
    try {
        Api.sendMessage({ chat_id: userId, text: msg, parse_mode: "HTML", reply_markup: btns });
    } catch (e) {
        // User blocked the bot
    }
}

