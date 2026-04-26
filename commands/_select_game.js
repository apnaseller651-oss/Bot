/*CMD
  command: /select_game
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

/* Command: /select_game */

// 1. Safely Get Game Code and Duration from the button click
var args = params.split(" ");
var game_code = args[0]; 
var duration = args[1];

if (!game_code || !duration) {
  Bot.sendMessage("❌ <b>Session Expired!</b>\nPlease go back to /start and try again.", {parse_mode: "HTML"});
  return;
}

// 2. OFFICIAL PRICE LIST
var price = 0;

if (game_code == "carrom") {
  if (duration == "3") price = 230; 
  else if (duration == "10") price = 550; 
  else if (duration == "30") price = 1100; 
  else if (duration == "90") price = 2900; 
} 
else if (game_code == "8" || game_code == "8ball") {
  if (duration == "3") price = 500; 
  else if (duration == "10") price = 1200; 
  else if (duration == "30") price = 2400; 
  else if (duration == "90") price = 7500; 
}
else if (game_code == "soccer") {
  if (duration == "3") price = 250; 
  else if (duration == "10") price = 600; 
  else if (duration == "30") price = 1200; 
}

// 3. Validate Price
if (price == 0) {
  Bot.sendMessage("❌ <b>Unavailable:</b> This game/duration combo does not exist.");
  return;
}

// 4. Check Stock Availability
var stock = Bot.getProperty("stock_" + game_code + "_" + duration);
if (!stock) stock = 0;

// 5. Save Data for Final Checkout
User.setProperty("temp_price", price, "float");
User.setProperty("temp_game_code", game_code, "string");
User.setProperty("temp_duration", duration, "string");

// 6. Format Game Name for Receipt
var displayGame = "SNAKE ENGINE";
if (game_code == "carrom") displayGame = "SNAKE ENGINE (CARROM)";
if (game_code == "8" || game_code == "8ball") displayGame = "SNAKE ENGINE (8 BALL POOL)";
if (game_code == "soccer") displayGame = "SNAKE ENGINE (SOCCER STAR)";

// 7. Send Confirmation Menu
var msg = "🛒 <b>Confirm Your Order</b>\n\n" +
          "🎮 <b>Game:</b> " + displayGame + "\n" +
          "⏳ <b>Duration:</b> " + duration + " Days\n" +
          "💰 <b>Price:</b> ₹" + price + "\n" +
          "📦 <b>Stock:</b> " + stock + " keys available\n\n" +
          "👇 <i>Click Confirm to pay from your wallet and receive the key instantly.</i>";

var buttons = [
  [ { title: "✅ Confirm Purchase ₹" + price, command: "/execute_buy" } ],
  [ { title: "❌ Cancel", command: "/snake_durations " + game_code } ] // Sends them back to the durations page
];

Bot.sendInlineKeyboard(buttons, msg, {parse_mode: "HTML"});

