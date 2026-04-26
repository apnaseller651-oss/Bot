/*CMD
  command: /add_bitaim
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

/* Command: /add_bitaim */

var admin_id = 7796505947; 
if (chat.chatid != admin_id) { return; }

// 🔥 THE FIX: Check if params exist BEFORE trying to split them!
if (!params) {
  Bot.sendMessage("❌ <b>Error: Missing Information</b>\n\n" +
                  "<b>Usage:</b> /add_bitaim [Days] [Email] [Pass]\n" +
                  "<i>Example:</i> <code>/add_bitaim 30 test@gmail.com pass123</code>", {parse_mode: "HTML"});
  return;
}

var parts = params.split(" ");

// Check if they provided all 3 pieces of information
if (parts.length < 3) {
  Bot.sendMessage("❌ <b>Error: Incomplete Information</b>\n\n" +
                  "<b>Usage:</b> /add_bitaim [Days] [Email] [Pass]\n" +
                  "<i>Example:</i> <code>/add_bitaim 30 test@gmail.com pass123</code>", {parse_mode: "HTML"});
  return;
}

var days = parseInt(parts[0]);
var email = parts[1];
var pass = parts[2]; 

// 1. CALCULATE EXPIRY
var oneDay = 24 * 60 * 60 * 1000;
var expiryTime = Date.now() + (days * oneDay);

// 2. AUTO-PRICE CALCULATOR
var price = 30; // Default (0-4 days)
if (days >= 25) { price = 90; }
else if (days >= 20) { price = 80; }
else if (days >= 15) { price = 70; }
else if (days >= 10) { price = 60; }
else if (days >= 7) { price = 50; }
else if (days >= 5) { price = 40; }

// 3. SAVE NEW ACCOUNT DETAILS
Bot.setProperty("bitaim_expiry", expiryTime, "integer");
Bot.setProperty("bitaim_price", price, "integer");
Bot.setProperty("bitaim_email", email, "string");
Bot.setProperty("bitaim_pass", pass, "string");

// 4. 🗑️ WIPE OLD USER LIST (Important!)
// This ensures the new account starts with 0 users.
Bot.setProperty("bitaim_active_users", "[]", "string");

Bot.sendMessage("✅ <b>Bitaim Account Reset & Updated!</b>\n" +
                "━━━━━━━━━━━━━━\n" +
                "⏳ <b>Days:</b> " + days + "\n" +
                "💰 <b>Starting Price:</b> ₹" + price + "\n" +
                "📧 <b>Account:</b> " + email + "\n" +
                "🔑 <b>Pass:</b> " + pass + "\n" +
                "━━━━━━━━━━━━━━\n" +
                "🗑️ <b>Status:</b> <i>Old user list has been deleted.</i>", {parse_mode: "HTML"});

