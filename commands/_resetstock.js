/*CMD
  command: /resetstock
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

/* Command: /resetstock */

var admin_id = 7796505947;
if (chat.chatid != admin_id) { return; }

// -----------------------------------------
// 1. RESET ALL STOCK COUNTERS TO 0
// -----------------------------------------

// Snake Engine: Carrom Pool
Bot.setProperty("stock_carrom_3", 0, "integer");
Bot.setProperty("stock_carrom_10", 0, "integer");
Bot.setProperty("stock_carrom_30", 0, "integer");
Bot.setProperty("stock_carrom_90", 0, "integer");

// Snake Engine: 8 Ball Pool
Bot.setProperty("stock_8_3", 0, "integer");
Bot.setProperty("stock_8_10", 0, "integer");
Bot.setProperty("stock_8_30", 0, "integer");
Bot.setProperty("stock_8_90", 0, "integer");

// Snake Engine: Soccer Star
Bot.setProperty("stock_soccer_3", 0, "integer");
Bot.setProperty("stock_soccer_10", 0, "integer");
Bot.setProperty("stock_soccer_30", 0, "integer");

// Kos Engine: Carrom Pool
Bot.setProperty("stock_kos_1", 0, "integer");
Bot.setProperty("stock_kos_7", 0, "integer");
Bot.setProperty("stock_kos_15", 0, "integer");
Bot.setProperty("stock_kos_30", 0, "integer");


// -----------------------------------------
// 2. CLEAR ALL KEY QUEUES (Wipe Data)
// -----------------------------------------

// Snake Engine: Carrom Pool
Bot.setProperty("queue_carrom_3", "[]", "string");
Bot.setProperty("queue_carrom_10", "[]", "string");
Bot.setProperty("queue_carrom_30", "[]", "string");
Bot.setProperty("queue_carrom_90", "[]", "string");

// Snake Engine: 8 Ball Pool
Bot.setProperty("queue_8_3", "[]", "string");
Bot.setProperty("queue_8_10", "[]", "string");
Bot.setProperty("queue_8_30", "[]", "string");
Bot.setProperty("queue_8_90", "[]", "string");

// Snake Engine: Soccer Star
Bot.setProperty("queue_soccer_3", "[]", "string");
Bot.setProperty("queue_soccer_10", "[]", "string");
Bot.setProperty("queue_soccer_30", "[]", "string");

// Kos Engine: Carrom Pool
Bot.setProperty("queue_kos_1", "[]", "string");
Bot.setProperty("queue_kos_7", "[]", "string");
Bot.setProperty("queue_kos_15", "[]", "string");
Bot.setProperty("queue_kos_30", "[]", "string");

// -----------------------------------------
// 3. SUCCESS MESSAGE
// -----------------------------------------
Bot.sendMessage("✅ <b>System Reset!</b>\n" +
                "━━━━━━━━━━━━━━\n" +
                "All stock counters for Snake Engine & Kos Engine are now exactly 0, and all old keys have been wiped from the database.\n\n" +
                "➕ <i>You can now safely start adding fresh keys.</i>", 
                {parse_mode: "HTML"});

