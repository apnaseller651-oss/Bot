/*CMD
  command: /addkey_process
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

/* Command: /addkey_process */
var admin_id = 7796505947; 
if (chat.chatid != admin_id) { return; }

var game = User.getProperty("addkey_game");
var duration = User.getProperty("addkey_days");
if(!game || !duration) { Bot.sendMessage("Session expired. Type /addkey again."); return; }

var queueName = "queue_" + game + "_" + duration;
var stockName = "stock_" + game + "_" + duration;

var listData = Bot.getProperty(queueName);
var keyList = listData ? JSON.parse(listData) : [];

// Splits the text you send so you can add multiple keys at once
var newKeys = message.replace(/,/g, "\n").split("\n");
var addedCount = 0;

for (var i = 0; i < newKeys.length; i++) {
   var k = newKeys[i].trim();
   if (k !== "") { keyList.push(k); addedCount++; }
}

Bot.setProperty(queueName, JSON.stringify(keyList), "string");
Bot.setProperty(stockName, keyList.length, "integer");

// Define Game Names for Notifications
var engineName = (game.includes("kos")) ? "Kos Engine" : "Snake Engine";
var displayGame = game.toUpperCase();
if (game == "8") displayGame = "8 BALL POOL";
if (game == "soccer") displayGame = "SOCCER STAR";
if (game == "kos") displayGame = "CARROM";
if (game == "kos8lite") displayGame = "8BP LITE PREMIUM";
if (game == "kos8full") displayGame = "8BP FULL PREMIUM";

// 🔔 WAITLIST NOTIFIER SYSTEM 
var waitlistKey = "waitlist_" + game + "_" + duration;
var waitlistData = Bot.getProperty(waitlistKey);
var waitlist = [];
try { waitlist = waitlistData ? JSON.parse(waitlistData) : []; } catch(e) { waitlist = []; }

var notifiedCount = 0;
if (waitlist.length > 0) {
    var notifyMsg = "🎉 <b>BACK IN STOCK!</b>\n" +
                    "━━━━━━━━━━━━━━\n" +
                    "The <b>" + engineName + " " + displayGame + " (" + duration + " Days)</b> key you tried to purchase earlier has just been restocked by the Admin!\n\n" +
                    "🛒 <i>Hurry to the shop and get yours before they run out again!</i>";
    
    for (var j = 0; j < waitlist.length; j++) {
        Api.sendMessage({chat_id: waitlist[j], text: notifyMsg, parse_mode: "HTML"});
        notifiedCount++;
    }
    // Clear waitlist after everyone is notified
    Bot.setProperty(waitlistKey, "[]", "string");
}

// 📢 AUTO-POST TO RESTOCK CHANNEL
var restock_channel = "-1003870755748"; // Your Restock Channel ID
var channelMsg = "🟢 <b>NEW STOCK ADDED!</b>\n" +
                 "━━━━━━━━━━━━━━\n" +
                 "🎮 <b>Item:</b> " + engineName + " " + displayGame + "\n" +
                 "⏳ <b>Plan:</b> " + duration + (duration == "1" ? " Day" : " Days") + "\n" +
                 "📦 <b>Keys Restocked:</b> " + addedCount + "\n\n" +
                 "⚡️ <i>Buy instantly via Bot:</i> @Mrsellerr_bot";

try { Api.sendMessage({ chat_id: restock_channel, text: channelMsg, parse_mode: "HTML" }); } catch(e) {}

// 📊 Admin Success Receipt
Bot.sendMessage("✅ <b>Keys Added Successfully!</b>\n" +
                "🎮 <b>Game:</b> " + displayGame + "\n" +
                "⏳ <b>Duration:</b> " + duration + " Days\n" +
                "➕ <b>Keys Added:</b> " + addedCount + "\n" +
                "📦 <b>Total Stock Now:</b> " + keyList.length + "\n" +
                "🔔 <b>Users Notified:</b> " + notifiedCount + "\n" +
                "📢 <b>Channel Posted:</b> Yes ✅", {parse_mode: "HTML"});

