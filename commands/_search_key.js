/*CMD
  command: /search_key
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

/* Command: /search_key */
var admin_id = 7796505947; 
if (chat.chatid != admin_id) { return; }

if(!params){
   Bot.sendMessage("❌ Send a key to search: <code>/search_key XXXX-XXXX</code>", {parse_mode: "HTML"});
   return;
}

var searchKey = params.trim();
var historyJSON = Bot.getProperty("sales_history_v2");
var list = [];
try { list = JSON.parse(historyJSON); } catch(e) { }

var found = false;

for(var i=0; i<list.length; i++){
   if(list[i].key.includes(searchKey)){
       found = true;
       Bot.sendMessage("🔍 <b>KEY FOUND IN DATABASE</b>\n" +
                       "━━━━━━━━━━━━━━\n" +
                       "👤 <b>Buyer:</b> " + list[i].user_name + " (<code>" + list[i].user_id + "</code>)\n" +
                       "🎮 <b>Item:</b> " + list[i].game + "\n" +
                       "📅 <b>Date:</b> " + list[i].date + "\n" +
                       "🔑 <b>Full Key:</b> <code>" + list[i].key + "</code>", {parse_mode: "HTML"});
       break;
   }
}

if(!found){
   Bot.sendMessage("⚠️ <b>Key Not Found.</b>\nThis key has never been sold by this bot.");
}
