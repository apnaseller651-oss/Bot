/*CMD
  command: /restock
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

/* Command: /restock */

var admin_id = 7796505947; 

// 1. Security Check
if (chat.chatid != admin_id) { return; }

// 2. Check Input
// Usage: /restock [game_code] [duration] [key1,key2,key3]
if (!params) {
  Bot.sendMessage("📋 <b>Restock Usage:</b>\n<code>/restock [game] [days] [keys]</code>\n\n<b>Example:</b>\n<code>/restock carrom 3 KEY1,KEY2,KEY3</code>", {parse_mode: "HTML"});
  return;
}

var parts = params.split(" ");
var game = parts[0];
var days = parts[1];
var keysString = parts[2];

if (!game || !days || !keysString) {
  Bot.sendMessage("❌ <b>Error:</b> Missing information. Use the format: Game Days Keys.");
  return;
}

// 3. Process the Keys
var newKeys = keysString.split(",");
var queueName = "queue_" + game + "_" + days;

// Get existing keys
var existingData = Bot.getProperty(queueName);
var keyList = existingData ? JSON.parse(existingData) : [];

// Add new keys to the list
for (var i = 0; i < newKeys.length; i++) {
  keyList.push(newKeys[i].trim());
}

// 4. Save Data
Bot.setProperty(queueName, JSON.stringify(keyList));
Bot.setProperty("stock_" + game + "_" + days, keyList.length, "integer");

// 5. Final Report
Bot.sendMessage("✅ <b>Restock Successful!</b>\n" +
                "━━━━━━━━━━━━━━\n" +
                "🎮 <b>Game:</b> " + game.toUpperCase() + "\n" +
                "⏳ <b>Duration:</b> " + days + " Days\n" +
                "📥 <b>Added:</b> " + newKeys.length + " keys\n" +
                "📦 <b>Total Stock:</b> " + keyList.length + " keys", 
                {parse_mode: "HTML"});

