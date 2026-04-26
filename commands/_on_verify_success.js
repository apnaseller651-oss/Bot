/*CMD
  command: /on_verify_success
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

/* Command: /on_verify_success */

var args = params.split(" ");
var orderId = args[0];
var msgId = args[1];

var userId = Bot.getProperty("order_user_" + orderId);
if (!userId) { return; }

var isPaid = Bot.getProperty("paid_" + orderId);
if (isPaid) { return; }

var res;
try { res = JSON.parse(content); } catch(e) { res = {}; }

if (res.status === "success" && res.data) {
    // 1. Extract dynamic payment data directly from FamPay
    var amount = parseFloat(res.data.amount);
    var utr = res.data.utr || orderId;
    var sender = res.data.sender_name || "Unknown";

    // 2. Mark as Paid (Double-spend prevention)
    Bot.setProperty("paid_" + orderId, true, "boolean");

    // 3. Add Funds to Wallet
    var walletKey = "wallet_v1_" + userId;
    var currentBal = parseFloat(Bot.getProperty(walletKey) || 0);
    var newBal = currentBal + amount;
    Bot.setProperty(walletKey, newBal, "float");

    // 4. Save Logs & Update Lifetime Tracker
    var dateStr = new Date().toLocaleString("en-US", {timeZone: "Asia/Kolkata"});
    var depRecord = { amount: amount, utr: utr, date: dateStr, user: userId };
    
    var userDepJSON = Bot.getProperty("deposits_" + userId);
    var userDeps = [];
    try { if(userDepJSON) userDeps = JSON.parse(userDepJSON); } catch(e){}
    userDeps.unshift(depRecord);
    if(userDeps.length > 20) userDeps.pop(); 
    Bot.setProperty("deposits_" + userId, JSON.stringify(userDeps), "string");
    
    // Accurate Lifetime Deposit Tracker
    var lifetimeDeposits = parseFloat(Bot.getProperty("lifetime_dep_" + userId) || 0) + amount;
    Bot.setProperty("lifetime_dep_" + userId, lifetimeDeposits, "float");

    // 🎁 5. AFFILIATE SYSTEM: ₹200 MILESTONE UNLOCKER
    var referrerId = Bot.getProperty("referred_by_" + userId);
    if (referrerId) {
        var rewardPaid = Bot.getProperty("ref_paid_for_" + userId);

        if (lifetimeDeposits >= 200 && !rewardPaid) {
            // Lock it so they don't get paid twice
            Bot.setProperty("ref_paid_for_" + userId, true, "boolean");

            // Give ₹10 to the Referrer
            var refBal = parseFloat(Bot.getProperty("wallet_v1_" + referrerId) || 0) + 10.00;
            Bot.setProperty("wallet_v1_" + referrerId, refBal, "float");

            // Update Referrer Stats
            var refs = parseInt(Bot.getProperty("ref_count_" + referrerId) || 0) + 1;
            var earned = parseFloat(Bot.getProperty("ref_earned_" + referrerId) || 0) + 10.00;
            Bot.setProperty("ref_count_" + referrerId, refs, "integer");
            Bot.setProperty("ref_earned_" + referrerId, earned, "float");

            // Send Alerts
            Api.sendMessage({ chat_id: referrerId, text: "🎉 <b>REFERRAL REWARD UNLOCKED!</b>\n━━━━━━━━━━━━━━\nYour invited friend just reached ₹200 in deposits.\n💸 <b>+₹10.00</b> has been added to your wallet!", parse_mode: "HTML" });
            Api.sendMessage({ chat_id: 7796505947, text: "📢 <b>AFFILIATE REWARD PAID</b>\n━━━━━━━━━━━━━━\n👤 Referrer: <code>" + referrerId + "</code>\n🆕 Buyer: <code>" + userId + "</code>\n💸 Bonus Paid: ₹10.00\n✅ Milestone: ₹200 Reached", parse_mode: "HTML" });
        }
    }

    // 6. Admin & Channel Alerts
    Api.sendMessage({ chat_id: 7796505947, text: "💰 <b>FAMPAY DEPOSIT</b>\n━━━━━━━━━━━━━━\n👤 User: <code>" + userId + "</code>\n🗣 Sender: " + sender + "\n💰 Amount: ₹" + amount + "\n🧾 UTR: <code>" + utr + "</code>", parse_mode: "HTML" });
    try { Api.sendMessage({ chat_id: "-1003825052881", text: "🏦 <b>NEW DEPOSIT VERIFIED!</b>\n👤 User: <code>" + userId + "</code>\n💵 Added: ₹" + amount + "\n✅ <i>Via FamPay Gateway</i>", parse_mode: "HTML" }); } catch(e) {}

    // 7. Inline Success Edit for Customer
    var successMsg = "🎉 <b>PAYMENT VERIFIED!</b>\n━━━━━━━━━━━━━━\n🧾 <b>UTR:</b> <code>" + utr + "</code>\n👤 <b>Sender:</b> " + sender + "\n💰 <b>Amount Added:</b> ₹" + amount + "\n💳 <b>New Balance:</b> ₹" + newBal.toFixed(2) + "\n\n🛒 <i>You can now purchase items from the menu!</i>";
    
    if (msgId && msgId !== "undefined") {
         Api.editMessageCaption({ chat_id: userId, message_id: msgId, caption: successMsg, parse_mode: "HTML" });
    } else {
         Api.sendMessage({ chat_id: userId, text: successMsg, parse_mode: "HTML" });
    }

} else {
    // FAILURE (Edits the QR text to show pending status)
    var errorMsg = res.message || "Transaction failed - Payment not received";
    var failMsg = "⏳ <b>Payment Not Found</b>\n" +
                  "━━━━━━━━━━━━━━\n" +
                  "🧾 <b>Order ID:</b> <code>" + orderId + "</code>\n\n" +
                  "⚠️ <i>" + errorMsg + "</i>\n" +
                  "• If you just paid, please wait 30 seconds and click Verify again.\n" +
                  "• Remember: This QR expires in 5 minutes.";
                  
    var retryBtns = {
        inline_keyboard: [
            [{ text: "🔄 Verify Again", callback_data: "/verify_payment " + orderId }],
            [{ text: "📞 Contact Support", callback_data: "/report" }]
        ]
    };

    if (msgId && msgId !== "undefined") {
         Api.editMessageCaption({ chat_id: userId, message_id: msgId, caption: failMsg, parse_mode: "HTML", reply_markup: retryBtns });
    } else {
         Api.sendMessage({ chat_id: userId, text: failMsg, parse_mode: "HTML", reply_markup: retryBtns });
    }
}

