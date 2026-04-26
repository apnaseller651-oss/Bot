/*CMD
  command: /stock_view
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

/* Command: /stock_view */
var admin_id = 7796505947; 
if (chat.chatid != admin_id) { return; }

var engine = params;
if(!engine) return;

function getStock(g, days) {
  var count = Bot.getProperty("stock_" + g + "_" + days);
  if (!count) count = 0;
  var status = (count > 0) ? "🟢" : "🔴";
  return status + " " + days + " Days: " + count;
}

var msg = "";

if (engine == "snake") {
   msg = "📦 <b>MR SELLER - LIVE STOCK</b>\n" +
         "━━━━━━━━━━━━━━\n\n" +
         "🎯 <b>CARROM POOL</b>\n" +
         "├ " + getStock("carrom", "3") + "\n" +
         "├ " + getStock("carrom", "10") + "\n" +
         "├ " + getStock("carrom", "30") + "\n" +
         "└ " + getStock("carrom", "90") + "\n\n" +
         
         "🎱 <b>8 BALL POOL</b>\n" +
         "├ " + getStock("8", "3") + "\n" +
         "├ " + getStock("8", "10") + "\n" +
         "├ " + getStock("8", "30") + "\n" +
         "└ " + getStock("8", "90") + "\n\n" +
         
         "⚽ <b>SOCCER STAR</b>\n" +
         "├ " + getStock("soccer", "3") + "\n" +
         "├ " + getStock("soccer", "10") + "\n" +
         "└ " + getStock("soccer", "30") + "\n\n";
         
} else if (engine == "kos") {
   msg = "📦 <b>KOS ENGINE - LIVE STOCK</b>\n" +
         "━━━━━━━━━━━━━━\n\n" +
         "🎯 <b>CARROM POOL</b>\n" +
         "├ " + getStock("kos", "1") + "\n" +
         "├ " + getStock("kos", "7") + "\n" +
         "├ " + getStock("kos", "15") + "\n" +
         "└ " + getStock("kos", "30") + "\n\n" +
         
         "🟢 <b>8 BALL POOL (LITE)</b>\n" +
         "├ " + getStock("kos8lite", "1") + "\n" +
         "├ " + getStock("kos8lite", "7") + "\n" +
         "├ " + getStock("kos8lite", "15") + "\n" +
         "└ " + getStock("kos8lite", "30") + "\n\n" +
         
         "🔴 <b>8 BALL POOL (FULL)</b>\n" +
         "├ " + getStock("kos8full", "1") + "\n" +
         "├ " + getStock("kos8full", "7") + "\n" +
         "├ " + getStock("kos8full", "15") + "\n" +
         "└ " + getStock("kos8full", "30") + "\n\n";
}

msg += "━━━━━━━━━━━━━━\n🔄 <i>Auto-updates instantly.</i>";

var buttons = [ [ {title: "⬅️ Back", command: "/checkstock"} ] ];
Bot.sendInlineKeyboard(buttons, msg, {parse_mode: "HTML"});

