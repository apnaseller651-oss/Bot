/*CMD
  command: /submit_report
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

/* Command: /submit_report */

var admin_id = 7796505947; 

// 1. SAFELY EXTRACT TEXT & CAPTIONS
var rawText = "";
if (message) { rawText = message; } 
else if (request && request.caption) { rawText = request.caption; }

var hasMedia = request && (request.photo || request.document || request.video);

// 2. INPUT VALIDATION & ANTI-SPAM (Level 5.0)
if (!rawText && !hasMedia) {
  Bot.sendMessage("❌ <b>Error: Empty Message</b>\nPlease click /report and describe your issue.", {parse_mode: "HTML"});
  return; 
}

// 🛑 THE FIX: COMMAND INTERCEPTOR
// If the user clicked a command button instead of typing a message, redirect them and cancel the ticket!
if (rawText && rawText.startsWith("/")) {
    Bot.runCommand(rawText.trim()); 
    return; 
}

// 🛡️ ANTI-SPAM COOLDOWN (Prevents Ticket Flooding)
var lastTime = User.getProperty("last_report_time");
if (lastTime && (Date.now() - lastTime < 30000)) { // 30 Seconds cooldown
   Bot.sendMessage("⏳ <b>Anti-Spam Active</b>\nYou are sending messages too fast. Please wait 30 seconds before submitting another ticket.", {parse_mode: "HTML"});
   return;
}
User.setProperty("last_report_time", Date.now(), "integer");

var lowerText = rawText.toLowerCase();

// ---------------------------------------------------
// 🧠 PHASE 1: ADVANCED AI AUTO-RESPONDER (Level 5.2 - FamPay)
// ---------------------------------------------------
var isAutoHandled = false;
var autoCategory = "";
var replyMsg = "";
var replyBtns = null;

// A. REFUNDS (Highest Priority)
if (lowerText.includes("refund") || lowerText.includes("return money") || lowerText.includes("money back") || lowerText.includes("scam")) {
  isAutoHandled = true;
  autoCategory = "Refund Request";
  replyMsg = "🤖 <b>AI Support: Refunds</b>\n━━━━━━━━━━━━━━\n" +
             "Our system has flagged this as a Refund/Dispute Request.\n\n" +
             "Please note our policy:\n" +
             "• Used keys cannot be refunded.\n" +
             "• Wallet balances can only be used to purchase shop items.\n\n" +
             "<i>Admin will review your case shortly.</i>";
}

// B1. MONEY DEDUCTED BUT NOT VERIFIED (Advanced Gateway Error)
else if ((lowerText.includes("deduct") || lowerText.includes("cut") || lowerText.includes("paid")) && (lowerText.includes("not added") || lowerText.includes("wallet") || lowerText.includes("failed") || lowerText.includes("pending"))) {
  isAutoHandled = true;
  autoCategory = "Payment Deducted (Pending)";
  replyMsg = "🤖 <b>AI Support: Payment Pending</b>\n━━━━━━━━━━━━━━\n" +
             "Did your money deduct but wasn't added to your wallet?\n\n" +
             "Don't panic! Sometimes bank servers delay the success ping to our gateway.\n" +
             "1. Go back to your QR code message and click <b>✅ Verify Payment</b> again.\n" +
             "2. If it still fails, Admin will manually check your Order ID in our merchant gateway and add your funds.\n\n" +
             "<i>Admin has been alerted with your ticket. Please ensure you sent a screenshot!</i>";
}

// B2. VERIFY BUTTON & ORDER ID ISSUES
else if (lowerText.includes("verify") || lowerText.includes("order id") || lowerText.includes("button not working")) {
  isAutoHandled = true;
  autoCategory = "Verification Issue";
  replyMsg = "🤖 <b>AI Support: Payment Verification</b>\n━━━━━━━━━━━━━━\n" +
             "Having trouble with the Verify button or Order ID?\n\n" +
             "• Ensure you paid at least ₹10 using the provided FamPay QR code.\n" +
             "• Do not reuse old QR codes (they expire in 5 minutes).\n" +
             "• If the button says 'Verifying...', the server is just processing. Wait 1 minute and click again.\n\n" +
             "<i>Admin will assist you shortly.</i>";
}

// B3. GENERAL DEPOSIT & ADD FUNDS INFO
else if (lowerText.includes("money") || lowerText.includes("deposit") || lowerText.includes("balance") || lowerText.includes("add funds") || lowerText.includes("wallet") || lowerText.includes("qr")) {
  isAutoHandled = true;
  autoCategory = "General Payment Info";
  replyMsg = "🤖 <b>AI Support: Wallet & Deposits</b>\n━━━━━━━━━━━━━━\n" +
             "To add funds to your wallet securely:\n\n" +
             "1. Click /addfunds to generate a secure FamPay QR.\n" +
             "2. Scan the QR code and enter <b>ANY amount</b> you want to deposit (Min ₹10).\n" +
             "3. Complete payment, then click <b>✅ Verify Payment</b> to instantly get your balance.\n\n" +
             "<i>Admin has received your message if you need further help.</i>";
}

// C. BITAIM+ SPECIFIC ISSUES (Password/Login limits)
else if (lowerText.includes("bitaim") || ((lowerText.includes("password") || lowerText.includes("login") || lowerText.includes("limit")) && (lowerText.includes("change") || lowerText.includes("error")))) {
  isAutoHandled = true;
  autoCategory = "Bitaim+ Login";
  replyMsg = "🤖 <b>AI Support: Bitaim+ Account</b>\n━━━━━━━━━━━━━━\n" +
             "If you are facing login issues with Bitaim+:\n\n" +
             "⚠️ <b>Password Changed:</b> Someone might have changed the password. Admin will reset it soon.\n" +
             "⚠️ <b>Device Limit:</b> Wait 1-2 hours for the system to auto-clear devices.\n" +
             "👉 <i>Reminder: NEVER change the shared Google password, or your device will be banned.</i>\n\n" +
             "<i>Admin has been notified to check the account.</i>";
}

// D. AIM CARROM KING (F-Code)
else if (lowerText.includes("ack") || lowerText.includes("f-code") || lowerText.includes("fcode") || lowerText.includes("aim carrom king")) {
  isAutoHandled = true;
  autoCategory = "ACK / F-Code";
  replyMsg = "🤖 <b>AI Support: Aim Carrom King</b>\n━━━━━━━━━━━━━━\n" +
             "To activate Aim Carrom King:\n\n" +
             "1. Open the ACK App and copy your <b>F-Code</b>.\n" +
             "2. Paste the F-Code in this chat.\n" +
             "3. Wait for Admin to generate your specific Login ID.\n\n" +
             "<i>If you already sent it, please wait. Admin processes these manually!</i>";
}

// E. APP DOWNLOADS & UPDATES
else if (lowerText.includes("download") || lowerText.includes("update") || lowerText.includes("apk") || lowerText.includes("app not installed") || lowerText.includes("new version")) {
  isAutoHandled = true;
  autoCategory = "App Download";
  replyMsg = "🤖 <b>AI Support: App Downloads</b>\n━━━━━━━━━━━━━━\n" +
             "Need to download or update your game hacks?\n\n" +
             "Use the 📥 <b>Download App</b> section to get the latest safe APKs for Snake Engine, Kos Engine, and Bitaim+.\n\n" +
             "<i>Always delete the old version before installing the new update!</i>";
  replyBtns = { inline_keyboard: [[ {text: "📥 Download Center", callback_data: "/download_app"} ]] };
}

// F. INVALID OR EXPIRED KEY
else if (lowerText.includes("key") || (lowerText.includes("invalid") || lowerText.includes("expired") || lowerText.includes("not working"))) {
  isAutoHandled = true;
  autoCategory = "Invalid Key";
  replyMsg = "🤖 <b>AI Support: Key Not Working</b>\n━━━━━━━━━━━━━━\n" +
             "If your key says Invalid or Expired:\n\n" +
             "1. Ensure you bought the correct key for your game.\n" +
             "2. <b>Copy/Paste</b> the key exactly (no extra spaces).\n" +
             "3. Check if you are using the latest app version.\n\n" +
             "<i>If it's truly faulty, Admin will check the database and replace it.</i>";
}

// G. STOCK INQUIRY
else if (lowerText.includes("stock") || lowerText.includes("restock") || lowerText.includes("out of stock") || lowerText.includes("when available")) {
  isAutoHandled = true;
  autoCategory = "Stock & Inventory";
  replyMsg = "🤖 <b>AI Support: Stock Inquiry</b>\n━━━━━━━━━━━━━━\n" +
             "We restock keys multiple times a day!\n\n" +
             "📦 Click /checkstock to see live availability.\n" +
             "📢 Join our Restock channel to get instant notifications when keys drop.";
  replyBtns = { inline_keyboard: [[ {text: "📢 Restock Updates", url: "https://t.me/mrstockupdates"} ]] };
}

// H. HOW TO BUY
else if (lowerText.includes("how to buy") || lowerText.includes("how to purchase") || lowerText.includes("buying process") || lowerText.includes("guide")) {
  isAutoHandled = true;
  autoCategory = "How to Buy";
  replyMsg = "🤖 <b>AI Support: How to Purchase</b>\n━━━━━━━━━━━━━━\n" +
             "1. Click 💰 <b>Add Funds</b>, scan the QR, and pay any amount.\n" +
             "2. Click Verify to automatically add the funds to your wallet.\n" +
             "3. Select your Game from the Menu.\n" +
             "4. Choose your plan. The key will be sent instantly!\n\n" +
             "👇 <i>Watch the tutorial below:</i>";
  replyBtns = { inline_keyboard: [[ {text: "📺 Watch Tutorials", callback_data: "/tutorials"} ]] };
}

// ---------------------------------------------------
// 📩 SAFELY EXECUTE AI REPLY 
// ---------------------------------------------------
if (isAutoHandled) {
    var apiOptions = {
        chat_id: chat.chatid,
        text: replyMsg,
        parse_mode: "HTML"
    };
    if (replyBtns) {
        apiOptions.reply_markup = replyBtns;
    }
    Api.sendMessage(apiOptions);
}

// ---------------------------------------------------
// 👤 PHASE 2: SMART ADMIN TICKETING SYSTEM
// ---------------------------------------------------

var ticketID = "#TKT-" + Math.floor(100000 + Math.random() * 900000);

var adminHeader = isAutoHandled ? "🤖 <b>AUTO-HANDLED (" + autoCategory + ")</b>" : "🚨 <b>NEW MANUAL TICKET</b>";

var adminMsg = adminHeader + "\n" +
               "━━━━━━━━━━━━━━\n" +
               "🎫 <b>Ticket:</b> " + ticketID + "\n" +
               "👤 <b>User:</b> " + user.first_name + " (<code>" + chat.chatid + "</code>)\n" +
               "📝 <b>Message:</b>\n" + (rawText || "<i>[Media Sent Only]</i>");

// ✅ TICKETING SYSTEM BUTTONS
var adminBtns = [
  [ { text: "✍️ Reply to User", callback_data: "/reply " + chat.chatid } ],
  [ { text: "💰 Check Bal", callback_data: "/check_balance " + chat.chatid }, { text: "🚫 Ban User", callback_data: "/ban " + chat.chatid } ],
  [ { text: "✅ Close Ticket", callback_data: "/close_ticket " + ticketID } ]
];

// Send Alert to Admin
Api.sendMessage({
  chat_id: admin_id,
  text: adminMsg,
  parse_mode: "HTML",
  reply_markup: { inline_keyboard: adminBtns }
});

// Safely forward images/videos to Admin
if (hasMedia) {
  var msgId = request.message ? request.message.message_id : request.message_id;
  if (msgId) {
      Api.forwardMessage({ chat_id: admin_id, from_chat_id: chat.chatid, message_id: msgId });
  }
}

// Send standard receipt ONLY if the AI didn't answer them
if (!isAutoHandled) {
  var userReceipt = "✅ <b>Support Ticket Submitted!</b>\n" +
                    "━━━━━━━━━━━━━━\n" +
                    "🎫 <b>Ticket ID:</b> " + ticketID + "\n" +
                    "⏳ <b>Status:</b> In Queue\n\n" +
                    "<i>Our team has received your message. Please wait patiently for an Admin to reply here.</i>";
  
  Api.sendMessage({
      chat_id: chat.chatid,
      text: userReceipt,
      parse_mode: "HTML"
  });
}

