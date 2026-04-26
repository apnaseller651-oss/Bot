/*CMD
  command: /balance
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

/* Command: /balance */

// 1. Force Version 'v1' (Matches your Shop & AddBal)
var version = "v1"; 

// 2. Use chat.chatid (Matches your Admin Tools)
var walletKey = "wallet_" + version + "_" + chat.chatid;

// 3. Get Balance Safely
var rawBalance = Bot.getProperty(walletKey);

// If balance is empty or broken, treat it as 0
if (!rawBalance) { rawBalance = 0; }

var myBalance = parseFloat(rawBalance).toFixed(2);

// 4. Build the Dashboard Message
var msg = "✨ <b>Wallet Dashboard</b>\n" +
          "━━━━━━━━━━━━━━\n" +
          "👤 <b>Account:</b> " + user.first_name + "\n" +
          "💰 <b>Balance:</b> ₹" + myBalance + "\n" +
          "🆔 <b>User ID:</b> <code>" + chat.chatid + "</code>\n" +
          "━━━━━━━━━━━━━━\n" +
          "🏦 <i>Status: Active ✅</i>";

// 5. Buttons (Updated with Deposit History)
var buttons = [
  [ 
    {title: "➕ Add Funds", command: "/addfunds"}, 
    {title: "📜 Purchases", command: "/purchases"} 
  ],
  [
    {title: "🧾 Deposit History", command: "/deposit_history"}
  ],
  [
    {title: "🔄 Refresh Balance", command: "/balance"}
  ]
];

// 6. Intelligent Send (Edit if clicked, Send if new)
if (request.data) {
  Bot.editMessage(msg, request.message.message_id);
  Bot.editInlineKeyboard(buttons, request.message.message_id);
} else {
  Bot.sendInlineKeyboard(buttons, msg, {parse_mode: "HTML"});
}
