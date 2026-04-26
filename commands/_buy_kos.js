/*CMD
  command: /buy_kos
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

/* Command: /buy_kos */

var args = params.split(" ");
var game_code = args[0]; // Will be 'kos' (Carrom), 'kos8lite', or 'kos8full'
var duration = args[1];
var price = args[2];

var stock = Bot.getProperty("stock_" + game_code + "_" + duration);
if (!stock) stock = 0;

User.setProperty("temp_game_code", game_code, "string");
User.setProperty("temp_duration", duration, "string");
User.setProperty("temp_price", price, "string");

// Format display names nicely
var displayGame = "KOS ENGINE";
var backCommand = "/menu_kos";

if (game_code == "kos") {
    displayGame = "KOS ENGINE (CARROM)";
    backCommand = "/kos_menu carrom";
} else if (game_code == "kos8lite") {
    displayGame = "KOS ENGINE (8BP LITE)";
    backCommand = "/kos_menu 8bp_lite";
} else if (game_code == "kos8full") {
    displayGame = "KOS ENGINE (8BP FULL)";
    backCommand = "/kos_menu 8bp_full";
}

var msg = "🧾 <b>Confirm Purchase</b>\n\n" +
          "🎮 <b>Game:</b> " + displayGame + "\n" +
          "⏳ <b>Duration:</b> " + duration + (duration == "1" ? " Day" : " Days") + "\n" +
          "💰 <b>Price:</b> ₹" + price + "\n" +
          "📦 <b>Stock:</b> " + stock + " keys available\n\n" +
          "👉 <i>Tap ✅ Confirm to proceed or ❌ Cancel to abort.</i>";

var buttons = [
  [ {title: "✅ Confirm", command: "/execute_buy"} ],
  [ {title: "❌ Cancel", command: backCommand} ]
];

Bot.sendInlineKeyboard(buttons, msg, {parse_mode: "HTML"});

