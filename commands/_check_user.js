/*CMD
  command: /check_user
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

/* Command: /check_user */

var admin_id = 7796505947; 

// 1. Security Check
if (chat.chatid != admin_id) { return; }

if (!params) {
  Bot.sendMessage("❌ <b>Usage:</b> /check_user UserID\nExample: <code>/check_user 7796505947</code>");
  return;
}

var targetId = params.trim();

// 2. GET USER DATA
// Get Wallet Balance (matching your /addbal and /balance system)
var walletKey = "wallet_v1_" + targetId;
var balance = Bot.getProperty(walletKey, 0);

// Get Ticket Status (matching the fixed /set_status system)
var status = Bot.getProperty("ticket_status_" + targetId, "No active tickets");

// 3. DISPLAY USER PROFILE
Bot.sendMessage("🔍 <b>User Profile Search</b>\n" +
                "━━━━━━━━━━━━━━\n" +
                "🆔 <b>User ID:</b> <code>" + targetId + "</code>\n" +
                "💰 <b>Wallet Balance:</b> ₹" + parseFloat(balance).toFixed(2) + "\n" +
                "📊 <b>Support Status:</b> " + status + "\n" +
                "━━━━━━━━━━━━━━\n" +
                "👇 <b>Quick Actions:</b>\n" +
                "Add Balance: <code>/addbal " + targetId + " 100</code>\n" +
                "Update Status: <code>/set_status " + targetId + " ✅ Resolved</code>", 
                {parse_mode: "HTML"});

