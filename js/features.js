// The Features page (#/features): what makes Shadow of Death different, with pictures of the real in-game menus.
// Pictures live in img/features/. Keep this in step with the game: add a section when a big feature is added.
(function () {
  const sections = [
    {
      id: 'f-bossevent', title: 'Boss events',
      lead: 'Hosted live: fight waves of monsters on a walled island for prizes.',
      points: [
        'When one starts, a pop-up asks if you want to teleport there.',
        'Beat every wave to win. The lights go out between waves.',
        'You keep your items if you die.',
      ],
      images: [],
    },
    {
      id: 'f-hub', title: 'One Menu Hub for everything',
      lead: 'Press F1 (or the round gold button) and everything is in one glowing window. No hunting through tabs.',
      points: [
        'Home, Teleports, Tasks, Shops &amp; Money, My Account, Donator, Fun &amp; Events, Help and Settings, all in one place.',
        'A search box finds any tile, teleport, setting or command by name.',
        'Recent and favourite tiles for the things you use most. Right-click a tile to pin it.',
        'Pick your own hub colour, or pick a whole style: Classic, Blood Art or Crimson Gold.',
        'Turn the round buttons and on-screen boxes you want on or off in Settings &rsaquo; Widgets, and Shift + drag them anywhere on screen.',
      ],
      images: [['hub-home.png', 'The Menu Hub home page'], ['hub-teleports.png', 'The Teleports page of the Menu Hub']],
    },
    {
      id: 'f-styles', title: 'Three looks for the whole screen',
      lead: 'Crimson Gold is the normal look: dark crimson with gold edges on everything, from the map to the bank.',
      points: [
        'The hub, map, inventory, chat, hotbars, bank, shops, trading and pop-ups all match.',
        'Prefer something else? Pick <b>Classic</b> or <b>Blood Art</b> in Menu Hub &rsaquo; Settings &rsaquo; UI. One click changes everything.',
        'Switch single parts off if you only want some of it, and Shift + drag the map, chat and inventory where you like them.',
      ],
      images: [['style-crimson.jpg', 'Crimson Gold on the whole screen'], ['style-crimson-hub.jpg', 'The Menu Hub in Crimson Gold']],
    },
    {
      id: 'f-betahd', title: 'Beta HD: brand-new graphics',
      lead: 'New light, shadows, water, grass, trees and buildings for the whole world. It is a test, so it is off until you turn it on. Windows PCs only.',
      points: [
        'Turn it on in Menu Hub &rsaquo; Settings &rsaquo; Display &rsaquo; <b>Beta HD</b>, then close and reopen the game. The first time it downloads about 100 MB.',
        'Press <b>F9</b> to switch between the new graphics and the old HD look while you play.',
        'At home the minimap is a real picture of the island from above.',
        'Slower PC? <b>Shift + F9</b> turns on a lighter setting.',
      ],
      images: [['beta-hd-varrock.jpg', 'Varrock square in Beta HD'], ['beta-hd-beach.jpg', 'Catherby beach in Beta HD']],
    },
    {
      id: 'f-shop', title: 'Shop from anywhere',
      lead: 'The Hub\'s shop button lets you open the shops without walking to them. Buy supplies in the middle of a task, a boss trip or a skilling session.',
      points: [
        'Open Shops &amp; Money in the Hub and pick a shop: no teleporting, no running back to town.',
        'Your own Home Shop and the Player Owned Shops board are in the same place.',
        'The Money Guide, Trading Post and prices are one click away too.',
      ],
      images: [['hub-shops.webp', 'Shops & Money in the Menu Hub'], ['player-shops.png', 'Player Owned Shops']],
    },
    {
      id: 'f-hotbars', title: 'Hotbars and Fight Mode',
      lead: 'Two optional bars on your screen turn a fight into a few key presses.',
      points: [
        '<b>Combat Hotbar:</b> food, potions and weapons. Press a key to eat, drink or wield, and it shows how many you have left.',
        '<b>Prayer and Spell Hotbar:</b> prayers, curses and spells from every book. Prayers light up while they are on.',
        '<b>Fight Mode:</b> one button and plain 1&ndash;9 use prayers and spells while Shift + 1&ndash;9 use items. Chat still works.',
        'Drag slots to swap them. Move and resize each bar however you like.',
      ],
      images: [['hotbar-combat.png', 'The Combat Hotbar (items)'], ['hotbars.png', 'The Prayer and Spell Hotbar']],
    },
    {
      id: 'f-keys', title: 'Keybinds you control',
      lead: 'Every hotbar key can be changed to any key, key combination or mouse button.',
      points: [
        'Bind a slot to Alt + a number, to the middle mouse button, to a side button, or to anything you like.',
        '<b>Presets:</b> a preset is a full set of your keys. You get three, saved on your account, so they follow you to any computer.',
        'Each computer uses the preset you picked on it. Put your Mac on one preset and your Windows PC on another, and each keeps its own keys.',
        '<b>Rename them:</b> click Rename and call a preset anything: Mac, Windows, Bob&rsquo;s PC. (A name is remembered on the computer you renamed it on.)',
        'A key that is already used tells you what uses it. One button puts everything back to factory.',
      ],
      images: [['keybinds.png', 'The Keybinds window']],
    },
    {
      id: 'f-deathzone', title: 'The Death Zone and Death\'s Contracts',
      lead: 'A whole zone built for grinding, with contracts, rewards and a way to sell what you kill.',
      points: [
        'Pens of monsters to fight, a Sell window for the loot, prestige, and Reaper\'s Mark.',
        'Death\'s Contracts: take a contract, finish it, claim the reward. A box on screen tracks your current one.',
        'Everything is reached from the Hub.',
      ],
      images: [],
    },
    {
      id: 'f-modes', title: 'Pick how you play: game modes',
      lead: 'Easy to Ultimate Ironman, each with its own XP rate and drop bonus.',
      points: [
        'Easy, Normal, Hard, Ironman, Hardcore Ironman and Ultimate Ironman, plus <b>Realistic</b> mode.',
        'Higher risk means better drop bonuses. You choose when you make your character, and the picker shows exactly what each mode means.',
        '<b>Realistic mode:</b> a slow, earned way to play with 1x XP in every skill, but generous loot: +30% drop rate, rare drops 7x more often and a 15% chance of double drops. It has its own 2x XP on weekends and a closed economy (you trade only with other Realistic players).',
        '<b>Earn Death rank by playing:</b> in Realistic mode every skill you take to 99 gives a $50 Bond. Four 99s reach Shade, <b>20 of your 99s reach Death rank</b>, and all 25 give $1,250 of rank progress.',
      ],
      extra: '<div class="tbl"><table><tr><th>Mode</th><th>Combat XP</th><th>Skilling XP</th><th>Bonus</th><th>Good for</th></tr>'
        + '<tr><td><b>Easy</b></td><td class="v">125x</td><td class="v">50x</td><td>&mdash;</td><td>Getting maxed fast and going straight to bossing</td></tr>'
        + '<tr><td><b>Normal</b></td><td class="v">10x</td><td class="v">10x</td><td>+5% drop rate</td><td>A proper grind that still moves</td></tr>'
        + '<tr><td><b>Hard</b></td><td class="v">5x</td><td class="v">5x</td><td>+10% drop rate, 5% chance of double drops</td><td>Veterans who want the best loot luck</td></tr>'
        + '<tr><td><b>Ironman</b></td><td class="v">25x</td><td class="v">15x</td><td>+5% drop rate</td><td>Doing everything yourself (no trading, limited shops)</td></tr>'
        + '<tr><td><b>Hardcore Ironman</b></td><td class="v">25x</td><td class="v">15x</td><td>+10% drop rate</td><td>Ironman, with higher stakes</td></tr>'
        + '<tr><td><b>Ultimate Ironman</b></td><td class="v">25x</td><td class="v">15x</td><td>&mdash;</td><td>The hardest way to play</td></tr>'
        + '<tr><td><b>Realistic</b></td><td class="v">1x</td><td class="v">1x</td><td>+30% drop rate, rare drops 7x more often, 15% chance of double drops</td><td>Earning every level, with generous loot (closed economy)</td></tr></table></div>',
      images: [],
    },
    {
      id: 'f-donor', title: 'Donator ranks and bonds',
      lead: 'Nine ranks from Lost Soul to Oblivion, with perks you can read before you spend anything.',
      points: [
        'Every rank and every perk is listed in the Donation guide, in the game and on the Donate page.',
        'Bonds let you get ranks in game, without paying real money. They drop from bosses, raids and events, and you earn them from milestones: your first 99, total level 2,000, <b>all 99s</b> and the Completionist cape.',
        'Rank icons show beside your name in chat.',
      ],
      images: [['donation-guide.png', 'The Donation guide']],
    },
    {
      id: 'f-events', title: 'Events that change the world',
      lead: 'Halloween and Christmas are not just a message in chat: the whole home area changes.',
      points: [
        'The home AFK tree changes for each event, with its own drops and its own currency (candy and candy canes).',
        'Santa\'s Workshop shop, a snow imp hunt for the Santa outfit, falling snow and a decorated Event Garden.',
        'Double XP and double drops events with a countdown box on screen.',
      ],
      images: [['christmas.webp', 'The Christmas AFK tree and Event Garden']],
    },
    {
      id: 'f-scores', title: 'High Scores and your Profile',
      lead: 'See where you stand, in the game and on this website.',
      points: [
        'A High Scores window in the game with real skill icons, a search box and a page for every player.',
        'The same scores on the website, updated every minute.',
        'A Profile page with your levels, play time, login streak and boss kills.',
      ],
      images: [['high-scores.webp', 'The High Scores window'], ['profile.webp', 'A player Profile']],
    },
    {
      id: 'f-daily', title: 'Daily Tasks and Login Streak',
      lead: 'A reason to log in, and a reward for coming back.',
      points: [
        'Daily Tasks with their own rewards, shown in the Hub.',
        'A Login Streak that keeps count and pays out.',
        'A welcome page that tells you what changed since you were last on.',
      ],
      images: [['welcome.png', 'The welcome page']],
    },
    {
      id: 'f-phone', title: 'Play on your phone',
      lead: 'The same game, server and account on your phone. Open shadowofdeath.duckdns.org:43602, add it to your home screen and play sideways.',
      points: [
        'Touch controls: tap to click, hold for the right-click menu (with extra-tall rows), drag to turn the camera, pinch to zoom.',
        'Big tab buttons with the game\'s own pictures, an Esc button that closes windows and a phone keyboard button.',
        'Your hotbars work by touch. The + button adds prayers and spells and moves the bars and the round buttons.',
        'Hide the chat, the hotbars or all the top buttons when you want a clean screen. It\'s new, so tell us about any bugs with the round ! button.',
      ],
    },
    {
      id: 'f-soulblade', title: 'The Soulblade',
      lead: 'A sword that grows with you, earned through its own quest.',
      points: [
        'The quest Soul of the Shadow Knight: find four soul fragments, fill them with kills, then face the Shadow of Vaelor and choose his fate. Talk to Captain Vaelor on the home island (combat level 70).',
        'The sword grows to soul level 10, heals you on every hit and has a special attack, Soul Rend, from soul level 5.',
        'At soul levels 3, 6 and 9 you pick a path (Hungry or Furious, Hunter or Giant-slayer, Reaper or Guardian). All three stack.',
        'At level 10, finish the awakening tasks to make it the Awakened Soulblade. Beat the hard-mode shadow for a glowing aura.',
      ],
    },
    {
      id: 'f-more', title: 'And more',
      lead: 'Things you will notice as you play.',
      cards: [
        ['Change My Look', 'Change your hair, skin, clothes and colours any time, free, with the full character editor.'],
        ['Mystery boxes', 'Boxes with their own opening effects when you open them.'],
        ['Ore Box and Metal Bank', 'Store ores and wood, and bank metals, without filling your bag.'],
        ['Elite Slayer', 'From 99 Slayer: its own window with your Elite task, level 99 to 120, unlocks and points.'],
        ['Upgrade workbench', 'Turn strong items into stronger ones. A guide shows what each upgrade needs and where to get it.'],
        ['Duo Slayer', 'Take a Slayer task with a partner and keep your own tasks.'],
        ['Custom items and models', 'Items, NPCs and objects with their own looks, made for this server.'],
        ['Your Player Info', 'Your levels, streaks, money pouch and play time in one tab.'],
        ['Bug reports and suggestions', 'Report a bug or send an idea straight from the game. It goes to the owner, and fixes are announced in your Inbox.'],
        ['The launcher', 'A small program that keeps your game up to date by itself.'],
      ],
      images: [['player-info.png', 'The Player Info tab']],
    },
  ];

  const toc = sections.map((s) => `<a href="#${s.id}">${s.title}</a>`).join('');
  const html = sections.map((s) => {
    const pics = (s.images || []).map(([f, alt]) => `<figure class="feat-pic"><img src="img/features/${f}" alt="${alt}" loading="lazy"><figcaption>${alt}</figcaption></figure>`).join('');
    const pts = s.points ? `<ul>${s.points.map((p) => `<li>${p}</li>`).join('')}</ul>` : '';
    const extra = s.extra || '';
    const cards = s.cards ? `<div class="grid">${s.cards.map(([t, d]) => `<div class="card"><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>` : '';
    return `<section class="feat" id="${s.id}"><h2>${s.title}</h2><p class="feat-lead">${s.lead}</p>${pts}${extra}${cards}${pics ? `<div class="feat-pics">${pics}</div>` : ''}</section>`;
  }).join('');


  // Click a picture to see it big; click anywhere or press Esc to close.
  document.addEventListener('click', (e) => {
    const img = e.target.closest && e.target.closest('.features .feat-pic img');
    if (!img) return;
    const box = document.createElement('div');
    box.className = 'lightbox';
    box.innerHTML = `<img src="${img.src}" alt="${img.alt || ''}"><span>${img.alt || ''} &mdash; click or press Esc to close</span>`;
    const close = () => { box.remove(); document.removeEventListener('keydown', onKey); };
    const onKey = (k) => { if (k.key === 'Escape') close(); };
    box.addEventListener('click', close);
    document.addEventListener('keydown', onKey);
    document.body.appendChild(box);
  });

  window.FEATURES_TOC = toc;
  window.FEATURES_HTML = html;
})();
