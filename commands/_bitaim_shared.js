/*CMD
  command: /bitaim_shared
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

/* Command: /bitaim_shared */

var expiry = Bot.getProperty("bitaim_expiry", 0);
var admin_id = 7796505947;

// 1. CALCULATE REMAINING DAYS
var timeLeft = expiry - Date.now();
var daysLeft = Math.floor(timeLeft / (24 * 60 * 60 * 1000));

// 2. CHECK IF EXPIRED
if (daysLeft <= 0) {
  Bot.sendMessage("⚠️ <b>Out of Stock</b>\n" +
                  "Currently, no premium accounts are available.\n" +
                  "Please check back later or contact Admin.", {parse_mode: "HTML"});
  
  Api.sendMessage({
    chat_id: admin_id,
    text: "🚨 <b>BITAIM STOCK ALERT</b>\nThe Bitaim+ account has expired (0 Days).\nPlease add a new one using /add_bitaim.",
    parse_mode: "HTML"
  });
  return;
}

// 3. AUTOMATIC PRICE CALCULATOR
var price = 30; // Default for 0-4 Days
if (daysLeft >= 25) { price = 90; }
else if (daysLeft >= 20) { price = 80; }
else if (daysLeft >= 15) { price = 70; }
else if (daysLeft >= 10) { price = 60; }
else if (daysLeft >= 7) { price = 50; }
else if (daysLeft >= 5) { price = 40; }

Bot.setProperty("bitaim_price", price, "integer");

// 4. GET ACTIVE USER COUNT 
var listJSON = Bot.getProperty("bitaim_active_users");
var userCount = 0;
try { if (listJSON) { userCount = JSON.parse(listJSON).length; } } catch (err) { userCount = 0; }

// 5. SHOW MENU
var msg = "🧿 <b>Bitaim+ Premium (Shared)</b>\n" +
          "━━━━━━━━━━━━━━\n" +
          "✅ <b>Status:</b> Available\n" +
          "⏳ <b>Validity:</b> " + daysLeft + " Days Remaining\n" +
          "👥 <b>Active Users:</b> " + userCount + "\n" +
          "━━━━━━━━━━━━━━\n" +
          "💰 <b>Price Today:</b> ₹" + price + "\n" +
          "🔐 <b>Type:</b> Shared Google Account\n\n" +
          "📉 <i>Price drops automatically as days decrease.</i>\n" +
          "⚡ <i>Instant Delivery via Bot.</i>";

var buttons = [
  [ {title: "✅ Buy Now - ₹" + price, command: "/buy_bitaim_confirm"} ],
  [ {title: "⬅️ Back", command: "/menu_bitaim"} ] 
];

Bot.sendInlineKeyboard(buttons, msg, {parse_mode: "HTML"});

