// The player guide (#/guide), copied from "Shadow of Death - Player Guide.html" in the server folder.
// Contents links (#start, #slayer...) scroll within the page; app.js handles them so they don't change the route.
window.GUIDE_TOC = `  <a href="#start">1. Getting in</a>
  <a href="#modes">2. Game modes</a>
  <a href="#first">3. Your first hour</a>
  <a href="#buttons">4. Buttons &amp; tabs</a>
  <a href="#panels">5. Every panel</a>
  <a href="#home">6. Around home</a>
  <a href="#skills">7. Levelling skills</a>
  <a href="#slayer">8. Slayer</a>
  <a href="#reaper">9. Reaper tasks</a>
  <a href="#contracts">10. Skilling contracts</a>
  <a href="#daily">11. Daily tasks</a>
  <a href="#money">12. Making money</a>
  <a href="#bossing">13. Bossing</a>
  <a href="#raids">14. Raids</a>
  <a href="#boxes">15. Boxes, keys &amp; tickets</a>
  <a href="#trading">16. Trading Post &amp; shops</a>
  <a href="#donator">17. Donator ranks</a>
  <a href="#extras">18. Fun extras</a>
  <a href="#commands">19. Commands</a>
  <a href="#tips">20. Tips &amp; known issues</a>
`;
window.CLIENT_INSTALL_STEPS = (showClientLink = false) => `
    <ol class="steps">
      <li>Click <b>Download for Windows</b>${showClientLink ? ' on <a href="#/play">Get the Client</a>' : ' above'}. Java comes with the installer.</li>
      <li>Run it. If Windows shows a blue <b>"Windows protected your PC"</b> box, click <b>More info</b>, then <b>Run anyway</b>. It's safe: Windows shows that for any new game that isn't from a big company. You get a desktop shortcut and a Start menu entry, with no admin prompt.</li>
      <li>Open <b>Shadow of Death</b>. The launcher checks for updates every time and downloads them for you, so you never have to reinstall. It also shows whether the server is online and how many people are playing.</li>
      <li>Press <b>PLAY</b>.</li>
    </ol>
    <div class="tip"><b>Black screen when you maximise?</b> Open the launcher's <b>Settings</b> and turn on <b>safe graphics</b>.</div>
`;
window.GUIDE_HTML = `
<!-- 1 -->
<section class="ch" id="start">
  <h2><span class="num">1</span>Getting in</h2>
  <div class="card">
    <h3>Download &amp; install</h3>
    ${window.CLIENT_INSTALL_STEPS(true)}
  </div>
  <div class="card" id="phone">
    <h3>Playing on your phone (new)</h3>
    <p>There's also a phone version. It's the same game, the same server and the same accounts, so you can log in with your normal name and password. It's new, so expect a few rough edges and send a bug report (the round <span class="btn-ico">!</span> button) if something's off.</p>
    <ol class="steps">
      <li>On your phone, open <b>Safari</b> (iPhone) or <b>Chrome</b> (Android) and go to <b>http://shadowofdeath.duckdns.org:43602</b></li>
      <li>Add it to your home screen. On iPhone: tap the <b>Share</b> button, then <b>Add to Home Screen</b>. On Android: tap the <b>&#8942;</b> menu, then <b>Add to Home screen</b>.</li>
      <li>Open <b>Shadow of Death</b> from your home screen and turn the phone sideways. The first start takes a little while because it downloads the game.</li>
    </ol>
    <h4>Controls</h4>
    <ul>
      <li>Your <b>screen stays awake</b> while the game is open. On Android your <b>battery level</b> shows in the top-left corner.</li>
      <li><b>Sound</b> starts after your first tap (phones need a tap before they play sound). On iPhone, turn the volume up; if it is still quiet, check the game's own volume sliders.</li>
      <li><b>Tap</b> = click. <b>Hold your finger still</b> for half a second = right-click menu (the rows are extra tall on phones).</li>
      <li><b>Drag one finger</b> on the world to turn the camera. Drag items in the inventory or bank to move them.</li>
      <li><b>Pinch</b> or <b>slide two fingers</b> to zoom. In windows and lists, drag to scroll.</li>
      <li>The big buttons down the right side open your tabs (inventory, stats, prayer and the rest).</li>
      <li><b>Hotbars</b> have 5 slots each on phones. Hold an item, prayer or spell and pick <b>Hotbar: add or remove</b> to fill one. Drag the hotbars, chat and trackers where you like with <b>More</b> &gt; <b>Settings</b> &gt; <b>Move things</b>. <b>Log out</b> is under <b>More</b>. <b>Hide the chat</b> with the small arrow at the end of its buttons; the speech bubble button brings it back.</li>
    </ul>
    <h4>The buttons along the top</h4>
    <table>
      <tr><td><b>&#8249;</b></td><td>Fold the top buttons away (tap again to bring them back)</td></tr>
      <tr><td><b>100%</b></td><td>Game size: smaller text and windows or bigger</td></tr>
      <tr><td><b>&#x26F6;</b></td><td>Full screen (Android)</td></tr>
      <tr><td><b>Esc</b></td><td>Closes the open window (graphics, bank and so on)</td></tr>
      <tr><td><b>&#9000;</b></td><td>Opens the phone keyboard for chatting</td></tr>
      <tr><td><b>GPU / CPU</b></td><td>Drawing mode. GPU is faster; try CPU if the screen goes black</td></tr>
      <tr><td><b>Chat</b></td><td>Hide or show the chat box</td></tr>
      <tr><td><b>Bars</b></td><td>Hide or show the combat and prayer/spell hotbars</td></tr>
      <tr><td><b>+</b></td><td>Set-up mode: tap a prayer or spell to add it to a hotbar, tap a hotbar slot to empty it, drag a hotbar or a round button (Hub, T and the rest) to move it</td></tr>
      <tr><td><b>&#8634;</b></td><td>Shows while <b>+</b> is on: puts the round buttons and hotbars back where they started</td></tr>
    </table>
    <p>When a window like the bank or the Menu Hub is open, only <b>Esc</b> and the keyboard stay on screen, and the hotbars step aside.</p>
    <div class="tip"><b>Getting the latest version:</b> close the app fully and open it again.</div>
    <div class="warn"><b>Good to know:</b> the phone version needs a fairly new phone. Some phones stutter or freeze for a moment, especially when switching tabs; if it gets bad, close the app fully and reopen it. It's been tested on iPhone; Android should work but hasn't been tested much yet.</div>
  </div>
  <div class="card">
    <h3>Making your account</h3>
    <p>There's no sign-up page. Type a name and a password on the login screen and that account is created the first time you log in. <b>Remember the password</b>, because it's the only thing that protects your account.</p>
    <div class="warn"><b>Name rules.</b> Breaking these gives "Invalid loginserver requested" or "Invalid username":
      <ul>
        <li><b>12 characters or fewer</b>, spaces included</li>
        <li>Letters, numbers and spaces only. It can't start or end with a space or underscore.</li>
        <li>It can't contain <b>mod</b>, <b>admin</b> or <b>owner</b> (so nobody can fake a staff name)</li>
      </ul>
    </div>
    <p><b>Saved accounts:</b> after your first successful login, a card with your name shows under the login box. Next time just click the card to log in. The small X forgets it. The cards are on two tabs, <b>Main</b> and <b>Other</b>, with 4 accounts each. Right-click a tab (hold it on a phone) to rename it, then press Enter. Drag a card to rearrange them: onto another card to swap, onto an empty one or the other tab to move it. The Discord and Website buttons are at the top left.</p>
  </div>
  <div class="card">
    <h3>The Lobby &amp; Welcome window</h3>
    <p>After logging in you see the <b>Lobby</b>. It shows your character, players online, any double XP or drops running, the latest news and the latest big drop. Click <b>Enter world</b> (or press <kbd>Enter</kbd>).</p>
    <p>In game, the <b>Welcome window</b> pops up. It lists everything worth doing right now (double XP, events, daily tasks, slayer, Reaper task, contracts), and each row opens its window. Reopen it any time with the round <span class="btn-ico">M</span> button, <code>::welcome</code> or the Menu Hub's <b>Help &gt; New Player Guide</b> tile.</p>
    <h3>Join the Discord</h3>
    <p>News, patch notes, events, help and the community are on our Discord: <a href="https://discord.gg/NMSgZaPEKT">discord.gg/NMSgZaPEKT</a> (also the <b>Discord</b> button at the top of the website, <code>::discord</code> in game, or the Menu Hub's <b>Help &gt; Discord</b> tile).</p>
    <ol>
      <li>Make your game account first and log in once.</li>
      <li>Open the <b>Menu Hub</b> (<kbd>F1</kbd>) &gt; <b>Home</b> &gt; <b>Link Accounts</b> &gt; <b>Link Discord</b>. You get a 6-letter code and the Discord invite opens.</li>
      <li>Join the Discord. At first you only see <b>The Gates</b> (welcome, rules, ranks, how to play).</li>
      <li>In <b>#verify</b>, click <b>Verify</b> and type the code (or type <code>/link CODE</code> in any channel). Done: your server name becomes your in-game name, your game rank becomes your Discord rank and the rest of the server opens.</li>
    </ol>
    <div class="tip">You get a free <b>Legendary mystery chest</b> the first time you link Discord. The code works for 10 minutes; click Link Discord again for a new one. Verify only works while the game server is online.</div>
    <h3>Link the website</h3>
    <p>Menu Hub &gt; <b>Link Accounts</b> &gt; <b>Link Website</b>. The website opens already knowing your character: log in, or make an account, and it links by itself (no code to type). Your forum profile then shows your levels and rank. Unlink either one from the same window.</p>
    <h3>Discord giveaways and game nights</h3>
    <p>Only linked players can join. On a giveaway post click <b>Enter</b>; if you win, the prize goes straight into your game account (or waits for your next login). On game nights, linked players in the voice channel (or who react to the post) get the reward in game. Big drops, pets, 99s and maxing are posted in <b>#drops-and-achievements</b>.</p>
    <h3>Need help? Open a ticket</h3>
    <p>In our Discord, <b>#open-a-ticket</b> has two buttons: <b>Get help</b> and <b>Report someone</b> (where it happened: In game, Discord or Website). Fill in the short form and you get your own private ticket that only you and the staff can see. One open ticket at a time; you don't need to link your account first.</p>
    <h3>Drop parties</h3>
    <p><b>Boss events:</b> when the owner starts one, a pop-up asks if you want to teleport (or type <b>::bossevent</b>). Beat every wave to win prizes; chat counts down to the start, and the screen goes dark between waves. You keep your items if you die there.</p>
    <p>The <b>Falador Party Room</b> is open: type <b>::party</b> to go. Put items in the party chest (they can&#39;t come back out), then pull the lever (1,000 coins) and after 30 seconds balloons fall all over the room. Click <b>Burst</b> on a balloon: some hold an item, some are empty, and what you pop is yours for a minute. The owner also throws big drop parties with free prizes, announced in game and in Discord; during those only staff can add to the chest.</p>
    <h3>Prize Wheel</h3>
    <p>Every so often the owner spins the <b>Prize Wheel</b>: a wheel with everyone online pops up in the middle of your screen, and whoever it lands on wins a prize straight into their inventory. It shows live in Discord too. Busy players (fighting, Wilderness, minigames) only get a chat line. Turn the pop-up off in Menu Hub &gt; Settings &gt; Widgets &gt; Prize Wheel; you can still win.</p>
  </div>
</section>

<!-- 2 -->
<section class="ch" id="modes">
  <h2><span class="num">2</span>Game modes</h2>
  <div class="card">
    <p>New accounts pick a mode before they can move. <b>You can't change it afterwards</b>, so choose carefully.</p>
    <p><b>The mode picker:</b> every open mode is a card showing its XP and drop rate. Click a card to see everything about it (XP, drops, trading, rules and the whole starter kit with pictures), then click <b>Confirm</b>. Closed it by accident? Type <code>::pickmode</code> to open it again.</p>
    <div class="tbl"><table>
      <tr><th>Mode</th><th>Combat XP</th><th>Skilling XP</th><th>Bonus</th><th>Good for</th></tr>
      <tr><td><b>Easy</b></td><td class="v">125x</td><td class="v">50x</td><td>&mdash;</td><td>Getting maxed fast and going straight to bossing</td></tr>
      <tr><td><b>Normal</b></td><td class="v">10x</td><td class="v">10x</td><td>+5% drop rate</td><td>A proper grind that still moves</td></tr>
      <tr><td><b>Hard</b></td><td class="v">5x</td><td class="v">5x</td><td>+10% drop rate, 5% chance of double drops</td><td>Veterans who want the best loot luck</td></tr>
      <tr><td><b>Ironman</b></td><td class="v">25x</td><td class="v">15x</td><td>+5% drop rate</td><td>Doing everything yourself (no trading, limited shops)</td></tr>
      <tr><td><b>Hardcore Ironman</b></td><td class="v">25x</td><td class="v">15x</td><td>+10% drop rate</td><td>Ironman, with higher stakes</td></tr>
      <tr><td><b>Ultimate Ironman</b></td><td class="v">25x</td><td class="v">15x</td><td>&mdash;</td><td>The hardest way to play</td></tr>
      <tr><td><b>Realistic</b></td><td class="v">1x</td><td class="v">1x</td><td>+30% drop rate, rare drops 7x more often, 15% chance of double drops</td><td>Earning every level, with generous loot (closed economy)</td></tr>
    </table></div>
    <p>Every mode starts with a starter kit: gear, weapons, runes, arrows and coins (1M, 100K for Ironmen, 250K for Realistic).</p>
    <div class="tip"><b>Ironmen:</b> you can't trade, use the Trading Post, gamble or play Blackjack, and you only see the shops Ironmen are allowed to use, plus the two Ironman shops.</div>
    <h3>Special modes</h3>
    <p>The owner can add new game modes at any time, so the picker may show more than the six above. A special mode plays like one of the normal ones (its trading, Grand Exchange and bank rules) but can change things like:</p>
    <ul>
      <li><b>Rare drops</b> 2x, 5x or 10x more often.</li>
      <li><b>No XP boosts</b>: weekend double XP, vote XP and XP items don't count.</li>
      <li><b>Weekend XP for that mode only</b>: its own bonus on the weekend days, even when XP boosts are ignored.</li>
      <li><b>New-account XP bonus</b>: extra XP in a skill while it is still low (set level), so the start is gentler.</li>
      <li><b>No donator power perks</b>: donator rank XP and drop-rate boosts do not count (donators keep every other perk).</li>
      <li><b>Doubled gathering</b>: a chance that mined ore, chopped logs or caught fish come doubled, and a chance that a kill drop is doubled.</li>
      <li><b>Shop prices and task rewards</b>: cheaper or dearer shops, and bigger or smaller Slayer and Death contract rewards.</li>
      <li><b>Level 99 rewards</b>: an item the moment a skill reaches 99, chosen per skill by the owner. This can be the <b>$50 Bond (Untradeable)</b>: it gives $50 of rank and 50 Credits when claimed, but it can't be traded or sold.</li>
      <li><b>Trading only with players on the same mode</b> (trades, duels, the Trading Post and picking up items each other drops).</li>
      <li>Its own <b>HD chat icon and tag</b>, shown before your name in chat and in <code>::yell</code>; the same art shows in the Donation Guide, your Profile and the Donator Panel tile.</li>
    </ul>
    <p>The mode's card and page in the picker show exactly what it does.</p>
    <h3>Realistic mode</h3>
    <p>A slow, earned way to play: <b>1x XP</b> in every skill, but friendlier loot. These are the owner's current settings (the owner can change the numbers; the mode's card in the picker always shows the live ones).</p>
    <div class="tbl"><table>
      <tr><th>What</th><th>Realistic</th></tr>
      <tr><td><b>XP</b></td><td>1x combat and skilling. Weekend double XP, vote XP and XP items don't count, but this mode has its own <b>2x XP on the weekend days</b>.</td></tr>
      <tr><td><b>Drops</b></td><td>+30% drop rate, rare drops 7x more often, a 15% chance a drop is doubled, and a 15% chance mined ore, chopped logs and caught fish come doubled.</td></tr>
      <tr><td><b>Slayer and Death contracts</b></td><td>150% rewards.</td></tr>
      <tr><td><b>Start</b></td><td>250,000 coins and a basic kit (iron gear, leather, shortbow, staff of air with runes, Ghostly robes).</td></tr>
      <tr><td><b>Grand Exchange</b></td><td>Realistic has no other players to trade with, so its <b>Grand Exchange is a pretend market</b>: every item you can trade is for sale and wanted at a fixed price. You <b>buy for 10% more</b> than the guide price and <b>sell for 10% less</b>, then 2% tax comes off sales, so there is no haggling and no quick profit from buying and selling the same thing. An offer takes <b>1 to 10 minutes</b> to fill, in a few pieces, and keeps filling while you are logged out; collect it at the Grand Exchange. Items worth 5,000,000 or more can only be bought 5 at a time every 4 hours. Player shops in the Trading Post work as normal. (The owner can change these numbers or turn this on for other modes.)</td></tr>
      <tr><td><b>Level 99 reward</b></td><td>Every skill that reaches 99 gives a <b>$50 Bond (Untradeable)</b>: claiming it adds $50 to your donator rank and gives 50 Credits. It can't be traded or sold, and it never gives the drop boost. Four 99s reach Shade ($200); <b>20 of your 99s reach Death rank ($1,000)</b>; all 25 are $1,250 of rank progress.</td></tr>
    </table></div>
    <div class="tip"><b>You can:</b> use every donator perk you have unlocked, including the pen, elite Slayer and the Death Zone. <b>You can't:</b> trade, duel, use the Trading Post or pick up dropped items with players on other modes, and donator rank XP and drop-rate boosts don't count here.</div>
    <div class="tip"><b>If a mode is removed:</b> you keep all your items and levels. You'll see "This game mode has been discontinued" and get the picker to choose a new one.</div>
  </div>
</section>

<!-- 3 -->
<section class="ch" id="first">
  <h2><span class="num">3</span>Your first hour</h2>
  <div class="card">
    <h3>A good order to do things in</h3>
    <ol class="steps">
      <li><b>Read the Welcome window</b> to see whether double XP or a world event boss is up right now.</li>
      <li><b>Open the Money guide</b> (<code>::guide</code>). It shows every way to earn on the server, and you can click any line to teleport there.</li>
      <li><b>Check your Daily tasks</b> (the <span class="btn-ico">D</span> button). You get three tasks a day worth <b>8M&ndash;30M each</b>, plus an Elite box for finishing all three.</li>
      <li><b>Get a Slayer task</b> from a slayer master at home. Tasks give XP, coins per kill, a big payout at the end and box chances. Use <b>Teleport to task</b> in the Slayer Task window.</li>
      <li><b>Pick a Skilling contract</b> (<code>::contracts</code>) for whatever skill you're training. It pays about 40% more than selling.</li>
      <li><b>Sell spare loot</b> at the Trading Post (Quick Sell) for fast cash, and buy upgrades from the shops (<code>::shops</code>).</li>
      <li>Once your combat is decent, start <b>bossing</b>: God Wars, Vorkath, Zulrah and the rest, all in the Teleport Manager. Then get a <b>Reaper task</b> from Death. Every boss with a pet is in <b>F1 &gt; Teleports &gt; Bosses</b>.</li>
      <li>Team up for <b>raids</b> at the Raid Board for the best loot in the game.</li>
    </ol>
    <div class="good"><b>The goal:</b> the economy is tuned so a dedicated player can afford a full <b>Torva or Primal</b> set in about a week of play.</div>
  </div>
</section>

<!-- 4 -->
<section class="ch" id="buttons">
  <h2><span class="num">4</span>Buttons &amp; tabs</h2>
  <div class="grid">
    <div class="card"><h3><span class="btn-ico">&#9776;</span> Menu Hub</h3><p>Everything in one window: tabs down the left (Home, Teleports, Tasks, Shops &amp; Money, My Account, Donator, Fun &amp; Events, Help, Settings), big tiles on the right. Click a tile to open it; panels opened from a tile have a <b>&lt; Hub</b> button to go back. Open it with the <b>Menu Hub button</b> under the minimap, <kbd>F1</kbd> or <code>::hub</code>. It also opens when you log in. Donator tiles only show if you have the rank. Tiles are grouped under small headings, and a page that has more than fits shows a coloured <b>scroll bar</b> on the right (drag it or use the mouse wheel). Press <kbd>Esc</kbd> to close the hub.</p></div>
    <div class="card"><h3><span class="btn-ico">&#9889;</span> Right now</h3><p>The top of the hub's <b>Home</b> page shows what's on right now: <b>Double XP</b>, <b>Double drops</b> (with time left), the <b>World boss</b> (when the next one comes, or which is up &mdash; click it to go there) and how many players are <b>Online</b>. Anything ON glows.</p></div>
    <div class="card"><h3><span class="btn-ico">&#128269;</span> Hub search</h3><p>Click <b>Search everything...</b> at the top right of the Menu Hub and type: panels ("money", "ge", "drops"), teleports by name or nickname ("zulrah", "gwd", "jad" &mdash; click to teleport straight there), commands ("bank", "lock xp") and settings ("hide buttons"). Small typos are fine ("slyer"). <kbd>Enter</kbd> opens the best match, <kbd>Esc</kbd> clears. The last tile, <b>Find "..."</b>, looks your words up as an item.</p></div>
    <div class="card"><h3><span class="btn-ico">&#128273;</span> Change password</h3><p>Open the hub and go to <b>Settings &gt; Account</b> (or search "password"). Type your current password, your new password, and the new one again, then click <b>Change password</b>. What you type shows as stars and never goes in the chat. New passwords are 5 to 15 characters with no spaces, and capitals count. New here? <b>Help &gt; New Player Guide</b> (the M button) shows your status and what to do next.</p></div>
    <div class="card"><h3><span class="btn-ico">&#9733;</span> Favourites &amp; badges</h3><p>Click the small <b>&#9733;</b> on any hub tile to make it a favourite (up to 6): favourites show first on <b>Home</b>, followed by the last 4 tiles you opened (RECENT). A pulsing <b>gold dot</b> on a tile or tab means something is waiting: daily tasks left, no slayer or boss task, a donator box to claim, or a bug reward. Hover the tile to see what.</p></div>
    <div class="card"><h3><span class="btn-ico">&#9881;</span> Settings pages</h3><p>Menu Hub &rsaquo; Settings has big page buttons along the top. <b>Display</b>: names, titles, 10x hits, ground item names, draw distance, virtual levels. <b>Chat</b>: drop broadcasts, hover and staff login messages. <b>Loot</b>: loot beams, <b>Loot all window</b> on or off, <b>Low HP warning</b> (red flash under 25% health), lock XP. <b>Hub</b>: open at login, glow, bigger tiles, high contrast, reset positions. <b>UI</b>: pick your style (see the card below). <b>Donator</b>: pick your title, shadow, yell and chat colours with a live preview, plus custom title, display name and more (only what your rank unlocks); <b>Reset look</b> puts it all back to your rank's normal look. All saved on your account.</p></div>
    <div class="card"><h3><span class="btn-ico">&#128176;</span> Loot all</h3><p>Pick up one item while more of <b>your own</b> drops are within 7 squares and the <b>Loot all</b> window opens. Click any item in the list to take it, or press <b>Loot all</b>. The three buttons at the top are your filter for the Loot all button: <b>Min</b> (lowest value to pick up), <b>Bones</b> yes or no, and <b>Skipped</b> (your skip list). Press <b>Skip</b> beside an item to make Loot all leave it on the ground every time. You can still click a skipped item to take it. Press <kbd>Esc</kbd> to close. Do not want the window? Turn it off in Menu Hub &rsaquo; Settings &rsaquo; <b>Loot</b>.</p></div>
    <div class="card"><h3><span class="btn-ico">&#10070;</span> Styles: Classic, Blood Art, Crimson Gold</h3><p>Menu Hub &rsaquo; Settings &rsaquo; <b>UI</b> has three big buttons. Crimson Gold is what everyone starts with. <b>Classic</b> is the normal look, <b>Blood Art</b> is dark red with skulls, and <b>Crimson Gold</b> is dark crimson with gold edges and new lettering on everything: hub, map, inventory, chat, hotbars, bank and shops. Under them you can switch single parts off, and <b>Reset</b> puts a moved part back. In the big window mode, hold <b>Shift</b> and drag the map, inventory or chat to move it. Blood Art and Crimson Gold also give you the bigger <b>lobby</b> screen when you log in, with what to do next. Your style is saved on your computer.</p></div>
    <div class="card"><h3><span class="btn-ico">&#9986;</span> Change My Look</h3><p>Menu Hub &rsaquo; My Account &rsaquo; <b>Change My Look</b> lets you change your hair, skin, clothes and colours any time, for free. Take off <b>all</b> your armour and equipment first (it asks you to), then pick your gender, outfit, hair, top, legs, boots, beard and colours, and press <b>Confirm</b>. Changed your mind? Press <kbd>Esc</kbd> (or <b>Back</b> on the second page) and nothing changes. New accounts use the same editor right after picking a game mode.</p></div>
    <div class="card"><h3><span class="btn-ico">&#127876;</span> Christmas event</h3><p>While the Christmas event is on, the Event Garden is decorated, snow falls over Home and the Death Zone, and <b>Santa</b> stands on both plazas. The home <b>Christmas AFK tree</b> (a big decorated tree) gives <b>candy canes</b> every chop, plus the same rare drops as the other AFK trees. Spend candy canes in <b>Santa's Workshop</b> (Santa hats, reindeer hats, snowballs, snowman toppings, crackers, a Mystery box). Santa also asks you to catch his <b>10 snow imps</b> hidden around the home island. Talk to each one once, watch the little counter at the top of the screen, and bring Santa all 10 for the <b>Santa outfit</b>. An imp you have caught disappears for you. Stuck? Santa gives a hint about one imp every 12 hours.</p></div>
    <div class="card"><h3><span class="btn-ico">&#9876;</span> Hotbars and Fight Mode</h3><p>Two optional on-screen bars (turn them on in Menu Hub &rsaquo; Settings &rsaquo; <b>Widgets</b>). The <b>Combat Hotbar</b> holds food, potions and weapons: hold <kbd>Alt</kbd> and click an item in your inventory to put it on the bar, then press <kbd>Alt</kbd>+<kbd>1</kbd>-<kbd>9</kbd> or click the slot to eat, drink or wield it. It shows how many you have left. The <b>Prayer and Spell Hotbar</b> holds prayers, curses and spells of every book: <kbd>Alt</kbd>+click one in its tab to add it, <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>1</kbd>-<kbd>9</kbd> uses it, and a prayer lights up while it is on. Drag a slot onto another to swap, <kbd>Ctrl</kbd>+click to empty one, <kbd>Shift</kbd>+drag to move a bar and the mouse wheel to resize it. For fast fights press the <b>Fight</b> button above the bar (or <kbd>Alt</kbd>+<kbd>F</kbd>): then <kbd>1</kbd>-<kbd>9</kbd> use prayers and spells and <kbd>Shift</kbd>+<kbd>1</kbd>-<kbd>9</kbd> use items. Press Enter to chat and it pauses until you send. Prefer plain <kbd>1</kbd>-<kbd>9</kbd> without Fight Mode? Tick the option on the Keybinds page to make them use the prayer and spell bar while the prayer tab or a spellbook is open.</p></div>
    <div class="card"><h3><span class="btn-ico">&#9000;</span> Keybinds</h3><p>Menu Hub &rsaquo; Settings &rsaquo; <b>Keybinds</b> lets you change every hotbar key to any key, key combination or mouse button (middle, back or forward). <b>Change</b> picks a new one, <b>Reset</b> puts one back, and <b>Reset this preset to factory</b> puts them all back. There are three presets (a preset is a full set of keys), saved on your account so they follow you to any computer. Each computer remembers which preset it uses, so put your Mac on one and your Windows PC on another. Click <b>Rename</b> to call a preset anything you like, such as Mac, Windows or Bob&rsquo;s PC (a name is remembered on the computer you renamed it on). If a key is already used by something else it is refused and tells you what uses it, so nothing gets bound twice.</p></div>
    <div class="card"><h3><span class="btn-ico">&#9993;</span> Inbox</h3><p>The <b>envelope</b> on the Menu Hub, with a red number when you have unread notes. It keeps the last 60 things you missed: Trading Post sales, bug reports that were fixed, rare drops, Death's Contracts finished, events starting (double XP, double drops, world boss) and messages from staff. Each message is a card with a picture. A gold arrow means you can click it, for example to go to a world boss, and <b>Reply</b> means you can type an answer back. The buttons on the left sort them; <b>Clear all</b> empties it, after asking you first.</p></div>
    <div class="card"><h3><span class="btn-ico">&#11088;</span> What's New</h3><p>Menu Hub &gt; Help &gt; <b>What's New</b> (or <code>::whatsnew</code>) shows the latest update notes. The tabs on the left have short names; the full title is at the top of the page. The tile has a gold dot until you've read the newest one.</p></div>
    <div class="card"><h3><span class="btn-ico">&#128197;</span> Login Streak</h3><p>It shows as a 30-day calendar: click today or the big button to claim. Menu Hub &gt; Tasks &gt; <b>Login Streak</b> (or <code>::streak</code>): claim a reward every day you log in. Day 1 is <b>10M coins</b>, then <b>+2M a day</b> up to <b>60M</b> a day from day 26. Bonus boxes: <b>Elite box</b> on days 7 and 14, <b>2 Elite boxes</b> on day 21, and a <b>Legendary chest + 100M cash ticket</b> on day 30. After day 30 it starts again. You can miss <b>one day a week</b> for free; miss more and it goes back to day 1.</p></div>
    <div class="card"><h3><span class="btn-ico">&#9889;</span> Handy extras</h3><p><b>Last Teleport</b> (Menu Hub &gt; Teleports): takes you back to where you last teleported with the Teleport Manager. <b>Hide everything</b> (Menu Hub &gt; Settings &gt; Display): a clean screen, with a <b>Show</b> button by the minimap to bring it all back.</p></div>
    <div class="card"><h3><span class="btn-ico">&#128100;</span> Profile card</h3><p>Menu Hub &gt; My Account &gt; <b>Profile</b>, <code>::profile name</code>, or right-click a player &gt; <b>View Profile</b>: rank, game mode, levels, play time, when they joined, login streak, top boss kills, collection log %, Slayer tasks, raids, Reaper tasks, Death Zone prestige and their best rare drop. On your own profile, <b>Customize</b> picks the portrait and background that others see.</p></div>
    <div class="card"><h3><span class="btn-ico">&#127942;</span> Achievements</h3><p>Menu Hub &gt; My Account &gt; <b>Achievements</b> (or <code>::milestones</code>): goals for total level, 99s, boss kills, Slayer, raids, Reaper tasks, play time and login streak, each with a progress bar. Click a finished one to claim <b>500k to 5M coins</b>, once each. The hardest goal in each list pays an <b>Elite mystery box</b> instead.</p></div>
    <div class="card"><h3><span class="btn-ico">&#127912;</span> Hub colour</h3><p>Settings &gt; Hub &gt; <b>Hub colour</b> (or <code>::hubcolour</code>) changes the hub's glow. Free: Green, Red, Purple, Ice. Donators also get Gold, Blue, Rose, Inferno and Silver. <b>Back to default</b> puts it back to green. Donator colours glow with moving bands and rising sparks, and donators can tick <b>Sparkle</b> to get that on any colour, even green. Don't like the effects? Turn off Settings &gt; Hub &gt; <b>Colour effects</b> and keep the plain colour. Your <b>bank</b> uses the same colour.</p></div>
    <div class="card"><h3><span class="btn-ico">&#9888;</span> Report a player</h3><p>Someone breaking the rules? Use <b>Help &gt; Report a Player</b> in the Menu Hub or type <code>::report name</code>. Pick the rule they broke, say what happened and add a <b>proof link</b> (a screenshot or video). Staff see it straight away and you get an Inbox note when it's handled. One report a minute.</p></div>
    <div class="card"><h3><span class="btn-ico">&#9881;</span> Settings &rsaquo; Widgets</h3><p>Only the hub button is on at first. In <b>Menu Hub &rsaquo; Settings &rsaquo; Widgets</b> click a square to turn on the T / D / M / ! buttons, the event countdown, slayer counter, pinned task, Death's Contract box, potion timers or boss health bar. Your choices are saved on your account. <b>Reset</b> puts a moved one back.</p></div>
    <div class="card"><h3><span class="btn-ico">T</span> Teleport Manager</h3><p>Teleports to bosses, monsters, dragons, slayer dungeons, skilling spots, minigames, raids and the world event boss. The <b>Cities</b> tab has Home and the Old Home (the old spawn island, open to everyone). Pick a tab on the left and click a place (raids are under Bosses, dragons under Monsters). You can keep up to 60 favourites. Also <code>::tpmanager</code>. Type in the <b>search box</b> to find any place. Click a place's <b>star</b> (<b>Fav</b> in the Classic look) to keep a place in the top row (<b>See all</b> shows every favourite); your last 5 places are under <b>Recent</b>. The <b>Pets</b> tab lists each boss pet, its drop chance and takes you to the boss. On the <b>Favourites</b> tab, <b>Change order</b> lets you click places in the order you want; the first ones show at the top.</p></div>
    <div class="card"><h3><span class="btn-ico">D</span> Daily Tasks</h3><p>Your three tasks for today, with progress bars and rewards. Shortcut buttons go to Slayer, Reaper task, Contracts and the Money guide.</p></div>
    <div class="card"><h3><span class="btn-ico">M</span> New Player Guide</h3><p>Five steps down the left; click a box on the right to go there. Reopens the Welcome window with everything going on right now (also Help &gt; New Player Guide in the Menu Hub).</p></div>
    <div class="card"><h3><span class="btn-ico">!</span> Report a bug</h3><p>Opens the bug report form: pick what kind of bug, say what happened and where (<b>Right here</b> or a place / coordinates), and which item, monster or NPC. Your spot, gear and recent clicks are added for you. <b>My reports</b> shows every report you sent and its status. When a bug you reported is <b>Fixed</b> you get <b>1M coins</b> in your bank.</p></div>
  </div>
  <div class="tip"><b>Move things around:</b> hold <kbd>Shift</kbd> and drag the hub and T / D / M / ! buttons, the event countdown, the saved account cards, the Blackjack table and most Shadow of Death windows. They remember where you put them.</div>
  <div class="card">
    <h3>Side tabs</h3>
    <ul>
      <li><b>Player Info</b> (replaces the old Task tab): framed boxes for combat level, total level, total XP, daily tasks, achievements, slayer task and streak, boss kills, money pouch, time played and quests, plus an <b>Item lookup</b> box. <b>Click a box</b> to open its window.</li>
      <li><b>Information</b> (blue "i" tab, where Notes used to be): all your stats in one list, including Reaper task, drop rate boost and more.</li>
      <li><b>Quests</b> (blue icon): opens the Quests panel.</li>
      <li><b>Equipment</b>: the <b>tool belt</b> button opens your Tool Belt (see <a href="#panels">panels</a>).</li>
      <li><b>Options</b> (spanner): <b>Stretched mode</b> ON/OFF makes the whole interface about 1.5x bigger in a large window.</li>
      <li><b>Money pouch</b>: right-click for <b>Buy 100m ticket / Buy 1b ticket</b>, which turn coins into a tradeable ticket. Amounts over 1B show to one decimal, e.g. <b>1.5B</b>.</li>
    </ul>
    <p><b>Zoom:</b> scroll the mouse wheel over the game. No Alt needed.</p>
  </div>
</section>

<!-- 5 -->
<section class="ch" id="panels">
  <h2><span class="num">5</span>Every panel, explained</h2>
  <div class="grid">
    <div class="card"><h3>Money Making Guide <span class="how">::guide</span></h3>
      <p>Tabs: <b>Bossing, Raids, Slayer, Skilling, Daily &amp; Events</b>. Each line shows what it pays, a short how-to and the best drops (hover a drop to see what it's worth). Click a line to <b>teleport there</b> or <b>see its drop table</b>.</p></div>
    <div class="card"><h3>Daily Tasks <span class="how">D button / ::daily</span></h3>
      <p>Three random tasks every day: kill bosses, a certain boss, monsters, slayer kills, slayer tasks or raids. Resets at midnight. See <a href="#daily">Daily tasks</a>.</p></div>
    <div class="card"><h3>Slayer Task <span class="how">::slayertask</span></h3>
      <p>Your task, who gave it, kills left and a progress bar. Shows the exact coins and points it will pay, plus box chances. <b>Teleport to task</b> button, and your streak and points at the bottom.</p></div>
    <div class="card"><h3>Pens area <span class="how">::pensarea / Hub, Teleports</span></h3>
      <p>Open to everyone. Same five monster pens as the Death Zone, a Death's Contracts board and the <b>Elite Slayer Master</b> (99 Slayer). Take a contract or Elite task, then fill a pen: only you can fight those monsters for 30 minutes. Rewards here are about half of the Death Zone's. <b>Elite Slayer</b> (<code>::eliteslayer</code>) is also a button in the Menu Hub next to Slayer Task.</p></div>
    <div class="card"><h3>Reaper Task <span class="how">::reapertask</span></h3>
      <p>Your boss task from Death: progress, kills left, the Reaper points it pays, a <b>Teleport to task</b> button, your Reaper keys, chests opened and everything the Reaper chest has given you.</p></div>
    <div class="card"><h3>Skilling Contracts <span class="how">::contracts</span></h3>
      <p>Pick one of three delivery jobs ("Deliver 150 Magic logs"). You get paid per item as you hand them in, plus a bonus at the end. See <a href="#contracts">Contracts</a>.</p></div>
    <div class="card"><h3>Shops panel <span class="how">::shops / Shop Board</span></h3>
      <p>Every home shop in one window, in five tabs: <b>Combat, Supplies, Skilling, Points, Donator/Special</b>. Every shop has its own painted card, and a <b>Shops</b> button inside a shop takes you back to them. Click a shop to open it: shops open in the same glowing window as the hub, with each item's picture, name and price. Click an item to buy one, or use <b>Buy X</b>; general stores have a <b>Sell</b> tab. New shops can appear in these tabs over time, and prices can change, so check the price in the shop window before you buy.</p></div>
    <div class="card"><h3>Raid Board <span class="how">board at home</span></h3>
      <p>Make or join a raid party (up to 5), pick Theatre of Blood or Chambers of Xeric, ready up and go in together. It also shows kill-time <b>Records</b>. See <a href="#raids">Raids</a>.</p></div>
    <div class="card"><h3>Trading Post <span class="how">booth at home</span></h3>
      <p>Player-owned shops: browse everyone's shops, search by item or player, run your own shop, see market history, and <b>Quick Sell</b> anything instantly.</p></div>
    <div class="card"><h3>Quests <span class="how">::quests / Quests tab</span></h3>
      <p>Quests are listed down the left: ones you are doing first, finished ones last. Click one to see <b>your next step</b>, the items you still need, and the reward, then press <b>Teleport to next step</b>. <b>Track this quest</b> keeps that step in a box on your screen. Each quest shows which step you are on. Finishing Threat of Kharzard (80 Thieving, 60 Cooking) adds 100,000 coins to every Crystal Chest. Gertrude's Cat gives a kitten; a grown cat that catches 10 hell-rats beside Gertrude's house turns into a hell cat. The box on screen shows how grown your cat is and the minutes left; a hungry cat will not run away.</p></div>
    <div class="card"><h3>Drop tables <span class="how">::drops name</span></h3>
      <p>E.g. <code>::drops general graardor</code>, <code>::drops tob</code>, <code>::drops cox</code>. Shows every drop with its chance ("1/300"), sorted Common to Super Rare. Hover for the exact %. Drops can change over time, and this window always shows the current ones.</p></div>
    <div class="card"><h3>Hover for details</h3><p>Rest the mouse on food or a potion in your bag to see how much it heals and what it raises for you. Rest it on an item in a shop, drop table or other window to see its name. On a phone, hold your finger on it.</p></div>
    <div class="card"><h3>Tool Belt <span class="how">::toolbelt</span></h3>
      <p>Right-click any hatchet or pickaxe and choose <b>Add to tool belt</b>. Woodcutting and Mining then use it automatically, with no inventory slot needed. Adding a better one gives the old one back, and it warns you first if the new one needs a higher level than you have. Every belt tool works like one in your bag: right-click logs for <b>Craft</b> (fletch with the belt knife) or <b>Light</b> (belt tinderbox), uncut gems for <b>Craft</b> (belt chisel), and leather or tanned dragonhide for <b>Craft</b> (belt needle).</p></div>
    <div class="card"><h3>Item lookup <span class="how">Player Info tab / ::whereget name</span></h3>
      <p>Click <b>Item lookup</b> on the Player Info tab (or type <code>::whereget</code>) and type in its <b>search box</b>: matching items show with their pictures as you type. Click one (or press Enter for the first) to see <b>where to get it</b>: every monster that drops it (chance per kill and level), every mystery box and key chest that can give it (chance per open), and every shop that sells it (price, and where it is in <code>::shops</code>). Click a box or chest to see where to get the box or its key. Click a monster for its drop table or a home shop to open it. If nothing in the game gives it, it says <b>Not obtainable right now</b>.</p></div>
    <div class="card"><h3>Upgrade workbench <span class="how">at home / ::upgrades</span></h3>
      <p>Click the <b>Upgrade workbench</b> at home to turn strong items into stronger ones. Every upgrade needs <b>slime</b> and a few other things, and most have a <b>chance to fail, which uses up the items</b>. Not sure how to get something? Pick an upgrade and click <b>Where to get</b>, or type <code>::upgrades</code>: it shows each thing you need, how many you have (bag and bank), and where it comes from. Click one for all its monsters, boxes and shops.</p>
      <p><b>Slime:</b> use a spare rare item on the workbench and it turns into slime (the item is gone for good). A dragon full helm gives 75, an Abyssal whip 150, a Bandos chestplate 300, a Torva piece 1,600. The guide lists them all.</p></div>
    <div class="card"><h3>WASD walk (beta) <span class="how">Player Info tab</span></h3>
      <p>Switch it on at the bottom of the <b>Player Info</b> tab. W, A, S, D then walk you around relative to the camera, and holding the <b>middle mouse button</b> while moving the mouse turns the camera. Press <b>End</b> to type in chat. Off by default; clicking to walk always still works.</p></div>
    <div class="card"><h3>Pin a task <span class="how">Pin task button</span></h3>
      <p>The Reaper Task, Contracts, Fishing Contracts and Daily Tasks windows have a <b>Pin task</b> button. The task then shows in the top-left of your screen with its progress (under the slayer counter) and updates as you go. One at a time; <b>Unpin</b> hides it.</p></div>
    <div class="card"><h3>Collection log <span class="how">::collections</span></h3>
      <p>Tracks the boss items you've collected.</p></div>
    <div class="card"><h3>Donator Panel <span class="how">::donator</span></h3>
      <p>Your rank, progress to the next one, every rank's boosts and perks, Donator Zone and slayer task teleports, the daily Elite box (Death rank) and Death Recap.</p></div>
    <div class="card"><h3>Event countdown <span class="how">top of screen</span></h3>
      <p>A small box shows "DOUBLE XP 1h 23m", "WEEKEND 2x XP" or "DOUBLE DROPS" while those are on. You also get a message about them at login.</p></div>
    <div class="card"><h3>Bigger bank <span class="how">bank</span></h3>
      <p>On a big game window the bank gets wider and shows up to <b>16 items per row</b> (10 on the small fixed-size screen). Its frame and buttons use your <b>hub colour</b> (Settings &gt; Hub &gt; Hub colour).</p></div>
    <div class="card"><h3>Bank value <span class="how">bank title</span></h3>
      <p>The bank title shows your <b>bank value</b> and <b>total wealth</b> (bank, inventory, gear and pouch), priced at Trading Post fair prices.</p></div>
<div class="card"><h3>Examine shows the price <span class="how">Examine an item</span></h3>
      <p>Examine any item in your inventory, bank, worn gear or a trade and you also see what it's worth, e.g. "Price: 15,000,000 coins". For a stack you see the price of one and the total. It's the same price the Grand Exchange and Trading Post use.</p></div>
    <div class="card"><h3>Sort your bank <span class="how">bank ? button</span></h3>
      <p>Click the <b>?</b> button in your bank. After a warning, it puts every item into tabs by type: Weapons, Armour, Runes &amp; ammo, Food &amp; potions, Skilling, Boxes &amp; tickets and Pets, most valuable first. Everything else goes in the main tab. It replaces your current tabs, but nothing is lost.</p></div>
    <div class="card"><h3>High Scores <span class="how">::highscores / Menu Hub &gt; My Account</span></h3>
      <p>A tab for every game mode: <b>Overall</b> or any skill, the top 50 and your own rank. <b>Click a name</b> to see all of that player's skills (level and rank in each). Updates every minute. Also on the website: <a href="https://playshadowofdeath.github.io/#/highscores">High Scores</a>, with a player look-up box. Owner accounts aren't ranked.</p></div>
    <div class="card"><h3>Website <span class="how">::website / Menu Hub &gt; Help</span></h3>
      <p>Opens <a href="https://playshadowofdeath.github.io">playshadowofdeath.github.io</a> in your browser: guide, updates, forums and High Scores.</p></div>
    <div class="card"><h3>Forums link <span class="how">::forums</span></h3>
      <p>Gives a 6-letter code to link your game account on the website, <a href="https://playshadowofdeath.github.io">playshadowofdeath.github.io</a>. Your profile then shows your levels, rank and "In game now".</p></div>
  </div>
</section>

<!-- 6 -->
<section class="ch" id="home">
  <h2><span class="num">6</span>Around home</h2>
  <div class="card">
    <p>Home is the <b>Shadow Home island</b>. Everyone spawns and respawns in the <b>Shadow plaza</b> in the middle. <code>::home</code> takes you back from anywhere (normal teleport rules apply, so not in deep Wilderness or in combat). Text at the top of the screen tells you which wing you're in, and pressing the <b>world map</b> at home opens a <b>Home map</b>, a top-down picture of the real ground (floors, walls, doors, trees, stalls and portals where they really stand) with every wing named, you (flashing dot) and other players (yellow dots). Click anywhere on it to walk there, like the minimap. Drag its title to move it and its bottom-right corner to resize it. The minimap shows the wing names too.</p>
    <div class="tbl"><table>
      <tr><th>Where</th><th>What's there</th></tr>
      <tr><td><b>Shadow plaza</b> (middle, spawn)</td><td>The <b>Well of Shadows</b> (global boosts: xp <b>250M</b>, drops <b>500M</b>), the <b>Shop Board</b> (opens the Shops panel), the <b>Raid Board</b> (make or join raid parties), <b>Death</b> (Reaper boss tasks), a <b>prayer altar</b> (refill prayer; switch between Normal Prayers and <b>Ancient Curses</b>) and, beside it, the <b>Ornate pool of Rejuvenation</b> (drink to refill health, prayer, run energy and special attack and cure poison) and the <b>Altar of the Occult</b> (switch spellbook).</td></tr>
      <tr><td><b>Bank</b> (north)</td><td>Bank booths, deposit boxes, Grand Exchange clerks and the <b>Trading Post booth</b> (player shops and Quick Sell), just inside the entrance. Wraith donators and up can use <code>::bank</code> anywhere.</td></tr>
      <tr><td><b>Shops hall</b> (west)</td><td>The shopkeepers, <b>Smiddi</b> (legendary gear <i>and</i> Dragon &amp; Barrows shops).</td></tr>
      <tr><td><b>Slayer hall</b> (east)</td><td>All the slayer masters, Mandrith (Blood Money Exchange) and Max.</td></tr>
      <tr><td><b>Portal hall</b> (south)</td><td>The <b>Shadow Portal</b> (home teleporter), the money-making portal, and the house portal with the <b>estate agent</b> beside it.</td></tr>
      <tr><td><b>Services hall</b> (north-west, through the bank)</td><td>Make-over mage, Xuan and the pet shop.</td></tr>
      <tr><td><b>Reward chests hall</b> (north-east, through the bank)</td><td>Reaper, Toxic, Crystal and Brimstone chests. Right-click <b>Loot table</b> to see what each one gives.</td></tr>
      <tr><td><b>Event garden</b> (south-west, through the portal hall)</td><td>The <b>AFK Tree</b> (Halloween or Thanksgiving look, depending on the season): chop forever for candy and rare boxes. See <a href="#money">Making money</a>.</td></tr>
      <tr><td><b>Skilling hall</b> (south-east, through the portal hall)</td><td>Rocks from tin to runite, the <a href="#smithing">smithing corner</a> (furnace, anvils, <b>Metal Bank</b>), a range, workbenches, the Collector, thieving stalls, the tool leprechaun, the sawmill and net fishing spots.</td></tr>
    </table></div>
  </div>

  <div class="card" id="smithing">
    <h3>Smithing corner: furnace, anvil &amp; Metal Bank</h3>
    <p><b>Where it is:</b> in the <b>skilling hall</b> at home (south-east). From spawn, walk south into the portal hall and through the doorway in its east wall. The <b>furnace</b>, 2 <b>anvils</b> and a steel chest called the <b>Metal Bank</b> stand together near the rocks.</p>
    <h3>The Metal Bank</h3>
    <p>A second bank just for <b>ores and bars</b> (not Dungeoneering ones). It holds up to <b>30 different kinds</b>, as many of each as you like, and it's yours alone: other players see their own Metal Bank.</p>
    <ol class="steps">
      <li><b>Open it:</b> left-click the chest. Your ores and bars are on the left, your bag on the right.</li>
      <li><b>Put things in:</b> right-click an item in your bag and pick <b>Deposit-1</b>, <b>-10</b>, <b>-All</b> or <b>-X</b> (type an amount). Noted ores and bars go in too.</li>
      <li><b>Quick deposit:</b> right-click the chest and pick <b>Deposit-all</b>. Every ore and bar in your bag goes in, and so does everything in your <b>Ore box</b>, without opening the chest.</li>
      <li><b>Take things out:</b> right-click an item in the chest and pick <b>Withdraw-1</b>, <b>-10</b>, <b>-All</b>, <b>-X</b> or <b>Withdraw-All-noted</b> (noted saves bag space when you want to sell). The button at the bottom takes everything out.</li>
      <li><b>Using an ore, bar or your Ore box on the chest</b> does the same as Deposit-all.</li>
    </ol>
    <h3>Smelting &amp; smithing straight from the Metal Bank</h3>
    <p>The <b>home furnace and anvil read the Metal Bank for you</b>, so you don't have to withdraw anything first.</p>
    <ul>
      <li><b>Furnace:</b> click it and pick a bar as normal. It uses ore from your bag first, then from the Metal Bank. Bars made from Metal Bank ore go <b>back into the Metal Bank</b> (or your bag if it's full). Pick <b>28</b> (the most) to smelt <b>all</b> of that ore.</li>
      <li><b>Anvil:</b> you only need a <b>hammer</b> in your bag (or tool belt). Click the anvil and the smithing screen counts bars in your bag <i>and</i> your Metal Bank. What you make goes into your bag, so keep a free slot. With more than one kind of bar it asks <b>which metal</b> you want, and <b>Make All</b> keeps going until you run out of bars or your bag is full.</li>
      <li>This only works at the home furnace and anvil. Anywhere else, the bars and ore need to be in your bag.</li>
    </ul>
    <div class="tip"><b>Fast smithing loop:</b> mine with an Ore box, teleport home, right-click the Metal Bank &gt; <b>Deposit-all</b>, then smelt and smith without ever opening your bank.</div>
  </div>

  <div class="card" id="oreboxes">
    <h3>Ore box &amp; Wood box</h3>
    <p>Carry up to <b>200</b> extra ore or logs in one bag slot.</p>
    <div class="tbl"><table>
      <tr><th>Box</th><th>Holds</th><th>Where to buy</th><th>Price</th></tr>
      <tr><td><b>Ore box</b> (grey)</td><td>Any ore, coal or clay (not Dungeoneering ores)</td><td>Home <b>Mining</b> shop</td><td class="v">1M</td></tr>
      <tr><td><b>Wood box</b> (brown)</td><td>Any logs</td><td>Home <b>Woodcutting</b> shop</td><td class="v">1M</td></tr>
    </table></div>
    <p>Right-click the box in your bag:</p>
    <ul>
      <li><b>Fill</b> moves the matching ore or logs from your bag into the box. A box holds <b>one kind at a time</b>, so empty it before switching from, say, coal to iron.</li>
      <li><b>Inspect</b> tells you what's inside and how many.</li>
      <li><b>Empty</b> takes the contents out into your bag (as many as you have free slots for).</li>
      <li><b>Into your bank:</b> with your bank open, deposit the box as normal. It empties into your bank and the box stays in your bag.</li>
      <li><b>Into the Metal Bank</b> (Ore box only): use <b>Deposit-all</b> on the chest, or deposit the box from the Metal Bank screen.</li>
      <li><b>Destroy</b> asks first. Anything inside is sent to your bank, so nothing is lost.</li>
    </ul>
    <div class="warn"><b>Rules:</b> one of each box per person. You can't trade or drop them, and you keep them when you die (even in the Wilderness). Empty a box before banking it.</div>
  </div>
</section>

<!-- 7 -->
<section class="ch" id="skills">
  <h2><span class="num">7</span>Levelling skills</h2>
  <div class="card">
    <h3>How XP works here</h3>
    <ul>
      <li>Your <b>game mode</b> multiplies your XP (see <a href="#modes">modes</a>).</li>
      <li><b>Double XP</b> events stack on top, up to 2x total. <b>Weekends are double XP</b> automatically.</li>
      <li>Donator ranks add an extra XP boost.</li>
    </ul>
    <div class="tip"><b>Fastest teleports:</b> <code>::skilling</code> opens a menu of skilling spots (Fishing, Mining, Agility, Woodcutting, Runecrafting, Summoning, Hunter, Puro-Puro, Falconry, Gemstone rocks, Dungeoneering). <code>::train</code> opens combat training spots. The Teleport Manager's <b>Skilling</b> tab also has Ardougne thieving, Seers woodcutting, the gnome and barbarian agility courses and Dungeoneering.</div>
  </div>

  <div class="card">
    <h3>Combat (Attack, Strength, Defence, Ranged, Magic, Constitution)</h3>
    <ol>
      <li><b>Low levels:</b> Rock crabs, Sand crabs, Cows, Yaks or Experiments (Teleport Manager &gt; Monsters, or <code>::train</code>).</li>
      <li><b>Mid levels:</b> Chaos druids and desert bandits, then <b>Slayer tasks</b>, which give combat XP <i>and</i> Slayer XP <i>and</i> money.</li>
      <li><b>High levels:</b> Dragons (frost, adamant, rune) and bosses. Bossing is also where the real money is.</li>
    </ol>
    <p><b>Prayer:</b> bury bones, or use bones on the altar in the Donator Zone for <b>double Prayer XP</b>. Dragon and frost dragon bones are best.</p>
    <p><b>Food:</b> Saradomin brews are strong here. They heal <b>175</b> (super brews 210).</p>
  </div>

  <div class="tbl card">
    <h3>Skill-by-skill</h3>
    <table>
      <tr><th>Skill</th><th>How to train it</th><th>Money angle</th></tr>
      <tr><td><b>Woodcutting</b></td><td>Seers' Village (yews, magics) via <code>::skilling</code>. Or the <b>Halloween AFK tree</b> at home, which never falls down. A <a href="#oreboxes">Wood box</a> carries 200 extra logs.</td><td>Magic logs 60K, yews 15K each (Quick Sell)</td></tr>
      <tr><td><b>Mining</b></td><td>Dwarf mine, coal, LRC, Lava flow and Gemstone rocks via <code>::skilling</code>. Pickaxes up to rune are in the Mining shop. Rocks never run out. Mithril, adamant and rune are quick here (at 99 about 1,100 / 560 / 260 ore an hour). An <a href="#oreboxes">Ore box</a> carries 200 extra ore.</td><td>Runite ore 150K</td></tr>
      <tr><td><b>Smithing</b></td><td>Smelt and smith the bars you mined. The <a href="#smithing">smithing corner</a> at home uses ore and bars straight from your Metal Bank. Every ore and bar is sold in the Smithing shop (::shops, Skilling).</td><td>Rune bar 350K</td></tr>
      <tr><td><b>Fishing</b></td><td>Barbarian, Draynor or <b>Catherby</b> (best) via <code>::skilling</code>. Tools and bait are in the Fishing Shop (::shops, Skilling).</td><td>Rocktails 50K raw / 70K cooked, mantas 35K / 50K</td></tr>
      <tr><td><b>Cooking</b></td><td>Cook your catch on a range. The Cooking Store (::shops, Skilling) sells raw fish and meat.</td><td>Cooked fish sell for more than raw</td></tr>
      <tr><td><b>Herblore</b></td><td>Clean herbs and make potions. Sanfew serum takes three steps: unicorn horn dust on a super restore (Mixture - step 1), then snake weed (step 2), then nail beast nails. Unfinished potions need the herb's level: guam 3, marrentill 5, tarromin 12, harralander 22, ranarr 30, toadflax 34, spirit weed 40, wergali 41, irit 45, avantoe 50, kwuarm 55, snapdragon 63, cadantine 66, lantadyme 69, dwarf weed 72, torstol 78, fellstalk 94. Use a potion on an empty potion flask to pour it in (flasks hold 6 doses). 15 swamp tar and one herb make 15 tars. Every herb and ingredient is sold in the Herb Shop and Herblore Shop (::shops, Skilling).</td><td>Torstol 120K, snapdragon 70K, ranarr 50K (clean)</td></tr>
      <tr><td><b>Crafting</b></td><td>Cut gems and make jewellery and armour. Jewellery needs the right mould. The Crafting Shop (::shops, Skilling) sells every supply except dragonhides and the top gems.</td><td>Cut dragonstone 120K</td></tr>
      <tr><td><b>Fletching</b></td><td>Cut logs into bows, arrows, crossbow stocks and bolts. The Fletching Shop (::shops, Skilling) sells logs, strings, tips, limbs and unfinished bolts.</td><td>Contracts pay for fletched items</td></tr>
      <tr><td><b>Thieving</b></td><td>The stalls at home (skilling hall) or Ardougne market (Teleport Manager &gt; Skilling).</td><td>Stolen goods from the home stalls: sell them to the <b>Fence</b> beside them, 5K (level 1) up to 60K (level 80) each</td></tr>
      <tr><td><b>Agility</b></td><td>Gnome course, then Barbarian Outpost, then the Agility Pyramid.</td><td>&mdash;</td></tr>
      <tr><td><b>Runecrafting</b></td><td>Altars for Air through Astral via <code>::skilling</code>. The Runecrafting Store sells the six talismans you need to enter the basic altars.</td><td>Runes for your Magic</td></tr>
      <tr><td><b>Hunter</b></td><td>Hunter areas, Puro-Puro (impling jars) and Falconry. The Hunting Shop (Emir, home Shops hall) sells traps and the noose wand.</td><td>Contracts include Hunter</td></tr>
      <tr><td><b>Summoning</b></td><td>The Summoning area via <code>::skilling</code>. Make pouches. Charms, spirit shards and pouches are sold by the Summoning shop (it also sells the special charms and hard-to-find secondaries)keeper in the home Skilling hall.</td><td>Familiars help with bossing</td></tr>
      <tr><td><b>Farming</b></td><td>Plant in patches; your rake, dibber and spade work straight from the tool belt. Rest the mouse on a patch to see the time left, or that it is ready, diseased or dead. Every herb, bush, cactus and tree seed is sold at the Farming shop. Each growth stage takes about 5 minutes (herbs are ready in about 20), 8 for bushes and 10 for trees. Clear dead plants with a spade. Tool leprechauns by the patches sell tools and seeds (Exchange) and teleport you to other patches (Teleport). <code>::farmingstatus</code> shows your patches.</td><td>Herbs to sell</td></tr>
      <tr><td><b>Firemaking</b></td><td>Burn the logs you cut.</td><td>&mdash;</td></tr>
      <tr><td><b>Construction</b></td><td>Build in your house.</td><td>&mdash;</td></tr>
      <tr><td><b>Slayer</b></td><td>Tasks from the slayer masters. See <a href="#slayer">Slayer</a>.</td><td>Coins per kill and per task</td></tr>
      <tr><td><b>Dungeoneering</b></td><td>Teleport Manager &gt; Skilling &gt; Dungeoneering (or <code>::skilling</code>). Bank <b>everything</b>, worn items too, then click the <b>dungeon entrance</b>: it makes your party and gives you a Ring of kinship if you need one (the tutor by the entrance gives one too). Invite friends from the ring's party tab first if you want a group.</td><td>&mdash;</td></tr>
      <tr><td><b>Divination</b></td><td>Wisps.</td><td>&mdash;</td></tr>
    </table>
    <div class="tip"><b>Skilling points:</b> skilling earns points you can spend in the <b>Skilling points</b> shop (Shops panel &gt; Points). Skillcapes, hoods and master capes are in the Skilling tab.</div>
  </div>
</section>

<!-- 8 -->
<section class="ch" id="slayer">
  <h2><span class="num">8</span>Slayer</h2>
  <div class="card">
    <h3>How it works</h3>
    <ol class="steps">
      <li>Talk to a <b>slayer master</b> at home and get a task ("Kill 120 Abyssal demons"). Higher masters need higher combat but pay more.</li>
      <li>Open the <b>Slayer Task</b> window (<code>::slayertask</code>, or click Slayer task on the Player Info tab) and press <b>Teleport to task</b>. <code>::tasktp</code> does the same.</li>
      <li>Kill your monsters. The <b>slayer counter</b> in the top left shows how many are left.</li>
      <li>Finish the task to get paid, then get a new one. Tasks done in a row build a <b>streak</b>.</li>
    </ol>
    <div class="tbl"><table>
      <tr><th>Master</th><th>Coins per kill on task</th></tr>
      <tr><td>Turael / Spria</td><td class="v">10K</td></tr>
      <tr><td>Mazchna / Achtryn</td><td class="v">20K</td></tr>
      <tr><td>Vannaka</td><td class="v">30K</td></tr>
      <tr><td>Chaeldar</td><td class="v">60K</td></tr>
      <tr><td>Sumona</td><td class="v">70K</td></tr>
      <tr><td>Duradel / Lapalok</td><td class="v">85K</td></tr>
      <tr><td>Kuradal</td><td class="v">100K</td></tr>
      <tr><td>Krystillia (Wilderness tasks)</td><td class="v">135K</td></tr>
    </table></div>
    <ul>
      <li><b>Finished task:</b> 500K&ndash;12M coins depending on the master and task size, plus <b>slayer points</b>.</li>
      <li><b>Box chances</b> per finished task: Elite box 1 in 20, Legendary chest 1 in 150.</li>
      <li>Spend slayer points in the <b>Slayer points</b> and <b>Boss slayer</b> shops (Shops panel &gt; Points).</li>
      <li>Don't like your task? <code>::resettask</code> resets it.</li>
    </ul>
    <div class="tip"><b>Slayer dungeons</b> (Teleport Manager &gt; Slayer): Kuradal's Dungeon, Fremennik Dungeon, Slayer Tower, Catacombs of Kourend, Edgeville dungeon, Glacor Cave and Jadinko Lair. A few tasks have no teleport yet. The window tells you when that happens.</div>
  </div>
  <div class="card">
    <h3>Slayer duo (do Slayer with a friend)</h3>
    <ol class="steps">
      <li><b>Right-click your friend</b> and pick <b>Slayer duo</b>. They get a Yes/No popup (or right-click you back and pick Slayer duo).</li>
      <li><b>Your tasks never change.</b> Each of you keeps your own task. A kill counts for whoever's task it is, so helping a friend on their task makes it go about twice as fast. Same task? It counts for both of you.</li>
      <li>The one whose task it isn't still gets <b>Slayer XP</b> for their damage. When a task is finished, the helper gets <b>half the slayer points</b>.</li>
      <li>If you both have no task, the first one to get a task gives the other the <b>same task</b>.</li>
      <li>Stay within <b>16 squares</b> of each other for kills to count. Right-click your partner again to see both tasks, <b>teleport to their task</b> or <b>leave</b>. No task of your own? <b>Teleport to task</b> takes you to your partner's task. Logging out ends the duo; your tasks stay the same.</li>
    </ol>
  </div>
</section>

<!-- 9 -->
<section class="ch" id="reaper">
  <h2><span class="num">9</span>Reaper tasks</h2>
  <div class="card">
    <h3>Boss tasks from Death</h3>
    <p>Once you can handle bosses, talk to <b>Death</b> at home for a <b>Reaper task</b>: kill a set number of one boss (e.g. "19 General Graardor").</p>
    <ul>
      <li>Open the <b>Reaper Task</b> window (<code>::reapertask</code>, or the button in the Daily Tasks and Slayer windows) and press <b>Teleport to task</b>.</li>
      <li>Finishing a task pays <b>Reaper points</b>.</li>
      <li>Bosses on your Reaper task drop <b>Reaper keys</b> (1 in 50 per kill).</li>
      <li>Use the key on the <b>Reaper chest</b> at home. Right-click it and pick <b>Loot table</b> to see the rewards.</li>
      <li>The chest's best rewards are the <b>Reaper scythe</b> and the <b>Reaper hand pet</b>, 1 in 1,202 each per key.</li>
      <li>Press <b>Pin task</b> in the window to keep your progress on screen while you kill.</li>
    </ul>
    <p>Bosses that can be Reaper tasks include Nex, the four God Wars generals, Corporeal Beast, Cerberus, Abyssal Sire, Queen Black Dragon, King Black Dragon, Kalphite Queen, Kraken, Dagannoth Kings and more.</p>
    <div class="good"><b>Stack it up:</b> a Reaper task boss still counts for your <b>daily tasks</b>, still pays boss coins and still rolls boss boxes and tickets. One kill, four rewards.</div>
  </div>
</section>

<!-- 10 -->
<section class="ch" id="contracts">
  <h2><span class="num">10</span>Skilling contracts</h2>
  <div class="card">
    <p>Open <code>::contracts</code> (or <b>Contracts</b> in the Daily Tasks window) and pick one of three offers. They come in <b>Easy, Medium, Hard or Elite</b>, matched to your levels, and cover Woodcutting, Mining, Fishing, Cooking, Smithing, Fletching, Farming, Crafting and Hunter.</p>
    <ul>
      <li>Hand items in <b>from anywhere</b>, out of your inventory or straight from your <b>bank</b>. Noted items count.</li>
      <li>You're paid per item as you hand them in, about <b>40% more than Quick Sell</b>, plus a <b>25% finishing bonus</b>.</li>
      <li>Box chances on finishing: Elite box (Medium 1/20, Hard 1/10, Elite 1/5), Legendary chest (Hard 1/100, Elite 1/40) and a 100m ticket (Hard 1/200, Elite 1/50).</li>
      <li><b>Every 10th contract gives a free Elite box.</b></li>
      <li>A top Elite contract is worth roughly <b>10&ndash;35M</b>.</li>
      <li>New offers appear every 5 minutes. Cancelling keeps what you were paid but loses the bonus.</li>
      <li>Press <b>Pin task</b> to keep "Contract: 200 x Yew logs 50 / 200" on screen while you gather. It counts what you have in your inventory and bank.</li>
    </ul>
  </div>
</section>

<!-- 11 -->
<section class="ch" id="daily">
  <h2><span class="num">11</span>Daily tasks</h2>
  <div class="card">
    <ul>
      <li><b>3 random tasks a day</b>, reset at midnight: kill bosses, kill a certain boss, kill monsters, slayer kills, finish slayer tasks or complete raids.</li>
      <li>Each pays <b>8M&ndash;30M</b>. Raid tasks also give an Elite box.</li>
      <li><b>Finish all three:</b> +10M and an <b>Elite box</b>.</li>
      <li>Boss kills count for <b>everyone who did 100+ damage</b>, so bossing with friends helps everyone's dailies.</li>
      <li>Each unfinished task has a <b>Pin task</b> button to keep its progress on screen.</li>
    </ul>
  </div>
</section>

<!-- 12 -->
<section class="ch" id="money">
  <h2><span class="num">12</span>Making money</h2>
  <div class="grid">
    <div class="card"><h3>Bossing</h3><p>Every boss pays coins on each kill: <b>1.5M&ndash;3.5M</b> from big bosses, <b>300K&ndash;1M</b> from fast ones, plus drops, boxes and cash tickets. It's the best money in the game.</p></div>
    <div class="card"><h3>World event boss</h3><p>Every <b>3 hours</b> an Enraged Olm, Amethyst dragon or Pumpkin brute spawns and the whole server is told. Everyone who helps splits <b>150M</b> by damage (2M+ each). <code>::event</code> teleports you there.</p></div>
    <div class="card"><h3>Ring of the gods</h3><p>Worth <b>10b</b>, imbued too (sell it on the Trading Post). Dropped by Vet'ion Reborn and Cursed Vet'ion (about 1/228). Get there with Teleport Manager → Bosses → <b>Vet'ion (Wilderness)</b> (level 39 Wilderness, it warns you first). While you wear it (or the imbued one), every monster drop goes <b>straight to your bank</b>. If your bank is full, it drops on the floor.</p></div>
    <div class="card"><h3>Slayer</h3><p>Coins on every task kill, plus 500K&ndash;12M per finished task and box chances.</p></div>
    <div class="card"><h3>Daily tasks</h3><p>Up to about 100M a day with the bonus, plus Elite boxes.</p></div>
    <div class="card"><h3>Login streak</h3><p>10M on day 1, +2M a day, up to 60M a day, plus Elite boxes and a Legendary chest on day 30 (<code>::streak</code>).</p></div>
    <div class="card"><h3>Skilling + Contracts</h3><p>Skilling items sell well (magic logs 60K, rune bars 350K, rocktails 70K, torstols 120K). Contracts pay even more.</p></div>
    <div class="card"><h3>AFK Tree (Halloween / Thanksgiving)</h3><p>At home, dressed for the season. Every chop (2.4s) gives <b>1 Halloween candy</b> for the candy shop, and each chop can drop boxes: H'ween box 1/400, Mystery box 1/600, Slayer casket 1/1,200, Elite box 1/4,000, Legendary chest 1/10,000, 100m ticket 1/12,000 and more. Needs a hatchet. Great while you're AFK.</p></div>
  </div>
  <div class="tip"><b>Quick Sell</b> at the Trading Post sells any tradeable item instantly for 40% of its fair price. It's handy for dumping loot, but selling to players in your own shop gets more.</div>
</section>

<!-- 13 -->
<section class="ch" id="bossing">
  <h2><span class="num">13</span>Bossing</h2>
  <div class="card">
    <p>All bosses are in the <b>Teleport Manager &gt; Bosses</b>: General Graardor, Kree'arra, Commander Zilyana, K'ril Tsutsaroth, Queen Black Dragon, King Black Dragon, Kalphite Queen, The Alchemist, Dagannoth Kings, Kraken, Zulrah, Vorkath, Cerberus and more. Raids and the world event boss are in the same tab.</p>
    <ul>
      <li><b>Boss uniques are 3x more common</b> than normal RuneScape. A Bandos chestplate is about 1 in 80.</li>
      <li>Every boss can drop a <b>100m ticket</b> (1/100) and a <b>1b ticket</b> (1/600). Fast bosses drop them half as often.</li>
      <li>Big bosses drop an <b>Elite box</b> 1/25 and a <b>Legendary chest</b> 1/150 (fast bosses 1/50 and 1/300).</li>
      <li>Check any boss's drops first with <code>::drops boss name</code>.</li>
      <li><code>::bosskc</code> shows your boss kill counts.</li>
      <li><b>Warriors' Guild</b> (Teleport Manager &gt; Minigames, needs 130 Attack + Strength combined): earn guild points on the dummies, shot put, catapult, kegs and animated armour, then talk to Kamfreena on the top floor to fight cyclopes. They drop the next <b>defender</b> up from your best (1 in 30), bronze to rune, then dragon. Keep your current defender on you.</li>
      <li><b>Fight Caves</b> (Teleport Manager &gt; Minigames): beat TzTok-Jad for a <b>fire cape</b> and Tokkul. <b>Phantom</b> rank and up can skip every wave and fight Jad straight away; the top rank gets double Tokkul. A box at the top of the screen counts down 5 seconds before each wave and shows the wave number and monsters left.</li>
      <li><b>Chambers of Xeric</b>: <b>Full raid</b> goes through Tekton, the Lizardman shamans, the Vanguards, Vespula, Vasa, the Muttadile, the Skeletal Mystics and the Ice demon before the Great Olm; <b>Boss only</b> goes straight to the Olm. A full raid has <b>3x the chance</b> of a rare item and the pet.</li>
      <li><b>Theatre of Blood</b>: pick <b>Full raid</b> (the Maiden, Bloat, the Nylocas, Sotetseg, Xarpus, then Verzik) or <b>Boss only</b> (straight to Verzik), each on Normal or Easy. Every room gives supplies and a small drop, and a full raid has <b>3x the chance</b> of a rare item and the pet from the last chest. Hide from Bloat behind the pillar, hit each Nylocas with its own style, pray against Sotetseg's balls, keep off Xarpus's poison and do not attack from the corner it stares at.</li>
      <li><b>Scythe of vitur charges</b>: use vials of blood on the Scythe (10 vials + 200 blood runes = 250 attacks). While charged it heals you for 50% of the damage you deal to monsters. It hits three times with or without charges, and now hits every enemy next to your target three times too. Hover over it to see your charges.</li>
      <li><b>Cape gamble</b>: use a <b>fire cape</b> on <b>TzHaar-Mej-Jal</b> (by the cave) for a 1 in 200 chance at a baby Jad pet, or an <b>Infernal cape</b> for a 1 in 100 chance at a Zuk pet. The cape is gone either way.</li>
      <li><b>Fight Kiln</b>: beat it for a <b>TokHaar-Kal</b>. Right-click it &gt; <b>Exchange</b> to swap it for the melee, mage or range version, or <b>sacrifice it for an Infernal cape</b> (the only way to get one; it can't be undone). The Kiln shows the same wave box and countdown.</li>
    </ul>
    <div class="tip"><b>Dragons:</b> Teleport Manager &gt; Monsters has green, blue, black, red, metal, frost and adamant/rune dragons. None of them are in the Wilderness.</div>
  </div>
</section>

<!-- 14 -->
<section class="ch" id="raids">
  <h2><span class="num">14</span>Raids</h2>
  <div class="card">
    <h3>Theatre of Blood &amp; Chambers of Xeric</h3>
    <ol class="steps">
      <li>Go to the <b>Raid Board</b> at home and click <b>Create party</b> (you become the leader), or <b>Request</b> to join someone's party.</li>
      <li>The leader picks the raid and an optional minimum combat level, and accepts or kicks people. Up to 5 players.</li>
      <li>Everyone presses <b>Ready</b>, the leader presses <b>Start</b> and picks <b>Normal</b> or <b>Easy</b>, and after 10 seconds the whole party goes in. Playing alone? Use <b>Start solo</b>, or the raid teleports (they ask Normal or Easy too).</li>
      <li>Kill the boss. Everyone alive who did 100+ damage opens <b>their own chest</b>. Hits from your combat pet or summoning familiar count as your damage.</li>
    </ol>
    <ul>
      <li><b>Dying in a raid is safe.</b> You keep everything and get sent home.</li>
      <li>Bosses get +40% HP per extra player and switch targets between players.</li>
      <li><b>Theatre of Blood</b> (Verzik): 1&ndash;3 x 100m tickets every chest, uniques 1 in 5 (Scythe, Ghrazi rapier, Justiciar, Sanguinesti staff, Avernic hilt), Lil' Zik pet 1/250.</li>
      <li><b>Chambers of Xeric</b> (Great Olm: kill both claws first, then the head; melee, ranged and magic all work): uniques 1 in 5 (Twisted bow, Kodai, Ancestral, Elder maul, DHCB, claws and more), Olmlet pet 1/250.</li>
      <li><b>Bonus roll:</b> 1 in 30 chests also has a <b>Torva or Primal</b> piece.</li>
      <li>After a group kill you see the MVP and everyone's damage. The board's <b>Records</b> page shows the fastest kills.</li>
    </ul>
  </div>
  <div class="card">
    <h3>Normal or Easy</h3>
    <p><b>Normal</b> is the full, very hard fight with all the rewards above. <b>Easy</b> is for learning the fight or weaker teams:</p>
    <table>
      <tr><th></th><th>Normal</th><th>Easy</th></tr>
      <tr><td>Boss HP</td><td>Full</td><td>Half</td></tr>
      <tr><td>Boss hits</td><td>Full</td><td>60% max hit, less accurate, 75% defence</td></tr>
      <tr><td>Specials</td><td>Full</td><td>Half damage and less often. Verzik's webs are shorter, her blood drain heals less and she doesn't speed up. The Olm gives an extra moment to dodge crystals and doesn't speed up.</td></tr>
      <tr><td>100m tickets</td><td>1&ndash;3</td><td>1</td></tr>
      <tr><td>Vials / thrownaxes</td><td>15&ndash;30 / 50&ndash;150</td><td>5&ndash;10 / 20&ndash;50</td></tr>
      <tr><td>Uniques</td><td>1 in 5</td><td>1 in 20</td></tr>
      <tr><td>Other loot</td><td>Full amounts</td><td>Half amounts, no 1b ticket or Legendary chest</td></tr>
      <tr><td>Pet</td><td>1 in 250</td><td>1 in 1,000</td></tr>
      <tr><td>Torva/Primal roll</td><td>1 in 30</td><td>None</td></tr>
      <tr><td>Records</td><td>Yes</td><td>No</td></tr>
    </table>
    <p>Both modes count for the daily raid task. See each chest with <code>::drops tob</code>, <code>::drops cox</code>, <code>::drops tob easy</code> or <code>::drops cox easy</code>.</p>
  </div>
</section>

<!-- 15 -->
<section class="ch" id="boxes">
  <h2><span class="num">15</span>Boxes, keys &amp; tickets</h2>
  <div class="grid">
    <div class="card"><h3>Elite box &amp; Legendary chest</h3><p>Black-and-red Elite boxes and red-and-gold Legendary chests come from bosses, slayer, raids, contracts and daily tasks. They stack. Right-click <b>Check drops</b> to see every reward and its chance. The Legendary chest can give every piece of Torva and Primal.</p></div>
    <div class="card"><h3>Other boxes</h3><p>Shadow Box, Mystery box, Toxic box, PvP box, Slayer caskets, H'ween box and more. All of them have <b>Check drops</b>. Every time you open a box, chat tells you what you got and <b>what it was worth</b>, the same line you get when you use Open all. <b>Open all</b> (on every box, including the Elite box and Legendary chest) opens every box of that kind at once and then shows a window with everything you got: a picture of each reward, how many, what it is worth, and the total value at the top (rare rewards have a gold edge). Some boxes have a moving background that swirls in your bag, bank and shops. Some custom items have repainted, moving textures and swirl in the same way.</p></div>
    <div class="card"><h3>Cash tickets</h3><p><b>100m</b> and <b>1b</b> tickets. Right-click <b>Claim</b> (or Claim-all) to turn them into coins. You can also <i>buy</i> them from your money pouch, which is handy for trading big amounts.</p></div>
    <div class="card"><h3>Key chests</h3><p><b>Tip:</b> right-click any chest key (Crystal, Toxic, Brimstone, Reaper or Larran&rsquo;s) and pick <b>Teleport to chest</b> to go straight there. Larran&rsquo;s chest is in the deep Wilderness, so it asks first.</p><p><b>Reaper</b> (Reaper keys), <b>Toxic</b>, <b>Crystal</b> and <b>Brimstone</b> chests at home, plus <b>Larran's chest</b> in the Wilderness. Right-click <b>Loot table</b> to see what each one gives.</p></div>
  </div>
</section>

<!-- 16 -->
<section class="ch" id="trading">
  <h2><span class="num">16</span>Trading Post &amp; shops</h2>
  <div class="card">
    <h3>Trading Post</h3>
    <ul>
      <li>Browse every player's shop, or search by item or player name.</li>
      <li>Set up <b>your own shop</b> and sell to other players while you play.</li>
      <li><b>Market history</b> shows what things actually sell for.</li>
      <li><b>Quick Sell:</b> instant 40% of fair price.</li>
      <li><b>One price everywhere:</b> the Trading Post price guide, Grand Exchange guide price, price checker, trade window and items kept on death all show the same price. Raid and boss rares are priced by how rare they are (Twisted bow 3b, Scythe of vitur 2b, Kodai wand 1.5b). Selling to players gets you up to 2.5x what Quick Sell pays.</li>
      <li><b>Rares</b> (party hats, h'ween masks, Santa hats, crackers) can't be Quick Sold; sell them to players on the Trading Post. Prices by how hard they are to get: Black partyhat 5b; dyed partyhats (Lava, Rainbow, Shadow, Camo, Toxic) 2.5b; Yellow, Green, Purple and custom colours (Lime, Pink, Cyan, Aqua...) 1.5b; Red, White, Blue 1b; Christmas cracker 1b; dyed masks and Santa hats 750m; h'ween masks 500m; Santa hat 100m.</li>
    </ul>
  </div>
  <div class="card">
    <h3>Shops worth knowing</h3>
    <div class="tbl"><table>
      <tr><th>Shop</th><th>What's in it</th></tr>
      <tr><td><b>Combat tab</b></td><td>Armour, weapons, pure gear, ranged, magic and slayer equipment</td></tr>
      <tr><td><b>Supplies tab</b></td><td>General store, food, potions, clothes</td></tr>
      <tr><td><b>Skilling tab</b></td><td>All skill shops, skillcapes, hoods and master capes</td></tr>
      <tr><td><b>Points tab</b></td><td>Vote, Shadow points, trivia, slayer points, boss slayer, loyalty, skilling points</td></tr>
      <tr><td><b>Smiddi &ndash; Legendary gear</b></td><td>Full Torva (helm 375M, body 560M, legs 500M, gloves/boots 100M) and Primal (310M / 500M / 440M / 125M / 125M). Also whip 20M, vine whip 50M, Korasi 110M, BGS 100M, AGS 150M, rapier 125M, claws 190M, DFS 65M, Bandos and more (capes are not sold: earn them)</td></tr>
      <tr><td><b>Smiddi &ndash; Dragon &amp; Barrows</b></td><td>The step up from rune: dragon armour (2M&ndash;10M) and all four Barrows sets (Dharok's, Guthan's, Torag's, Verac's) at 3&ndash;5M a piece</td></tr>
      <tr><td><b>Halloween candy shop</b></td><td>Cosmetics bought with candy from the AFK tree</td></tr>
    </table></div>
  </div>
</section>

<!-- 17 -->
<section class="ch" id="donator">
  <h2><span class="num">17</span>Donator ranks</h2>
  <div class="card">
    <p>Reaper-themed ranks, lowest to highest, by how much you've donated in total (bonds count). Each has its own HD chat icon (the same art as the website's Donate page) and name colour, plus XP and drop boosts, and every perk of the ranks below it. <code>::donateguide</code> (also the <b>Donation guide</b> button in the <b>M</b> Welcome menu, or the website's <a href="https://playshadowofdeath.github.io/#/donate">Donate</a> page) lists every rank, every perk by type and how to get them; <code>::donator</code> shows your own perks.</p>
    <p>
      <span class="rank" style="color:#bbb">Lost Soul</span>
      <span class="rank" style="color:#9fd0ff">Wraith</span>
      <span class="rank" style="color:#b98cff">Phantom</span>
      <span class="rank" style="color:#4fd3c4">Shade</span>
      <span class="rank" style="color:#ff7a2e">Revenant</span>
      <span class="rank" style="color:#ff3b3b">Reaper</span>
      <span class="rank" style="color:#e8c45c">Death</span>
      <span class="rank" style="color:#b8f4ff">Eternal</span>
      <span class="rank" style="color:#a66bff">Oblivion</span>
    </p>
    <table><tr><th>Rank</th><th>Donated</th><th>XP / drops</th></tr><tr><td>Lost Soul</td><td>$25</td><td>+10% / +0.5%</td></tr><tr><td>Wraith</td><td>$50</td><td>+20% / +1%</td></tr><tr><td>Phantom</td><td>$100</td><td>+30% / +1.5%</td></tr><tr><td>Shade</td><td>$200</td><td>+40% / +2%</td></tr><tr><td>Revenant</td><td>$350</td><td>+50% / +2.5%</td></tr><tr><td>Reaper</td><td>$600</td><td>+60% / +3%</td></tr><tr><td>Death</td><td>$1,000</td><td>+70% / +3.5%</td></tr><tr><td>Eternal</td><td>$2,500</td><td>+70% / +3.5% + own perks</td></tr><tr><td>Oblivion</td><td>$5,000</td><td>+70% / +3.5% + own perks</td></tr></table>
    <ul>
      <li><b>Donator Zone</b> (Teleport Manager &gt; Minigames, or <code>::dhub</code>) with an altar for double Prayer XP.</li>
      <li><code>::bank</code> anywhere (Wraith+).</li>
      <li><b>Skip to TzTok-Jad</b> in the Fight Caves (Phantom+).</li>
      <li><b>Death</b> rank: the <b>Death Zone</b> (below), a free <b>daily Elite box</b>, plus <b>Death Recap</b>, which shows where you died, what killed you, what you dropped and gives a one-time teleport back to your items. Reopen it with <code>::death</code>.</li>
      <li><b>Eternal</b>: prayer never drains, a daily Legendary chest and free Reaper's Elixir, 2x special restore, double Contract points, the full bond drop chance, coins straight to your pouch, <code>::picktask</code> and a white-cyan name glow.</li>
      <li><b>Oblivion</b>: everything Eternal has, a void purple glow, a private island (<code>::myisland</code>), a weekly hour of Death Zone double drops (<code>::zoneevent</code>) and a login entrance.</li>
      <li>Death, Eternal and Oblivion get a <b>Special Edition</b> <code>::donator</code> panel with one-click buttons, including <b>Teleport: Death Zone</b>.</li>
      <li>Coloured yell tags: <code>::yell message</code>.</li>
      <li>Ranks, their boosts and the perks each one unlocks can change and new ranks can be added, so <code>::donator</code> always has the current list. Some ranks announce you to the whole server when you log in.</li>
    </ul>
    <div class="warn"><b>Only donate to Shadow.</b> Anyone else asking for donations is scamming you.</div>
  </div>
  <div class="card"><h3>Bonds <span class="how">::rank</span></h3>
    <p><b>Bonds</b> ($5, $10, $20, $30, $50, $100) raise your donator rank. Right-click one and <b>Redeem</b>: <b>Rank + Credits</b>, <b>Rank only</b> or <b>Credits only</b> (twice the Credits). Every claim also gives <b>+10% drop rate for 1 hour</b>. Bonds are worth <b>150M coins per $1</b> ($5 = 750M) and can only be sold to players (trade or Trading Post player shops), not stores, the GE or Quick Sell. <code>::rank</code> shows how far you are from your rank to the next one.</p>
    <ul>
      <li><b>Boss drops</b> (very rare): $5, $10 or $20 bonds and the super rare <b>Lucky bond chest</b> ($5 to $100). Lower ranks are luckier; Death rank gets half the chance, Eternal and Oblivion the full chance.</li>
      <li><b>Milestones</b> (once each, not on Easy mode): first 99 $5, total level 2,000 $5, every skill 99 $20, Completionist Cape $10. Every 250 Slayer tasks $5, every 150 Elite Slayer tasks $10.</li>
      <li><b>Raids</b> on normal mode and <b>events</b> (event boss top damage, the Death giveaway wheel, trivia): a rare $5 or $10 bond.</li>
      <li><b>Weekly bond hunt</b>: every Saturday from 6pm a chest with a $5 bond is hidden in a town. Solve the riddle and be the first to open it.</li>
      <li><b>Bond Exchange</b> (Death Plaza): combine your bonds into bigger ones, or split one into two smaller ones.</li>
    </ul></div>
  <div class="card">
    <h3>The Death Zone (Death rank)</h3>
    <p>Death-rank players and staff get their own black and gold zone just east of home. Go there with <b>Teleport Manager &gt; Minigames &gt; Death Zone</b> or the portal at home. Death players can bring one friend a day with a 30 minute <b>guest pass</b> (on the Death board). The minimap names each area, a label at the top says where you are, and the world map button opens a Death Zone map you can click to walk. The owner picks the monsters in the five pens, and pen monsters can have their own special drops. The plaza objects are named for what they do: <b>Death board</b>, <b>Hall of Death</b>, <b>Trophy case</b>, <b>Boss pen pedestal</b>, <b>Teleport hub</b>, <b>Potion fountain</b>, <b>Restore pool</b>, <b>Daily Death chest</b>, <b>Top donor statue</b>, <b>Weekly boards</b>, <b>Pet garden sign</b> and <b>Portal home</b>.</p>
    <p><b>Elite Slayer (99 Slayer):</b> open the Elite Slayer window from the Menu Hub or with <code>::eliteslayer</code>. It shows your Elite task, level, points and every button. Elite tasks show there and normal ones in Slayer Task, and you can have one task at a time. The <b>Elite Slayer Master</b> in the Death Zone gives Elite tasks for the monsters in the pens. Only Elite task kills give Elite XP, which takes Slayer from 99 to 120. Elite tasks pay Elite Slayer points for his <b>Elite Slayer Store</b>, with bonuses every 10th and 50th task in a row. Spend points to skip a task (30) or block a creature (100, up to 3). Unlocks: 105 bigger tasks and more points, 110 boss tasks, 115 more superiors on your task, 120 the Elite Slayer cape. The master always has a task now (from his own list, plus anything the owner put in the pens). Once you have one, pick <b>Fill a pen with my task</b>: an empty pen gets 10 of your monster (5 big ones, or 1 boss in the boss pen) for <b>30 minutes</b>. Only you and your Slayer duo partner can fight them, and they never start a fight, so they can't gang up on you. The pen empties when the time is up, your task ends, or you log out or leave the Death Zone; ask again for another 30 minutes. Boss tasks (Elite 110: King Black Dragon, Dagannoth kings, Giant Mole, Chaos Elemental, Thermonuclear smoke devil, Venenatis, Callisto, Scorpia, General Graardor, Commander Zilyana, Corporeal Beast) are 5-15 kills (Corp 3-8) and give +10 Elite points.</p>
    <p><b>Death's Contracts:</b> the job board in the Death Plaza posts 3 contracts for everyone, new every 4 hours: two regular (100M-250M + an Elite mystery box) and one boss (250M + a Legendary mystery chest). Take-job (quick) takes one; you have 30 minutes, and each contract can be done once per board. Take-job (large) puts your contract's monsters in an empty pen that only players on that contract can fight.</p>
    <p><b>Contract rewards:</b> each contract gives Contract points (3, or 5 for the boss). Do all 3 on one board for a <b>clean sweep</b>: 100M, an Elite mystery box, +5 points and a <b>Superior contract</b> (the board's boss alone in the boss pen with 2x HP and harder hits for 30 minutes, only you can fight it: 350M, a guaranteed roll on its rarest drops and a world announcement). Sweeps in a row (each within 24 hours of the last) build a streak: every 3rd gives a Reaper's toolkit roll (1 in 3), every 7th a pet roll (1 in 10), and 10 in a row the gold title <b>the Contractor</b>. Use the Roll, Superior and <b>Contract Store</b> buttons at the bottom of the contracts window. The store sells a 2x drop scroll (20 points, for one pen run), a Pen-time token (10 points, +15 minutes), the Death satchel (300 points), Satchel upgrades (150 points) and the Reaper's hand pet (400 points).</p>
    <p><b>Reaper's Mark:</b> every hour one player in the monster field is marked for 10 minutes of double loot from pen kills.</p>
    <p><b>Death prestige:</b> at 120 Elite Slayer, the Elite Slayer Master can put you back to 99 (up to 5 times) for +5% Elite points each time, a gold * after your name per prestige and a new Elite Slayer cape colour.</p>
    <p><b>Selling loot:</b> right-click <b>Death's Merchant</b> in the Death Plaza and choose <b>Sell</b>. A window lists every tradeable item in your inventory with what he pays. Everything starts ticked: click an item to keep it, or use Select all / Select none, then <b>Sell selected</b>. The coins go straight into your money pouch. <b>Trade</b> still opens the Death Shop.</p>
    <ul>
      <li><b>Skilling:</b> every ore and tree, a forge with the Metal Bank, a fishing dock (rocktail, cavefish, shark, monkfish, and new <b>deep sea spots</b> for dark crab, manta ray and sea turtle) and a workshop. <b>1.25x XP</b> in the zone and a <b>skill of the day</b> at 1.5x. Trees never fall, spots never move, no bait, no burnt food, twice the skilling pet chance, unlimited run and no prayer drain.</li>
      <li><b>Golden spots:</b> a rock, a tree and a fishing spot with a gold arrow give double XP and bonus resources. They move every 15 minutes.</li>
      <li><b>Reaper's toolkit</b> (10B, Death Shop): counts as every tool. Right-click for Auto-bank, Auto-smelt, Auto-cook and Bank everything. The same switches are on the Death board.</li>
      <li><b>Reaper's Elixir</b> (500M, Death Shop at Death's Merchant): a super overload that lasts 20 minutes. Attack, Strength, Defence, Magic and Ranged go up by 15 + 48% (three times an overload), with no life point cost. While it lasts you can't be hurt by dragonfire or poisoned, Prayer slowly comes back and you heal 2% of your life points every 6 seconds. It stays on when you die. You can't drink overloads or use the potion fountain while it's on, and it doesn't work in the Wilderness.</li>
$LINE
      <li><b>Death satchel</b> (300 Contract points, Contract Store or Angler Store): 28 more slots. Open it to take items out, Deposit to put your inventory in. Loot you pick up, and fish, ore and logs you gather, go in it when your inventory is full. Right-click <b>Bank</b> sends what is inside to your bank from anywhere, and banking it empties it into your bank; it's kept on death and can't be used in the Wilderness. Upgrades (150 Contract points each, up to 2) add 14 slots. Use an item on it to put that item in; click <b>Cook</b> on a Death Zone range (or use the satchel on a fire or range) to cook one at a time: your inventory first, then the satchel.</li>
      <li><b>Fishing contracts</b>: talk to <b>Death's Angler</b> on the Death Zone fishing dock. 3 new contracts every day; fish you catch in the Death Zone count by themselves, and <b>Hand in</b> takes fish you already have from your inventory or bank. Each pays coins + Contract points; all 3 pays 25M, 5 more points and a 1 in 25 shot at the Heron pet. Coins go straight to your money pouch, there is nothing to claim. <b>Skilling Contracts</b> has a <b>Fishing contracts</b> button that shows them from anywhere. Trade him for the Angler Store: fishing outfit, Dragon harpoon (20% faster), Heron pet, the Death satchel and Satchel upgrades.</li>
      <li><b>Fast garden:</b> patches in the plaza grow a stage a minute and never get diseased.</li>
      <li><b>Monster field:</b> five pens of monsters, safe deaths (you keep everything), drops go to your bank, and <b>Death's Slayer Master</b> gives tasks for whatever is in the pens (free swap of your current task). Rare <b>Superior</b> monsters have triple loot.</li>
      <li><b>The plaza:</b> rejuvenation pool, potion fountain (free 20-minute overload every 30 minutes), Death Shop, Death's Banker (note/unnote), Death's Scale (buys raw resources), Death's Smith (free repairs), daily Death chest, teleport hub, house portal, Hall of Death, trophy room, pet garden, and the weekly giveaway wheel on the Death board.</li>
      <li><b>Weekly boards:</b> the most field kills, the most skilling XP and the most contract clean sweeps each week win 10M / 5M / 2.5M every Sunday.</li>
      <li><b>Death outfit:</b> black and gold hood, robes, gloves and boots for 1 coin each in the Death Shop (Death rank only).</li>
    </ul>
  </div>
</section>

<!-- 18 -->
<section class="ch" id="extras">
  <h2><span class="num">18</span>Fun extras</h2>
  <div class="grid">
    <div class="card"><h3>Blackjack <span class="how">::blackjack name amount</span></h3><p>Challenge a player, e.g. <code>::blackjack bob 5m</code>. Bets are 10K&ndash;2B from your pouch. Closest to 21 wins the pot. You get 30 seconds per turn. Not allowed in the Wilderness or for Ironmen. <code>::blackjack</code> on its own explains the rules.</p></div>
    <div class="card"><h3>The Soulblade quest, start to finish</h3><p><b>Soul of the Shadow Knight</b> gives you the Soulblade. You need combat level 70. Talk to <b>Captain Vaelor</b> in the chapel on the home island (the quest is also in the Quests tab, with a teleport). He gives you a <b>Cracked Hilt</b> and a <b>Soul Journal</b>. Read the journal any time and a pop-up tells you your next step.</p>
      <p><b>1. Find four fragments.</b> <b>Rage</b>: kill any demon. <b>Sorrow</b>: mine the Weeping stone by Vaelor (30 Mining). <b>Hunger</b>: kill any monster of combat level 20 or more. <b>Silence</b>: use the Silent stone by Vaelor. Each find gives a line of memory from a fallen Shadow Knight.</p>
      <p><b>2. Fill them with souls.</b> Carry each fragment and kill: 40 demons (Rage), 40 undead (Sorrow), 60 monsters of combat 20+ (Hunger), 25 dragons (Silence). The journal shows each count.</p>
      <p><b>3. The ritual.</b> With all four full, talk to Vaelor (or click the Shadow altar next to him) and he runs the ritual.</p>
      <p><b>4. The Shadow of Vaelor.</b> Ask Vaelor to call the shadow. It appears next to you in the open and fights only you. It can kill you, but dying to it is safe: you keep everything and respawn as normal. It swings a two-handed sword, every few attacks it gathers the dark for a big <b>SOUL SLAM</b>, and when hurt it uses <b>SOUL DRAIN</b> to heal itself. It speeds up as it weakens. <b>Prayer will not save you from everything:</b> the SOUL SLAM goes straight through Protect from Melee, and on hard mode that prayer only stops half of the other hits. Beat it to win the Shadow's Fragment. Only the stone <b>Shadow altar</b> beside Vaelor takes part in the quest; the home Prayer altar works as normal.</p>
      <p><b>5. The ending.</b> Take the fragment to Vaelor and choose: <b>free him</b> or <b>bind him into the blade</b>. You get the Soulblade, 3 Quest Points, 50,000,000 coins and 2 Squeal of Fortune spins, and you can name your blade. Lost the sword? Ask Vaelor for it back. It is never lost on death.</p>
      <p><b>Hard mode.</b> After the quest, ask Vaelor to <b>call the shadow (hard mode)</b>. It is much tougher. The first win gives your sword a glowing <b>aura</b> and a world message. <i>Built, not tested in the game yet.</i></p></div>
    <div class="card"><h3>Soulblade quest: where to find the monsters (teleports only)</h3><p>Open <b>F1 &gt; Teleports</b>. Everything below is a teleport, so you never need to walk far. Tip: a monster can count for more than one fragment, for example a dragon is also a monster of combat 20+.</p>
      <p><b>Rage: demons (40).</b> Any monster with &ldquo;demon&rdquo; in its name. <b>Easiest:</b> <b>Monsters</b> tab &gt; <b>Demons</b> (lesser demons under Karamja volcano, combat 82). Also the <b>Bosses</b> tab: <i>Tormented Demons</i>, <i>Dark Demon</i>, <i>Demonic Gorillas</i>. <b>Monsters</b> tab &gt; <b>Slayer</b> (use <i>More</i> to page through): <i>Taverley Slayer Dungeon</i> and <i>Brimhaven Dungeon</i> have the ordinary demons.</p>
      <p><b>Sorrow: undead (40).</b> Skeletons, zombies, ghosts, banshees, shades, wraiths and revenants count. <b>Monsters</b> tab &gt; <b>Slayer</b>, first page: <i>Edgeville Dungeon</i> (skeletons and zombies, the easiest) and <i>Slayer Tower</i> (banshees and more undead, for stronger players).</p>
      <p><b>Hunger: any monster of combat level 20+ (60).</b> Almost everything counts. <b>Monsters</b> tab &gt; <b>Training</b>: <i>Yaks</i>, <i>Experiments</i> and <i>Goraks</i>. <i>Rock Crabs</i> and the <i>Bandit Camp</i> are too weak and do not count. Dragons and bosses count too.</p>
      <p><b>Silence: dragons (25).</b> Any monster with &ldquo;dragon&rdquo; in its name, baby dragons included. <b>Monsters</b> tab &gt; <b>Dragons</b>: <i>Green</i> (baby dragons in the Chaos Tunnels, the gentlest start), <i>Blue</i>, <i>Black</i>, <i>Red</i>, <i>Metal</i> (iron and steel), <i>Frost</i>, <i>Adamant and Rune</i>. None are in the Wilderness.</p>
      <p><i>Lists written from the teleport menus; the fill counts are not tested in the game yet.</i></p></div>
    <div class="card"><h3>How the Soulblade works</h3><p>The sword grows from <b>soul level 1 to 10</b>. Every kill with it feeds it (the monster's health divided by 10 in soul XP, at most 10,000 a kill). The totals for levels 2 to 10 are 5,000, 20,000, 50,000, 100,000, 180,000, 300,000, 500,000, 800,000 and 1,200,000. Right-click it and click <b>Check soul</b> to see its level, name, paths, heal and awakening progress. The green bar on screen shows its progress while you hold it.</p>
      <p><b>Stats.</b> Level 1 is 69 slash, 50 crush, +70 strength. Level 10 is 215 slash, 110 crush, +211 strength, about a fifth above the best raid weapon. It grows evenly between.</p>
      <p><b>Healing.</b> Every melee hit heals you a share of the damage: 2% at level 1 up to 10% at level 10.</p>
      <p><b>Special attack, Soul Rend</b> (soul level 5). Costs 50% special energy. A strong swing, up to 1.5 times your top hit, that heals you for half of what it deals.</p>
      <p><b>Awakening</b> (soul level 10). Kill 5 bosses (2,300+ health), 3 mega bosses (10,000+ health) and finish 1 raid with the sword, all after level 10. Then carry it in your backpack, talk to Vaelor and click <b>Awaken my blade</b>. It becomes the <b>Awakened Soulblade</b> with +10% attack and strength, and the server announces it. <i>Built, not tested in the game yet.</i></p></div>
    <div class="card"><h3>Soulblade paths: every choice</h3><p>At soul levels 3, 6 and 9 the sword opens a new <b>path</b>. Right-click it, click <b>Paths</b>, <b>Choose my next path</b>. You keep the earlier ones: <b>all three stack</b>. Each choice gives something and costs something.</p>
      <p><b>Choice 1 (level 3).</b> <b>Hungry</b>: 25% more soul XP, but strength bonus 10% lower. <b>Furious</b>: strength bonus 10% higher, but 25% less soul XP.</p>
      <p><b>Choice 2 (level 6).</b> <b>Hunter</b>: 15% more damage on your Slayer task, 10% less on bosses. <b>Giant-slayer</b>: 15% more damage on bosses (2,300+ health), 10% less on normal monsters.</p>
      <p><b>Choice 3 (level 9).</b> <b>Reaper</b>: heal 3% more of every hit, but you take 10% more damage. <b>Guardian</b>: you take 5% less damage, but deal 10% less damage.</p>
      <p>Total bonus damage never goes over +40%. To change your mind, click <b>Paths</b> then <b>Forget my paths</b> for 5,000,000 coins. <i>Built, not tested in the game yet.</i></p></div>
    <div class="card"><h3>Quests</h3><p>Nine quests are listed as playable (Cook's Assistant, Restless Ghost, Imp Catcher, Dwarf Cannon, Lost City, Ernest the Chicken, Gertrude's Cat, Threat of Kharzard, Nomad's Requiem), but see the note in <a href="#tips">known issues</a>. For Gertrude's Cat, buy doogle leaves, raw sardines and an empty bucket in the <b>Quest Shop</b> (::shops, Supplies). Cannon parts can only be bought and set up after you finish the Dwarf Cannon quest. Finish every working quest to buy and wear the <b>Quest cape</b> from the Quest Shop (99,000 coins). Ernest the Chicken rewards 10,000,000 coins.</p></div>
    <div class="card"><h3>Titles &amp; looks</h3><p><code>::title</code>, <code>::claimtitle</code>, <code>::makeover</code> and <code>::gender</code> change your look. <code>::yellcolor</code> sets your yell colour (donators). No donator rank? <code>::yell message</code> still works for 10m: it asks first, one a minute, plain text.</p></div>
    <div class="card"><h3>Forums &amp; community</h3><p><a href="https://playshadowofdeath.github.io">playshadowofdeath.github.io</a> has forums, High Scores, a community feed, friends and instant chat. Link your game account with <code>::forums</code>.</p></div>
  </div>
</section>

<!-- 19 -->
<section class="ch" id="commands">
  <h2><span class="num">19</span>Commands</h2>
  <div class="card tbl">
    <p>Type these in the chat box. <code>::commands</code> in game shows a list too.</p>
    <table>
      <tr><th>Command</th><th>What it does</th></tr>
      <tr><td><code>::home</code></td><td>Teleport home</td></tr>
      <tr><td><code>::hd</code></td><td>Turn HD graphics on or off (takes effect when you close and reopen the game). HD gives a day/night sky, sun, clouds and richer colours</td></tr>
      <tr><td><b>Beta HD</b></td><td>The brand-new graphics, as a test (Windows PCs). Press F1, then Settings &gt; Display &gt; Beta HD, and reopen the game. The first time it downloads about 100 MB. F9 switches to the old HD look and back, Shift + F9 is a lighter setting for slower PCs. Turn it off in the same place</td></tr>
      <tr><td><code>::daycycle 10</code> / <code>::daycycle off</code></td><td>HD only: pick Day or Night yourself with <code>::day</code> / <code>::night</code> (or the Time button on the Options tab); <code>::daycycle auto</code> goes back to the shared automatic clock</td></tr>
      <tr><td><code>::welcome</code></td><td>Welcome window (same as the M button)</td></tr>
      <tr><td><code>::pickmode</code></td><td>Opens the game mode picker again (only before you've picked, or if your mode was removed)</td></tr>
      <tr><td><code>::guide</code></td><td>Money Making Guide</td></tr>
      <tr><td><code>::daily</code></td><td>Daily Tasks (same as the D button)</td></tr>
      <tr><td><code>::tpmanager</code></td><td>Teleport Manager (same as the T button)</td></tr>
      <tr><td><code>::skilling</code> / <code>::train</code></td><td>Skilling teleports / combat training teleports</td></tr>
      <tr><td><code>::slayertask</code></td><td>Slayer Task window</td></tr>
      <tr><td><code>::tasktp</code> / <code>::resettask</code></td><td>Teleport to / reset your slayer task</td></tr>
      <tr><td><code>::reapertask</code></td><td>Reaper Task window</td></tr>
      <tr><td><code>::contracts</code></td><td>Skilling Contracts</td></tr>
      <tr><td><code>::shops</code></td><td>Shops panel</td></tr>
      <tr><td><code>::drops name</code></td><td>Drop table for a monster, or <code>tob</code> / <code>cox</code></td></tr>
      <tr><td><code>::upgrades</code></td><td>Upgrade workbench guide: what each upgrade needs and where to get it</td></tr>
      <tr><td><code>::whereget name</code> / <code>::find name</code></td><td>Item lookup: which monsters drop an item and which shops sell it</td></tr>
      <tr><td><code>::quests</code></td><td>Quests panel</td></tr>
      <tr><td><code>::toolbelt</code></td><td>Tool Belt</td></tr>
      <tr><td><code>::event</code></td><td>Teleport to the world event boss</td></tr>
      <tr><td><code>::bossevent</code></td><td>Teleport to the owner&#39;s boss event</td></tr>
      <tr><td><code>::collections</code></td><td>Collection log</td></tr>
      <tr><td><code>::bosskc</code></td><td>Boss kill counts</td></tr>
      <tr><td><code>::donator</code></td><td>Donator Panel</td></tr>
      <tr><td><code>::death</code></td><td>Death Recap (Death rank)</td></tr>
      <tr><td><code>::blackjack name amount</code></td><td>Challenge someone to Blackjack</td></tr>
      <tr><td><code>::forums</code></td><td>Code to link your forum account</td></tr>
      <tr><td><code>::highscores</code> / <code>::hs</code></td><td>High Scores per game mode (click a name for all their skills)</td></tr>
      <tr><td><code>::website</code></td><td>Open the website in your browser</td></tr>
      <tr><td><code>::yell message</code></td><td>Message the whole server (free for donators; anyone else pays 10m)</td></tr>
      <tr><td><code>::changepass</code></td><td>Change your password (opens Menu Hub Settings &gt; Account)</td></tr>
      <tr><td><code>::farmingstatus</code></td><td>Your farming patches</td></tr>
      <tr><td><code>::togglehits</code></td><td>Change the hitsplat style</td></tr>
      <tr><td><code>::commands</code></td><td>Full in-game command list</td></tr>
    </table>
  </div>
  <div class="tip"><b>Owner note &mdash; Edit Mode:</b> <code>::editmode</code> (owners only) opens a building panel. Search Objects or NPCs (each has a picture; hover a row for a big one), click one, and a ghost of it follows your mouse (green = free spot, red = something's there); <kbd>R</kbd> turns it, click places it, <kbd>Esc</kbd> cancels. Select a tile to pick what's on it, then Move, Rotate or Delete (<kbd>Del</kbd>), or make it bigger or smaller with the <b>Size</b> buttons (- / + / Normal; every copy of that object changes, it saves straight away and players nearby see it at once). <b>Rename</b> changes the name that object shows on hover and right click (just that one, on its tile; Enter saves, an empty name puts its own name back); it saves straight away and everyone sees it. <b>Swap</b> gives the selected object a new look that still does the same job: press Swap, pick the new look from the Objects list, and it goes on the same tile; clicking it does what the old one did (for example a fancier portal that still takes you home). Undo, Redo, Undo all and Save are on the toolbar, and unsaved changes save themselves when the server restarts. Only you see the ghost; players see the real thing once you click. On the NPCs tab a settings box sets the NPC&#39;s name, walking (still / 2-10 tiles / normal) and kind: Normal, Shop with a picked shop (only <b>Trade</b>, no Attack), Peaceful (no Attack), or <b>Fight</b> / <b>Boss</b> with your own level, HP, max hit, respawn time and aggressive on or off (bosses announce who killed them). Their drops are set in the Server Manager&#39;s Drop tables tab under the name you gave them. <b>Apply to this NPC</b> changes one already there. The round <b>A</b> button opens the Admin Panel, which has Edit Mode under Tools.</div>
</section>

<!-- 20 -->
<section class="ch" id="tips">
  <h2><span class="num">20</span>Tips &amp; known issues</h2>
  <div class="card">
    <h3>Pro tips</h3>
    <ul>
      <li><b>Stack your goals.</b> Pick a slayer task, a Reaper task and daily tasks that overlap, so one boss kill counts for all of them.</li>
      <li><b>Always check double XP</b> (Welcome window or the countdown) before a long skilling session. Weekends are 2x.</li>
      <li>Use <code>::drops</code> before farming a boss so you know what you're hunting.</li>
      <li>Put your hatchet and pickaxe on the <b>tool belt</b> to free up inventory space.</li>
      <li>Leave the <b>AFK tree</b> running when you step away. Free candy and lottery boxes.</li>
      <li>Don't Quick Sell rares. Check the Trading Post market history first.</li>
      <li>The Wilderness is dangerous: you lose items there. Everywhere else, and in raids, deaths are safe.</li>
    </ul>
  </div>
  <div class="card">
    <h3>Known issues (being worked on)</h3>
    <ul>
      <li><b>Quests</b> may not finish properly yet. Don't count on quest rewards for now.</li>
      <li>The <b>Completionist cape</b> stand isn't in the world yet.</li>
      <li>A few items have a blank or wrong inventory picture (Divine spirit shield, fire cape icon).</li>
      <li>A handful of slayer tasks have no teleport yet.</li>
    </ul>
    <p>Found a bug? Press the round <b>!</b> button (or <b>Report a bug</b> in the Welcome window) and fill in the form. You get <b>1M coins</b> when it's fixed. Check <b>My reports</b> to see how it's going.</p>
  </div>
</section>
`;
