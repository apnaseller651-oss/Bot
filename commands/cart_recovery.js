/*CMD
  command: cart_recovery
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

var targetUser = options.target_user;
var intendedGame = options.game;

if (!targetUser || !intendedGame) return;

// 1. Check if they added money since yesterday
var walletKey = "wallet_v1_" + targetUser;
var currentBalance = parseFloat(Bot.getProperty(walletKey) || 0);

// If they still haven't added money, send the hook!
if (currentBalance < 50) { 
    var promoMsg = "👋 <b>Hey there!</b>\n" +
                   "━━━━━━━━━━━━━━\n" +
                   "I noticed you were trying to grab <b>" + intendedGame + "</b> yesterday but didn't complete the purchase.\n\n" +
                   "🎁 <b>Special Offer:</b> Deposit funds today and DM the Admin to claim a secret <b>10% Bonus</b> on your wallet balance!\n\n" +
                   "👇 <i>Tap below to finish your purchase before stock runs out!</i>";
                   
    var promoBtns = [[ { text: "💳 Deposit & Claim Bonus", callback_data: "/addfunds" } ]];
    
    try {
        Api.sendMessage({
            chat_id: targetUser,
            text: promoMsg,
            parse_mode: "HTML",
            reply_markup: { inline_keyboard: promoBtns }
        });
    } catch(e) {}
}

