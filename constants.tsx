
import { Task, Recipe, User } from './types';

export const COLORS = {
  green: '#0E291F',
  greenLight: '#1A4232',
  gold: '#E4D5B2',
  goldDark: '#C8B991',
  cream: '#FAF9F6',
  creamDark: '#F2EFE9',
};

export const INITIAL_USERS: User[] = [
  { id: 'u1', name: 'Billi Smith', role: 'Admin', pin: '1001' },
  { id: 'u2', name: 'David Hagarty', role: 'Admin', pin: '1002' },
  { id: 'u3', name: 'Georgia Hood', role: 'Staff', pin: '1003' },
  { id: 'u4', name: 'Gian Hernandez', role: 'Staff', pin: '1004' },
  { id: 'u5', name: 'Harlow Smith', role: 'Staff', pin: '1005' },
  { id: 'u6', name: 'Harper Kemp', role: 'Staff', pin: '1006' },
  { id: 'u7', name: 'Jacqueline HendersonSmith', role: 'Staff', pin: '1007' },
  { id: 'u8', name: 'Jakub Foglar', role: 'Staff', pin: '1008' },
  { id: 'u9', name: 'Jarryd Hagarty', role: 'Admin', pin: '1009' },
  { id: 'u10', name: 'JAYNE HAGARTY', role: 'Admin', pin: '1010' },
  { id: 'u11', name: 'Justin Cotter', role: 'Staff', pin: '1011' },
  { id: 'u12', name: 'Kevin Gayle', role: 'Staff', pin: '1012' },
  { id: 'u13', name: 'Krishna Regmi', role: 'Staff', pin: '1013' },
  { id: 'u14', name: 'Lilah Shelton', role: 'Staff', pin: '1014' },
  { id: 'u15', name: 'Mitchell Courtenay', role: 'Staff', pin: '1015' },
  { id: 'u16', name: 'Rebecca Negev', role: 'Staff', pin: '1016' },
  { id: 'u17', name: 'Riley Obrien', role: 'Staff', pin: '1017' },
  { id: 'u18', name: 'Sara Gaudie', role: 'Staff', pin: '1018' },
  { id: 'u19', name: 'Simone Keller', role: 'Staff', pin: '1019' },
];

export const COFFEE_QUOTES = [
  "Behind every successful barista is a substantial amount of coffee.",
  "Coffee is a language in itself.",
  "Espresso yourself.",
  "Decaf? No thanks, I'm already tired.",
  "A yawn is a silent scream for coffee.",
  "Life begins after coffee.",
  "Procaffeinating: The tendency to not start anything until you've had a cup of coffee.",
  "May your coffee be strong and your portafilter be clean.",
  "Good coffee is a pleasure. Good friends are a treasure.",
  "Coffee: The gasoline of life.",
  "Way too much coffee is just enough.",
  "I don’t need an inspirational quote, I need coffee.",
  "First I drink the coffee, then I do the things.",
  "Humanity runs on coffee.",
  "Everything gets better with a cup of coffee."
];

export const INITIAL_TASKS: Task[] = [
  // ADMIN & GENERAL
  { id: 'TSK_014', period: 'Mid', name: 'Till float & POS check', detail: 'Count float, ensure POS, printer paper and EFTPOS are working', frequency: 'Daily' },
  { id: 'TSK_027', period: 'Close', name: 'Cashup & reports', detail: 'Run Z-report, count cash, reconcile EFTPOS, note variances', frequency: 'Daily' },
  { id: 'TSK_028', period: 'Close', name: 'Shift notes', detail: 'Fill Shift_Notes with any issues, wins, maintenance or guest feedback', frequency: 'Daily' },
  { id: 'TSK_033', period: 'Mid', name: 'Beans stocktake & order', detail: 'Count Little Italy house & decaf, compare to par, place order if needed', frequency: 'Weekly', dayOfWeek: 'Monday' },
  { id: 'TSK_034', period: 'Mid', name: 'Milk & alt milk stocktake', detail: 'Check full cream, LF, oat, soy, almond vs par, note for next delivery', frequency: 'Daily' },
  { id: 'TSK_039_ADMIN', period: 'Mid', name: 'Menu & specials review', detail: 'Review sales, feedback, and COGS for any specials; adjust if needed', frequency: 'Weekly', dayOfWeek: 'Sunday' },
  
  // COFFEE & MACHINE
  { id: 'TSK_005', period: 'Close', name: 'Group Head Chem Clean', detail: 'Backflush Chemical clean group heads', frequency: 'Daily' },
  { id: 'TSK_006', period: 'Open', name: 'Warm up machine', detail: 'Turn on espresso machine, run 300ml water through each group head', frequency: 'Daily' },
  { id: 'TSK_007', period: 'Open', name: 'Dial in house blend', detail: 'Use Dial_In_Logs form to set recipe for Little Italy House Blend', frequency: 'Daily' },
  { id: 'TSK_008', period: 'Open', name: 'Dial in decaf', detail: 'Dial in decaf grinder and log in Dial_In_Logs', frequency: 'Daily' },
  { id: 'TSK_009', period: 'Open', name: 'Purge grinders', detail: 'Purge 2–3 shots from each grinder before serving guests', frequency: 'Daily' },
  { id: 'TSK_015', period: 'Mid', name: 'Dial-in check – house', detail: 'Taste test shot of house blend; adjust if needed, log in Dial_In_Logs', frequency: 'Daily' },
  { id: 'TSK_016', period: 'Mid', name: 'Milk station reset', detail: 'Refill jugs, check alt milks, wipe surfaces, purge steam wand', frequency: 'Daily' },
  { id: 'TSK_021', period: 'Close', name: 'Backflush & clean machine', detail: 'Chemical backflush, soak portafilters, clean shower screens & trays', frequency: 'Daily' },
  { id: 'TSK_022', period: 'Close', name: 'Clean grinders', detail: 'Empty hoppers, brush burrs, wipe externals, close lids', frequency: 'Daily' },
  { id: 'TSK_029', period: 'Mid', name: 'Grinder deep clean – house', detail: 'Empty hopper, vacuum & brush burrs, wipe externals, reset dose & dial in', frequency: 'Weekly', dayOfWeek: 'Monday' },
  { id: 'TSK_030', period: 'Mid', name: 'Grinder deep clean – decaf', detail: 'Same as house grinder deep clean', frequency: 'Weekly', dayOfWeek: 'Monday' },

  // FOH & DINING
  { id: 'TSK_011', period: 'Open', name: 'Set up dining area', detail: 'Chairs, tables, condiments, water station, menus clean and in place', frequency: 'Daily' },
  { id: 'TSK_012', period: 'Open', name: 'Music & lights', detail: 'Turn on music at appropriate volume, lights to open setting', frequency: 'Daily' },
  { id: 'TSK_013', period: 'Open', name: 'Bathrooms check', detail: 'Quick clean, restock paper & soap, ensure bins empty', frequency: 'Daily' },
  { id: 'TSK_018', period: 'Mid', name: 'Bathroom re-check', detail: 'Spot clean, restock, check smell and floors', frequency: 'Daily' },
  { id: 'TSK_019', period: 'Mid', name: 'Table turn standard', detail: 'Wipe tables & reset within 2 minutes of guest leaving', frequency: 'Daily' },
  { id: 'TSK_024', period: 'Close', name: 'Final bathroom clean', detail: 'Full wipe down, mop, bins changed, stock topped up', frequency: 'Daily' },
  { id: 'TSK_025', period: 'Close', name: 'Floors & bins', detail: 'Sweep and mop FOH & coffee area, empty all bins, new liners', frequency: 'Daily' },
  { id: 'TSK_031', period: 'Mid', name: 'Bathroom deep clean', detail: 'Walls, doors, skirting, polish mirrors, descale taps & drains', frequency: 'Weekly', dayOfWeek: 'Tuesday' },

  // KITCHEN & MAINTENANCE
  { id: 'TSK_020', period: 'Mid', name: 'Check prep levels', detail: 'Check breakfast/lunch mise en place, note low items for next shift', frequency: 'Daily' },
  { id: 'TSK_026', period: 'Close', name: 'Kitchen shutdown', detail: 'Wrap & label all food, temp check fridges, switch off approved equipment only', frequency: 'Daily' },
  { id: 'TSK_035', period: 'Mid', name: 'Kitchen deep clean', detail: 'Clean under/behind equipment, walls, shelves, hood filters as scheduled', frequency: 'Weekly', dayOfWeek: 'Thursday' },
  { id: 'TSK_040_MAIN', period: 'Mid', name: 'Small maintenance check', detail: 'Check wobbly tables, lights, chairs, doors, note anything for repair', frequency: 'Weekly', dayOfWeek: 'Sunday' },
  
  // PASTRY
  { id: 'TSK_001', period: 'Open', name: 'Warm up machine (Backup)', detail: 'Secondary machine check', frequency: 'Daily' },
  { id: 'TSK_002', period: 'Open', name: 'Dial in house (Backup)', detail: 'Check grind setting', frequency: 'Daily' },
  { id: 'TSK_003', period: 'Open', name: 'Stock cabinet', detail: 'Initial morning pastry layout', frequency: 'Daily' },
  { id: 'TSK_010', period: 'Open', name: 'Label cabinet', detail: 'Stock pastries, label name & date, confirm heat times', frequency: 'Daily' },
  { id: 'TSK_017', period: 'Mid', name: 'Cabinet top-up', detail: 'Top up cabinet, record waste for older items', frequency: 'Daily' },
  { id: 'TSK_023', period: 'Close', name: 'Clear pastry cabinet', detail: 'Remove unsellable items, wrap usable items correctly', frequency: 'Daily' },
  { id: 'TSK_036', period: 'Mid', name: 'Cabinet strip & clean', detail: 'Empty cabinet, full clean of glass, shelves, runners', frequency: 'Weekly', dayOfWeek: 'Thursday' },

  // TRAINING
  { id: 'TSK_037', period: 'Mid', name: 'Coffee training & cupping', detail: 'Taste house & decaf; review recipes and latte art', frequency: 'Weekly', dayOfWeek: 'Friday' },
  { id: 'TSK_038', period: 'Mid', name: 'Service standards refresh', detail: '5–10min huddle on greetings and service flow', frequency: 'Weekly', dayOfWeek: 'Friday' },

  // THE CLOSING CHECKLIST (SERIES 039+)
  { id: 'TSK_039_CLOSE', period: 'Close', name: 'Wipe ALL tables and chairs', detail: 'FOH sanitization', frequency: 'Daily' },
  { id: 'TSK_040_CLOSE', period: 'Close', name: 'Clean table bases', detail: 'Wipe frames and legs', frequency: 'Daily' },
  { id: 'TSK_041', period: 'Close', name: 'Clean menu stand and base', detail: 'Sanitize high-touch menu areas', frequency: 'Daily' },
  { id: 'TSK_042', period: 'Close', name: 'Wipe S&P shakers', detail: 'Check levels and sanitize', frequency: 'Daily' },
  { id: 'TSK_043', period: 'Close', name: 'Clean S&P station', detail: 'Clean trays and cabinet', frequency: 'Daily' },
  { id: 'TSK_044', period: 'Close', name: 'Restock drinks', detail: 'Refill all drink and alcohol fridges', frequency: 'Daily' },
  { id: 'TSK_045', period: 'Close', name: 'Restock cutlery', detail: 'Refill napkins and cutlery trays', frequency: 'Daily' },
  { id: 'TSK_046', period: 'Close', name: 'Clean milk fridge', detail: 'Sanitize inside and out', frequency: 'Daily' },
  { id: 'TSK_047', period: 'Close', name: 'Clean cake cabinet', detail: 'Polish glass and wipe shelves', frequency: 'Daily' },
  { id: 'TSK_048', period: 'Close', name: 'Clean drink fridges', detail: 'Wipe external surfaces', frequency: 'Daily' },
  { id: 'TSK_049', period: 'Close', name: 'Restock cakes', detail: 'Prepare layout for tomorrow', frequency: 'Daily' },
  { id: 'TSK_050', period: 'Close', name: 'Restock ice', detail: 'Top up ice and ice cream', frequency: 'Daily' },
  { id: 'TSK_051', period: 'Close', name: 'Restock smoothie fruit', detail: 'Frozen banana and berries', frequency: 'Daily' },
  { id: 'TSK_052', period: 'Close', name: 'Clean microwave', detail: 'Full internal wipe', frequency: 'Daily' },
  { id: 'TSK_053', period: 'Close', name: 'Clean muffin display', detail: 'Clear crumbs and sanitize', frequency: 'Daily' },
  { id: 'TSK_054', period: 'Close', name: 'Wash blenders', detail: 'Milkshake and smoothie equipment', frequency: 'Daily' },
  { id: 'TSK_055', period: 'Close', name: 'Clean dry products', detail: 'Wipe coffee and tea containers', frequency: 'Daily' },
  { id: 'TSK_056', period: 'Close', name: 'Top up bottles', detail: 'Refill syrup pumps and sauces', frequency: 'Daily' },
  { id: 'TSK_057', period: 'Close', name: 'Clean cupboards', detail: 'Wipe benches and internal shelves', frequency: 'Daily' },
  { id: 'TSK_058', period: 'Close', name: 'Clean equipment area', detail: 'Behind blender and milkshake makers', frequency: 'Daily' },
  { id: 'TSK_059', period: 'Close', name: 'Restock coffee beans', detail: 'Fill display and retail bags', frequency: 'Daily' },
  { id: 'TSK_060', period: 'Close', name: 'Restock consumables', detail: 'Cups, lids, and straws', frequency: 'Daily' },
  { id: 'TSK_061', period: 'Close', name: 'Clean grinders', detail: 'Wipe externals and hoppers', frequency: 'Daily' },
  { id: 'TSK_062', period: 'Close', name: 'Empty bins', detail: 'Replace liners in all areas', frequency: 'Daily' },
  { id: 'TSK_063', period: 'Close', name: 'Vacuum/Sweep', detail: 'Main dining area', frequency: 'Daily' },
  { id: 'TSK_064', period: 'Close', name: 'Sweep/Mop Bar', detail: 'Floor area behind counter', frequency: 'Daily' },
  { id: 'TSK_065', period: 'Close', name: 'Clean sinks', detail: 'Benchtops and boards', frequency: 'Daily' },
  { id: 'TSK_066', period: 'Close', name: 'Soak cloths', detail: 'Bleach soak for cleaning rags', frequency: 'Daily' },
  { id: 'TSK_067', period: 'Close', name: 'Charge Tech', detail: 'Clean and charge iPads/EFTPOS', frequency: 'Daily' },
  { id: 'TSK_068', period: 'Close', name: 'Wipe POS', detail: 'Sanitize keyboards and screens', frequency: 'Daily' },
  { id: 'TSK_069', period: 'Close', name: 'Secure Cash', detail: 'Put cash in safe', frequency: 'Daily' },
  { id: 'TSK_070', period: 'Close', name: 'System Music', detail: 'Music system OFF', frequency: 'Daily' },
  { id: 'TSK_071', period: 'Close', name: 'System Lights', detail: 'All operational lights OFF', frequency: 'Daily' },
  { id: 'TSK_072', period: 'Close', name: 'Facility Secure', detail: 'All doors locked', frequency: 'Daily' },

  // WEEKLY CLOSING SPECIALS
  { id: 'TSK_073', period: 'Mid', name: 'Wash water dispenser', detail: 'Disassemble, wash & reassemble', frequency: 'Weekly', dayOfWeek: 'Monday' },
  { id: 'TSK_074', period: 'Mid', name: 'Wash cutlery tray', detail: 'Wash and sanitise trays', frequency: 'Weekly', dayOfWeek: 'Sunday' },
  { id: 'TSK_075', period: 'Mid', name: 'Wipe chairs (Deep)', detail: 'Wipe frames and legs', frequency: 'Weekly', dayOfWeek: 'Tuesday' },
  { id: 'TSK_076', period: 'Mid', name: 'Clean machine top', detail: 'Deep clean top surface of coffee machine', frequency: 'Weekly', dayOfWeek: 'Monday' },
  { id: 'TSK_077', period: 'Mid', name: 'Clean grinder burrs', detail: 'Deep clean hopper & burr area', frequency: 'Weekly', dayOfWeek: 'Wednesday' },
  { id: 'TSK_078', period: 'Mid', name: 'Defrost freezer', detail: 'Empty and wipe', frequency: 'Weekly', dayOfWeek: 'Wednesday' },
  { id: 'TSK_079', period: 'Mid', name: 'Clean barriers', detail: 'Wipe front barrier surfaces', frequency: 'Weekly', dayOfWeek: 'Monday' },
  { id: 'TSK_080', period: 'Mid', name: 'Wipe open shelving', detail: 'Dust and wipe shelves', frequency: 'Weekly', dayOfWeek: 'Monday' },
  { id: 'TSK_081', period: 'Mid', name: 'Clean cake tracks', detail: 'Strip shelves and clean tracks', frequency: 'Weekly', dayOfWeek: 'Tuesday' },
  { id: 'TSK_082', period: 'Mid', name: 'Dust display shelves', detail: 'Dust and polish', frequency: 'Weekly', dayOfWeek: 'Wednesday' },
  { id: 'TSK_083', period: 'Mid', name: 'Dust walls', detail: 'Dust walls and timber', frequency: 'Weekly', dayOfWeek: 'Friday' },
  { id: 'TSK_084', period: 'Mid', name: 'Wipe black surfaces', detail: 'Wipe all black surfaces', frequency: 'Weekly', dayOfWeek: 'Monday' },
  { id: 'TSK_085', period: 'Mid', name: 'Sweep pylons', detail: 'Sweep between pylons and windows', frequency: 'Weekly', dayOfWeek: 'Thursday' },
  { id: 'TSK_086', period: 'Mid', name: 'Mop under fridge', detail: 'Mop floor underneath milk fridge', frequency: 'Weekly', dayOfWeek: 'Monday' },
  { id: 'TSK_087', period: 'Mid', name: 'Deep clean teapots', detail: 'Soak scrub and rinse', frequency: 'Weekly', dayOfWeek: 'Friday' },
  { id: 'TSK_088', period: 'Mid', name: 'Clean prep jars', detail: 'Wipe choc/chai/mallow area', frequency: 'Weekly', dayOfWeek: 'Tuesday' },
  { id: 'TSK_089', period: 'Mid', name: 'Wash syrup pumps', detail: 'Strip soak and wash', frequency: 'Weekly', dayOfWeek: 'Tuesday' },
  { id: 'TSK_090', period: 'Mid', name: 'Clean fridge seals', detail: 'Brush and wipe seals', frequency: 'Weekly', dayOfWeek: 'Monday' },
  { id: 'TSK_091', period: 'Mid', name: 'Clean fridge interior', detail: 'Remove product and wipe interior', frequency: 'Weekly', dayOfWeek: 'Wednesday' },
  { id: 'TSK_092', period: 'Mid', name: 'Soak utensils', detail: 'Soak additional items/utensils', frequency: 'Weekly', dayOfWeek: 'Tuesday' },
  { id: 'TSK_093', period: 'Mid', name: 'Salt & pepper clean', detail: 'Deep clean all shakers', frequency: 'Weekly', dayOfWeek: 'Friday' },
];

export const INITIAL_RECIPES: Recipe[] = [
  {
    id: 'r1',
    name: 'Gold Coast Latte',
    category: 'Coffee',
    ingredients: ['18.5g House Blend', '220ml Whole Milk', 'Gold Leaf Dusting'],
    method: 'Pull 38g yield in 28-30s. Steam milk to 65C with silky microfoam. Dust with dark cocoa and edible gold.',
    image: 'https://images.unsplash.com/photo-1541167760496-162955ed8a9f?q=80&w=600&auto=format&fit=crop',
    allergens: ['Dairy'],
  },
];
