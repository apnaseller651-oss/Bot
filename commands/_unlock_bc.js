/*CMD
  command: /unlock_bc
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

/* Command: /unlock_bc */
var admin = 7796505947;
if (chat.chatid == admin) {
    // 1. Clear old legacy lock
    Bot.setProperty("bc_running", false, "boolean");
    
    // 2. Clear NEW Smart Timestamp lock
    Bot.setProperty("bc_lock_time", 0, "integer");
    
    // 3. Clear memory list to stop any stuck workers
    Bot.setProperty("bc_list", [], "json");
    
    Bot.sendMessage("🔓 <b>Broadcast system forcefully unlocked!</b>\n━━━━━━━━━━━━━━\nAll locks cleared and temporary memory wiped.", {parse_mode: "HTML"});
}

