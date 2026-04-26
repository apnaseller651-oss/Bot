/*CMD
  command: /buy_bitaim_private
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

/* Command: /buy_bitaim_private */

var args = params.split(" ");
var duration = args[0]; 
var price = args[1];

User.setProperty("temp_bitaim_dur", duration, "string");
User.setProperty("temp_bitaim_price", price, "string");

var displayDur = duration == "Lifetime" ? "Lifetime" : duration + " Days";

var msg = "🧾 <b>Confirm Purchase</b>\n\n" +
          "🧿 <b>App:</b> Bitaim+ Premium (Private)\n" +
          "⏳ <b>Duration:</b> " + displayDur + "\n" +
          "💰 <b>Price:</b> ₹" + price + "\n\n" +
          "<i>After payment, you will provide your Gmail for Admin activation.</i>\n\n" +
          "👉 <i>Tap ✅ Confirm to pay from your wallet.</i>";

var buttons = [
  [ {title: "✅ Confirm Purchase", command: "/exec_bitaim_priv"} ],
  [ {title: "❌ Cancel", command: "/menu_bitaim"} ]
];

Bot.sendInlineKeyboard(buttons, msg, {parse_mode: "HTML"});

