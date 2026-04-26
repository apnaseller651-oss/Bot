/*CMD
  command: /target_menu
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

/* Command: /target_menu */
var admin_id = 7796505947;
if (chat.chatid != admin_id) { return; }

var mode = Bot.getProperty("bc_target_mode", "all");
var modeText = mode === "all" ? "🌍 All Users" : (mode === "zero" ? "😔 ₹0 Balance Only" : "💵 Active Buyers Only");

var msg = "🎯 <b>TARGETED BROADCAST SYSTEM</b>\n" +
          "━━━━━━━━━━━━━━\n" +
          "Current Target: <b>" + modeText + "</b>\n\n" +
          "Who do you want your next /broadcast to reach?\n" +
          "<i>Select an option below, then send your broadcast normally!</i>";

var btns = {
    inline_keyboard: [
        [{ text: "🌍 Send to ALL Users", callback_data: "/set_bc_target all" }],
        [{ text: "😔 Users with ₹0 Balance (Promos)", callback_data: "/set_bc_target zero" }],
        [{ text: "💵 Paid Users (Balance > ₹0)", callback_data: "/set_bc_target paid" }]
    ]
};

Api.sendMessage({ chat_id: admin_id, text: msg, parse_mode: "HTML", reply_markup: btns });

