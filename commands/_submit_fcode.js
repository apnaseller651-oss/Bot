/*CMD
  command: /submit_fcode
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

/* Command: /submit_fcode */

var admin_id = 7796505947; 
var fcode = message;
var item = User.getProperty("temp_ack_name") || "Aim Carrom King";
var price = parseFloat(User.getProperty("temp_ack_price") || 0);

if (!fcode) {
  Bot.sendMessage("❌ <b>Error:</b> Please send your F-Code as text only. Try again.");
  Bot.run({ command: "/submit_fcode", options: { wait_for_reply: true } });
  return;
}

// 1. Notify Admin
Api.sendMessage({
  chat_id: admin_id,
  text: "🚨 <b>NEW ACK ORDER!</b>\n━━━━━━━━━━━━━━\n" +
        "👤 <b>User:</b> " + user.first_name + " (ID: <code>" + chat.chatid + "</code>)\n" +
        "📦 <b>Plan:</b> " + item + "\n" +
        "💰 <b>Paid:</b> ₹" + price + "\n\n" +
        "🔑 <b>F-Code:</b>\n<code>" + fcode + "</code>",
  parse_mode: "HTML",
  reply_markup: {
    inline_keyboard: [[{ text: "✅ Activate & Send Login", callback_data: "/activate_ack " + chat.chatid }]]
  }
});

var dateStr = new Date().toLocaleString("en-US", {timeZone: "Asia/Kolkata"});

// 2. MASTER SALES LOG (/sales_logs)
var masterLog = { user_name: user.first_name, user_id: user.telegramid, game: item, price: price, key: fcode, date: dateStr };
var historyJSON = Bot.getProperty("sales_history_v2");
var history = [];
try { if (historyJSON && historyJSON !== "[]" && historyJSON !== "[object Object]") { history = JSON.parse(historyJSON); } } catch (e) { history = []; }

history.unshift(masterLog);
if (history.length > 50) { history = history.slice(0, 50); }
Bot.setProperty("sales_history_v2", JSON.stringify(history), "string");

// 3. USER'S PERSONAL HISTORY (/purchases)
var myHistory = User.getProperty("purchase_history");
var myList = [];
try { myList = myHistory ? JSON.parse(myHistory) : []; } catch(e) { myList = []; }
if (!Array.isArray(myList)) myList = [];

myList.unshift({ 
  game: item, 
  date: dateStr, 
  key: "Sent by Admin", // Hides their f-code from the receipt, looks cleaner
  price: price 
});

if(myList.length > 10) myList.pop(); 
User.setProperty("purchase_history", JSON.stringify(myList), "string");

// 4. Success Message
Bot.sendMessage("⏳ <b>Order Received!</b>\n" +
                "━━━━━━━━━━━━━━\n" +
                "Your F-Code has been securely sent to the Admin.\n\n" +
                "<i>Please wait, you will receive your <b>Username & Password</b> right here shortly.</i>", 
                {parse_mode: "HTML"});
