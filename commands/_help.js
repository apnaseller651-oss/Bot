/*CMD
  command: /help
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

/* Command: /help */

var admin_id = 7796505947; 
var userId = chat.chatid;

// ⚡ SMART RENDER LOGIC (Checks if command was typed or button-clicked)
var msgId = request.message ? request.message.message_id : null;

// ---------------------------------------
// 1. ADMIN VIEW (Interactive Control Panel)
// ---------------------------------------
if (userId == admin_id) {
  var adminMsg = "🛡️ <b>ADMIN COMMAND CENTER</b>\n" +
                 "━━━━━━━━━━━━━━━━━━━━━━\n\n" +
                 "📦 <b>INVENTORY & STOCK</b>\n" +
                 "• <code>/addkey</code> - Open Restock Menu\n" +
                 "• <code>/checkstock</code> - View live stock\n" +
                 "• <code>/resetstock</code> - Wipe all keys to 0\n" +
                 "• <code>/search_key [Key]</code> - Find key buyer\n\n" +
                 "🧿 <b>BITAIM+ MANAGEMENT</b>\n" +
                 "• <code>/add_bitaim [Days] [Email] [Pass]</code>\n" +
                 "• <code>/check_bitaim</code> - View active users\n\n" +
                 "💰 <b>FINANCE & SALES</b>\n" +
                 "• <code>/addbal [ID] [Amt]</code> - Give money\n" +
                 "• <code>/removebal [ID] [Amt]</code> - Take money\n" +
                 "• <code>/check_balance [ID]</code> - Check user balance\n" +
                 "• <code>/refund_order [Order] [Amt]</code> - Refund failed QR\n" +
                 "• <code>/all_deposits</code> - View all deposits\n" +
                 "• <code>/sales_logs</code> - View detailed sales\n" +
                 "• <code>/resetall</code> - Reset all user balances\n\n" +
                 "👥 <b>USERS & TICKETS</b>\n" +
                 "• <code>/check_user [ID]</code> - View user profile\n" +
                 "• <code>/reply [ID]</code> - Reply to a ticket\n" +
                 "• <code>/close_ticket [TicketID]</code> - Mark as resolved\n" +
                 "• <code>/msg [ID] [Text]</code> - Direct message\n" +
                 "• <code>/ban [ID]</code> | <code>/unban [ID]</code>\n\n" +
                 "⚙️ <b>SYSTEM & MARKETING</b>\n" +
                 "• <code>/createpromo [Code] [Amt] [Uses]</code> - Drop a promo code\n" +
                 "• <code>/broadcast</code> - Send msg/image\n" +
                 "• <code>/unlock_bc</code> - Fix stuck broadcast worker\n" +
                 "• <code>/clean_database</code> - Optimize DB\n" +
                 "━━━━━━━━━━━━━━━━━━━━━━\n" +
                 "⚡ <i>Tap any command to copy it, or use the quick links below:</i>";

  // ⚡ Admin Quick Action Buttons
  var adminBtns = {
      inline_keyboard: [
          [ { text: "📊 Analytics", callback_data: "/stats" }, { text: "👥 Master DB", callback_data: "/admin_dash" } ],
          [ { text: "🎯 Target Menu", callback_data: "/target_menu" }, { text: "🚧 Maintenance", callback_data: "/maintenance" } ],
          [ { text: "⬅️ Back to Shop", callback_data: "/start" } ]
      ]
  };

  if (msgId) {
      try { Api.editMessageText({ chat_id: userId, message_id: msgId, text: adminMsg, parse_mode: "HTML", reply_markup: adminBtns }); } 
      catch (e) { Api.sendMessage({ chat_id: userId, text: adminMsg, parse_mode: "HTML", reply_markup: adminBtns }); }
  } else {
      Api.sendMessage({ chat_id: userId, text: adminMsg, parse_mode: "HTML", reply_markup: adminBtns });
  }
  return;
}

// ---------------------------------------
// 2. USER VIEW (Professional Support Center)
// ---------------------------------------
var userMsg = "📚 <b>MR SELLER | SUPPORT CENTER</b>\n" +
              "━━━━━━━━━━━━━━━━━━━━━━\n\n" +
              "💳 <b>1. HOW TO PURCHASE</b>\n" +
              "• Click 💰 <b>Add Funds</b>, scan our FamPay QR, and pay <b>any amount</b> (Min ₹10).\n" +
              "• Click <b>✅ Verify Payment</b>. Funds are added instantly.\n" +
              "• Select your product from the Menu to receive it immediately.\n\n" +
              
              "💎 <b>2. LOYALTY & REWARDS</b>\n" +
              "• <b>Daily Drops:</b> Use <code>/claim</code> every 24h for free wallet funds.\n" +
              "• <b>VIP Discounts:</b> Reach Silver/Gold tiers for up to 10% OFF (Check <code>/vip</code>).\n" +
              "• <b>Affiliate Program:</b> Earn a ₹10.00 Bonus when your invitee deposits ₹200 (Use <code>/refer</code>).\n" +
              "• <b>Gift Codes:</b> Redeem channel drops using <code>/redeem</code>.\n\n" +
              
              "🛠️ <b>3. PRODUCT ACTIVATION</b>\n" +
              "• <b>Snake / Kos Engine:</b> Copy the delivered Key Code and paste it directly into the app.\n" +
              "• <b>Aim Carrom King:</b> Purchase the plan, submit your F-Code, and Admin will assign your Login ID.\n" +
              "• <b>Bitaim+ Premium:</b> Login via the provided Google credentials (Premium > Add Account). <i>Never change the password!</i>\n\n" +
              "━━━━━━━━━━━━━━━━━━━━━━\n" +
              "<i>Select an option below for further assistance:</i>";

// ⚡ Upgraded User Navigation Buttons
var userBtns = {
    inline_keyboard: [
        [ { text: "📺 Watch Tutorials", callback_data: "/tutorials" }, { text: "🖥️ System Status", callback_data: "/status" } ],
        [ { text: "💰 Add Funds", callback_data: "/addfunds" }, { text: "👤 My Profile", callback_data: "/profile" } ],
        [ { text: "📞 Contact Admin Support", callback_data: "/report" } ],
        [ { text: "⬅️ Back to Shop", callback_data: "/start" } ]
    ]
};

if (msgId) {
    try { Api.editMessageText({ chat_id: userId, message_id: msgId, text: userMsg, parse_mode: "HTML", reply_markup: userBtns }); } 
    catch (e) { Api.sendMessage({ chat_id: userId, text: userMsg, parse_mode: "HTML", reply_markup: userBtns }); }
} else {
    Api.sendMessage({ chat_id: userId, text: userMsg, parse_mode: "HTML", reply_markup: userBtns });
}

