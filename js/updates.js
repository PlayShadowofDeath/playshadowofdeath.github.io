// =====================================================================
//  NEW UPDATES (#/updates): the big player-facing changes, newest first.
//  Same format as "Shadow of Death - Patch Notes.html": add a new
//  <div class="update"> at the TOP for each update. Tags: new, changed,
//  fixed, removed. Owner tools and Server Manager things don't go here
//  (they go in the owner-only patch notes).
// =====================================================================
window.UPDATES_HTML = `
<div class="update">
  <h2>A new Profile page</h2>
  <div class="date">January 2, 2027</div>
  <!-- launcher: A new Profile page, with portraits and backgrounds you pick yourself. -->
  <section>
    <ul>
      <li><span class="tag changed">CHANGED</span> <b>Your Profile has a new look.</b> A banner with your portrait, your levels and play time, your progress, top boss kills and best drop. Open the Menu Hub, then My Account, then Profile. (Crimson Gold style.) Restart your game to get it.</li>
      <li><span class="tag new">NEW</span> <b>Customize your profile.</b> Pick from four new portraits and four backgrounds, and other players see your choice when they view your profile. The portrait is also the picture by your name.</li>
    </ul>
  </section>
</div>
<div class="update">
  <h2>A new Shops menu</h2>
  <div class="date">January 2, 2027</div>
  <!-- launcher: A new Shops menu with a painting for every shop. -->
  <section>
    <ul>
      <li><span class="tag changed">CHANGED</span> <b>Every shop now has its own painting.</b> Open the Menu Hub, then Shops &amp; Money, then Shops, or type <code>::shops</code>. The tabs now run along the top. Same shops, same prices. (Crimson Gold style.) Restart your game to get it.</li>
    </ul>
  </section>
</div>
<div class="update">
  <h2>New minimap, task windows and Elite Slayer</h2>
  <div class="date">December 27, 2026</div>
  <!-- launcher: A new minimap, painted task windows and an Elite Slayer window. -->
  <section>
    <ul>
      <li><span class="tag new">NEW</span> <b>Elite Slayer has its own window.</b> Open it from the Menu Hub or type <code>::eliteslayer</code>. See your Elite task, your level from 99 to 120, what you unlock next and your points, with a button for everything the Elite Slayer Master does.</li>
      <li><span class="tag changed">CHANGED</span> <b>Normal and Elite tasks are kept apart.</b> Slayer Task shows normal tasks and Elite Slayer shows Elite ones. You can still have one task at a time.</li>
      <li><span class="tag changed">CHANGED</span> <b>New look for Login Streak, Slayer Task, Reaper Task and the Quest Journal.</b> Painted banners, reward pictures, progress bars and a picture for every quest. (Crimson Gold style.)</li>
      <li><span class="tag changed">CHANGED</span> <b>New look for Daily Tasks and Skilling Contracts.</b> A painted picture for each daily task and a picture card for each contract. A contract you have taken shows how many items you have and what you have been paid so far. Same tasks and rewards as before. (Crimson Gold style.)</li>
      <li><span class="tag new">NEW</span> <b>Upgrade workbench guide.</b> Type <code>::upgrades</code>, or click Where to get on the workbench. It shows what each upgrade needs, how many you have and where to get the rest.</li>
      <li><span class="tag new">NEW</span> <b>The minimap has a new look.</b> New gold and red buttons, and a bright line under Run or Prayer when it is switched on. The time button shows a sun by day and a moon by night. (Crimson Gold style.)</li>
      <li><span class="tag new">NEW</span> <b>A real picture of home on the minimap.</b> In Beta HD the minimap at Shadow Home shows the island itself from above.</li>
      <li><span class="tag fixed">FIXED</span> <b>Beta HD on AMD and Intel graphics cards.</b> The game kept showing the old graphics on them.</li>
      <li><span class="tag fixed">FIXED</span> <b>Clicking the inventory, chat or minimap frame</b> no longer walks you or clicks what is behind it.</li>
      <li><span class="tag fixed">FIXED</span> <b>Your pet can be clicked again</b> when another player nearby has the same one, and Pick-up works.</li>
    </ul>
  </section>
</div>

<div class="update">
  <h2>New look for the Inbox</h2>
  <div class="date">December 27, 2026</div>
  <!-- launcher: A new look for the Inbox, with a picture for every message. -->
  <section>
    <ul>
      <li><span class="tag new">NEW</span> <b>The Inbox has a new look.</b> Every message is now a card with its own painting, a clear title and the time it came in. World bosses such as the Pumpkin brute, Amethyst dragon and Enraged Olm have their own pictures. (Crimson Gold style.)</li>
      <li><span class="tag new">NEW</span> <b>See at a glance what was fixed.</b> Bug reports and ideas show their status next to the number, like a green Fixed or Added. New messages have a gold bar and the word NEW.</li>
      <li><span class="tag changed">CHANGED</span> <b>Long messages are never cut off.</b> The card grows to fit. A gold arrow means you can click a message, and messages you can answer say Reply.</li>
      <li><span class="tag changed">CHANGED</span> <b>Clear all is on its own under the filters.</b> It still asks before it deletes anything.</li>
    </ul>
  </section>
</div>

<div class="update">
  <h2>New login screen and lobby</h2>
  <div class="date">December 27, 2026</div>
  <!-- launcher: A new login screen and lobby, with Discord and Website buttons. -->
  <section>
    <ul>
      <li><span class="tag new">NEW</span> <b>New login screen and lobby.</b> A painted scene with the hooded knight and the red moon, a new logo, and clearer boxes, cards and pictures.</li>
      <li><span class="tag new">NEW</span> <b>Discord and Website buttons</b> on the login screen and in the lobby.</li>
      <li><span class="tag new">NEW</span> <b>Back to login from the lobby</b> with the button or the Esc key.</li>
      <li><span class="tag changed">CHANGED</span> Saved accounts show a picture and the first letter of the name. Click one to log in, as before.</li>
      <li><span class="tag new">NEW</span> <b>New teleport ball at home</b> in Beta HD: a round, polished stone with sharp glowing cracks.</li>
    </ul>
  </section>
</div>

<div class="update">
  <h2>Beta HD: brand-new graphics</h2>
  <div class="date">December 26, 2026</div>
  <!-- launcher: Try the brand-new graphics: Settings, Display, Beta HD. -->
  <section>
    <ul>
      <li><span class="tag new">NEW</span> <b>Beta HD: brand-new graphics.</b> New light and shadows, water, grass, beaches, trees, stone and buildings, with new models for many things in the world. It is a test, so it is <b>off until you turn it on</b>. Windows PCs only.</li>
      <li><span class="tag new">NEW</span> <b>Turn it on in Settings, Display.</b> Press F1, then Settings &gt; Display &gt; Beta HD. Close the game and open it again. The first time it downloads about 100 MB. You don't need to install anything.</li>
      <li><span class="tag new">NEW</span> <b>F9 switches</b> between the new graphics and the old HD look while you play. <b>Shift + F9</b> turns a lighter setting for slower PCs on or off.</li>
      <li><span class="tag new">NEW</span> Turn Beta HD off in the same place and reopen the game to get your old graphics back. If it can't start on your PC, it turns itself off and the normal game opens.</li>
      <li><span class="tag new">NEW</span> Seeing something odd? Press the ! button and send a report. Tell us which graphics card you have if you know it.</li>
      <li><span class="tag fixed">FIXED</span> <b>Picking flax, wheat, potatoes, cabbages and onions</b> with full bags now tells you your bags are full.</li>
    </ul>
  </section>
</div>

<div class="update">
  <h2>Painted Menu Hub and tidier screen</h2>
  <div class="date">December 26, 2026</div>
  <!-- launcher: The Menu Hub has painted pictures on every page. -->
  <section>
    <ul>
      <li><span class="tag new">NEW</span> <b>The Menu Hub has painted pictures on every page.</b> Teleports, Tasks, Shops &amp; Money, My Account, Donator, Fun &amp; Events and Help now show a painting for each button, on bigger cards that are easier to read. Every button still does the same thing. (Crimson Gold style.)</li>
      <li><span class="tag new">NEW</span> The 16 buttons above your inventory (combat, skills, quests, prayer and so on) have new painted icons. (Crimson Gold style.)</li>
      <li><span class="tag fixed">FIXED</span> The chat, map and inventory now sit right against the edges of the window and line up with each other. Shift + drag still moves them, and they snap to an edge when dropped close to it.</li>
      <li><span class="tag fixed">FIXED</span> <b>Bank:</b> the first row of every tab after the first was a little too far left and got cut off. It now lines up, and the tab names show whole.</li>
    </ul>
  </section>
</div>

<div class="update">
  <h2>Smoother HD sky</h2>
  <div class="date">December 26, 2026</div>
  <!-- launcher: HD graphics run much smoother: the sky is all new. -->
  <section>
    <ul>
      <li><span class="tag changed">CHANGED</span> <b>HD graphics run a lot smoother.</b> The day and night sky is now drawn by your graphics card. On our test PC the game went from about 15 frames a second to about 45. Turn HD on or off with <code>::hd</code>, then close and reopen the game.</li>
      <li><span class="tag fixed">FIXED</span> The HD sky no longer slides around or looks painted over the land when you turn the camera.</li>
      <li><span class="tag fixed">FIXED</span> Some areas had a pale glow along the horizon on HD nights. They now fade into a dark night haze.</li>
      <li><span class="tag fixed">FIXED</span> <b>HD torches no longer wash things out.</b> The crystal chest at the old home glowed solid white; now it is solid blue crystal, and you can see its panels, lock and shining edges. White stone tables and walls near torches keep their detail too, day and night.</li>
    </ul>
  </section>
</div>

<div class="update">
  <h2>Crimson Gold: a new look for everything</h2>
  <div class="date">December 25, 2026</div>
  <!-- launcher: New look: Crimson Gold. Pick it in Menu Hub, Settings, UI. -->
  <section>
    <ul>
      <li><span class="tag new">NEW</span> <b>Crimson Gold</b>: a new look for the whole screen, in dark crimson with gold edges and new lettering. It covers the Menu Hub and every window opened from it, the map, health and prayer strip, inventory and tabs, chat, hotbars, bank, shops, talk boxes, pop-ups and right-click menus.</li>
      <li><span class="tag new">NEW</span> <b>Pick a style</b> in Menu Hub &gt; Settings &gt; <b>UI</b>: <b>Classic</b>, <b>Blood Art</b> or <b>Crimson Gold</b>. One click changes everything together, and each part (hub, minimap, chat, inventory, hotbars, name box) can still be switched off by itself.</li>
      <li><span class="tag changed">CHANGED</span> <b>Crimson Gold is now the normal look for everyone.</b> Your game switches to it once after this update. Want the old look? Pick <b>Classic</b> or <b>Blood Art</b> and it stays.</li>
      <li><span class="tag new">NEW</span> <b>Name box</b> (Crimson Gold): your name, level, health and prayer points at the top left.</li>
      <li><span class="tag changed">CHANGED</span> Crimson Gold <b>bank</b>: every item has its own square, and the tabs, buttons and frame match.</li>
      <li><span class="tag changed">CHANGED</span> Crimson Gold <b>Grand Exchange</b>, player trading, equipment bonuses, price checker, items kept on death, bank PIN and quest finished windows use the new panels and buttons.</li>
      <li><span class="tag changed">CHANGED</span> The <b>&lt; Hub</b> button now has a real drawn arrow.</li>
    </ul>
  </section>
</div>

<div class="update">
  <h2>Wave counter for the Fight Caves and Kiln</h2>
  <div class="date">December 23, 2026</div>
  <!-- launcher: Wave counter and countdown in the Fight Caves and Kiln. -->
  <section>
    <ul>
      <li><span class="tag fixed">FIXED</span> <b>Snow imp hunt</b>: all 10 imps are now on the home island, so everyone can finish it. Catches you already have still count.</li>
      <li><span class="tag new">NEW</span> A snow imp you have caught <b>disappears for you</b>, so any imp you see is one you still need.</li>
      <li><span class="tag changed">CHANGED</span> Santa gives a <b>hint about one imp every 12 hours</b>.</li>
      <li><span class="tag new">NEW</span> A box at the top of the screen shows <b>which wave you are on</b> and how many monsters are left, in the Fight Caves and Fight Kiln.</li>
      <li><span class="tag changed">CHANGED</span> The Fight Caves give you a <b>5 second countdown</b> before each wave.</li>
      <li><span class="tag new">COMING SOON</span> <b>The Inferno</b>: new waves, TzKal-Zuk and the Infernal cape, in testing now.</li>
    </ul>
  </section>
</div>

<div class="update">
  <h2>Easier-to-read hub windows</h2>
  <div class="date">December 21, 2026</div>
  <!-- launcher: The hub windows are easier to read. -->
  <section>
    <ul>
      <li><span class="tag new">NEW</span> <b>Last teleport</b>: Menu Hub > Teleports > Last Teleport takes you back to where you last teleported.</li>
      <li><span class="tag fixed">FIXED</span> The <b>Pick your Slayer task</b> window now matches the other hub windows, with the Blood skin on or off.</li>
      <li><span class="tag new">NEW</span> The <b>quest box</b> has a new look: a slim red border with the Blood skin, your hub colour with a soft glow without it, a progress bar for quest steps, tick boxes for the items you carry, and small buttons to shrink or hide it.</li>
      <li><span class="tag fixed">FIXED</span> Item pictures no longer cover the names on short Menu Hub tiles.</li>
      <li><span class="tag fixed">FIXED</span> Slanted doors and gates open again, including the Wizards' Tower ground floor door during Imp Catcher.</li>
      <li><span class="tag new">NEW</span> <b>Hide everything</b>: Menu Hub > Settings > Display clears our buttons, boxes and hotbars; press Show to bring them back.</li>
      <li><span class="tag fixed">FIXED</span> The Home boxes (Double XP, World boss) no longer have text under the edge.</li>
      <li><span class="tag new">NEW</span> <b>Full screen</b> (PC): Menu Hub > Settings > Display. Covers the whole screen, taskbar included, without changing your resolution.</li>
      <li><span class="tag changed">CHANGED</span> <b>Teleport Manager</b>: the grey buttons now match the red buttons on the other hub windows.</li>
      <li><span class="tag changed">CHANGED</span> <b>Features, New Player Guide and Money Guide</b> now look like the Quest Journal: a list on the left and a page on the right.</li>
      <li><span class="tag changed">CHANGED</span> <b>Login Streak</b> is now a 30-day calendar with one big Claim button.</li>
      <li><span class="tag changed">CHANGED</span> <b>Slayer Task and Reaper Task</b>: the text sits neatly inside the boxes and is easier to read.</li>
      <li><span class="tag fixed">FIXED</span> Hub windows always have a <b>&lt; Hub</b> button, including the Money Guide.</li>
      <li><span class="tag new">NEW</span> The Money Guide now lists the <b>AFK tree</b>.</li>
    </ul>
  </section>
</div>

<div class="update">
  <h2>Quest Shop and Gertrude's Cat</h2>
  <div class="date">December 21, 2026</div>
  <!-- launcher: A shop for quest supplies, and the cows give milk again. -->
  <section>
    <ul>
      <li><span class="tag changed">CHANGED</span> <b>TokHaar-Kal Exchange</b>: the choices now say melee, magic and ranged.</li>
      <li><span class="tag changed">CHANGED</span> <b>Settings</b>: switch rows in the Blood style instead of tiles. The category buttons are the same.</li>
      <li><span class="tag new">NEW</span> <b>Order your teleport favourites</b>: on the Favourites tab, press Change order, click places in the order you want, then Done.</li>
      <li><span class="tag fixed">FIXED</span> <b>Settings tiles and What&#39;s New</b>: the Settings pages use the same textured tiles as Home with the Blood skin, and What&#39;s New no longer lags.</li>
      <li><span class="tag fixed">FIXED</span> <b>Boxes give working items</b>: crystals, the Smouldering stone, Kraken tentacle and Dragon hunter crossbow from boxes and caskets are now the real ones. Cerberus and Kraken collection logs count boss drops.</li>
      <li><span class="tag changed">CHANGED</span> <b>Keys and boxes have real prices</b>: crystal and muddy keys, key halves, mystery boxes, the toxic bow kit and the rainbow dye were worth only a few coins.</li>
      <li><span class="tag fixed">FIXED</span> <b>High Alch amount</b>: the item info message now shows what High Alchemy really pays.</li>
      <li><span class="tag changed">CHANGED</span> <b>Death Shop food</b>: sharks now cost 2,000 and dark crabs 2,500, so they can no longer be bought and sold back for a profit.</li>
      <li><span class="tag fixed">FIXED</span> <b>Light mystic set</b>: it now gives the robe top instead of a second robe bottom.</li>
      <li><span class="tag fixed">FIXED</span> <b>All other armour and set boxes</b> (32 of them, from Bronze to Third-age) were priced at 60 to 150 coins. Each is now worth the same as the pieces inside.</li>
      <li><span class="tag fixed">FIXED</span> <b>Barrows set boxes</b> were priced at 60 coins. Each is now worth the same as its four pieces together (12,800,000 to 16,000,000).</li>
      <li><span class="tag new">NEW</span> <b>Quest cape</b>: finish every working quest, then buy the cape and hood in the Quest Shop (::shops, Supplies). If a new quest is added it goes back to your bag or bank until you finish that one.</li>
      <li><span class="tag fixed">FIXED</span> <b>Ernest the Chicken</b> now gives its reward: 1 quest point, 10,000,000 coins and 2 Squeal of Fortune spins. A second player can also finish it now.</li>
      <li><span class="tag new">NEW</span> <b>Gertrude's Cat</b>: once the quest is done, its page in the Quest Journal shows how to turn your cat into a Hell Cat.</li>
      <li><span class="tag fixed">FIXED</span> <b>Gertrude's Cat</b>: a grown cat can chase hell-rats again (right-click > Interact-with > Chase-vermin), so you can get the hell cat.</li>
      <li><span class="tag fixed">FIXED</span> <b>Dwarf Cannon</b>: talking to Nulodion now gives you the mould and notes instead of opening a shop, so the quest can be finished. Right-click and Trade for the shop.</li>
      <li><span class="tag changed">CHANGED</span> <b>Dwarf Cannon</b>: you now need to finish the Dwarf Cannon quest before you can buy cannon parts or set a cannon up.</li>
      <li><span class="tag fixed">FIXED</span> <b>What's New</b>: the scrollbar beside the update you are reading now moves as you scroll, and you can click it to jump.</li>
      <li><span class="tag fixed">FIXED</span> <b>Ernest the Chicken</b>: a lost fish food, poison, small key or rubber tube can be got again, so the quest can't get stuck.</li>
      <li><span class="tag fixed">FIXED</span> <b>Restless Ghost</b>: the quest tracker now sends you to the right place for the skull (the skull rock in Lumbridge Swamp), and getting a new amulet from Father Urhney no longer undoes your progress.</li>
      <li><span class="tag changed">CHANGED</span> <b>The on-screen boxes hide while your bank is open</b> (area name, quest and Soulblade tracker, snow imp tracker, timers) and come back where they were when you close it.</li>
      <li><span class="tag fixed">FIXED</span> <b>Squeal of Fortune spin count</b>: with more than 31 daily spins saved up, the window didn't count them, so the number seemed stuck. It now shows your real total.</li>
      <li><span class="tag new">NEW</span> <b>Quest Shop</b> (::shops, Supplies tab): doogle leaves, raw sardines and empty buckets for Gertrude's Cat.</li>
      <li><span class="tag fixed">FIXED</span> <b>Dairy cows can be milked by anyone</b> with an empty bucket, not only during Cook's Assistant, so Gertrude's Cat can be finished.</li>
    </ul>
  </section>
</div>

<div class="update">
  <h2>The Soulblade: quest, paths and awakening</h2>
  <div class="date">December 20, 2026</div>
  <!-- launcher: A quest, a sword that grows with you and a captain who never wanted to leave. -->
  <section>
    <ul>
      <li><span class="tag new">NEW</span> A new quest, <b>Soul of the Shadow Knight</b>, gives you the Soulblade. Talk to Captain Vaelor on the home island (combat level 70). Find four soul fragments, fill them with kills, then face the Shadow of Vaelor and choose his fate. A Soul Journal shows your next step.</li>
      <li><span class="tag new">NEW</span> The sword grows to soul level 10 and heals you on every hit. At levels 3, 6 and 9 you pick <b>paths</b> (Hungry or Furious, Hunter or Giant-slayer, Reaper or Guardian) and they all stack.</li>
      <li><span class="tag new">NEW</span> <b>Soul Rend</b>, a special attack from soul level 5, and an <b>awakening</b> at level 10 with +10% attack and strength.</li>
      <li><span class="tag new">NEW</span> Beat the Shadow of Vaelor on hard mode for a glowing aura on your blade.</li>
      <li><span class="tag new">NEW</span> A <b>Quest Journal</b> (F1 then Quests): it shows your next step for each quest and teleports you there.</li>
      <li><span class="tag new">NEW</span> <b>Track any quest</b> from the journal: a box on screen keeps your next step in view.</li>
      <li><span class="tag fixed">FIXED</span> Quests now give the rewards they list, and show which step you are on. Finishing Threat of Kharzard adds 100,000 coins to every Crystal Chest.</li>
      <li><span class="tag new">NEW</span> <b>Gertrude's Cat gives you a kitten</b>. Grow it, catch 10 hell-rats, and it becomes a hell cat.</li>
      <li><span class="tag changed">CHANGED</span> <b>What's New has a cleaner layout</b>: pick an update on the left and read it on the right.</li>
      <li><span class="tag new">NEW</span> <b>See your cat grow</b>: the box on screen shows the percent grown and minutes left. Hungry cats no longer run away.</li>
      <li><span class="tag changed">CHANGED</span> <b>A new Teleport panel</b>: search, more favourites, recent places and a Pets tab that takes you to each pet's boss.</li>
      <li><span class="tag fixed">FIXED</span> Several old quests that could not be finished now can be, including Cook's Assistant, Imp Catcher, Lost City and Restless Ghost.</li>
    </ul>
  </section>
</div>

<div class="update">
  <h2>Drop parties: a real balloon rain</h2>
  <div class="date">December 16, 2026</div>
  <section>
    <ul>
      <li><span class="tag changed">CHANGED</span> Drop parties work like the Falador ones: balloons keep raining for the whole party (2 to 10 minutes, longer with more loot). Some hold loot, most are empty, and stacks are split across several balloons.</li>
      <li><span class="tag fixed">FIXED</span> Loot is no longer dumped on the floor. A loot balloon nobody bursts comes down again later; anything still unclaimed 5 minutes after the end goes back in the chest.</li>
      <li><span class="tag fixed">FIXED</span> Balloons no longer drop outside the Party Room walls.</li>
      <li><span class="tag new">NEW</span> A bar at the top of the screen shows how much of the drop party is left.</li>
      <li><span class="tag fixed">FIXED</span> The party chest window lists what is waiting and what is still being dropped.</li>
      <li><span class="tag new">NEW</span> Lucky bond chest: right-click <b>Check drops</b> to see the chance of each bond.</li>
    </ul>
  </section>
</div>

<div class="update">
  <h2>Day and night menu, darker nights</h2>
  <div class="date">December 16, 2026</div>
  <section>
    <ul>
      <li><span class="tag new">NEW</span> HD: right-click the sun/moon button by the minimap to pick <b>Auto, Day or Night</b>.</li>
      <li><span class="tag changed">CHANGED</span> HD: night is much darker away from the new home areas, so bright rooms no longer look like daytime.</li>
    </ul>
  </section>
</div>

<div class="update">
  <h2>Neater Help tiles and less glare in HD</h2>
  <div class="date">December 16, 2026</div>
  <section>
    <ul>
      <li><span class="tag fixed">FIXED</span> Menu Hub tiles: a long line of small text now wraps onto a second line instead of spilling out of the tile.</li>
      <li><span class="tag fixed">FIXED</span> The Features and Suggest an Idea tiles have pictures now.</li>
      <li><span class="tag changed">CHANGED</span> HD: less glow on bright floors, and the brightest colours are toned down so white rooms keep their detail.</li>
    </ul>
  </section>
</div>

<div class="update">
  <h2>Every boss pet can be got, and new guides</h2>
  <div class="date">December 14, 2026</div>
  <section>
    <ul>
      <li><span class="tag fixed">FIXED</span> Many boss pets could never drop (Nex, Zulrah, Vorkath, Kraken, Hydra, the group bosses and more). They can now.</li>
      <li><span class="tag new">NEW</span> More Bosses teleports, so every boss with a pet is easy to reach (F1 &gt; Teleports &gt; Bosses).</li>
      <li><span class="tag new">NEW</span> The Bloodied Dragon can now be fought, and drops its pet.</li>
      <li><span class="tag new">NEW</span> New Guides on the website: capes and defenders, boxes and key chests, every shop, Slayer and Elite Slayer, every pet, and how to get bonds free.</li>
    </ul>
  </section>
</div>

<div class="update">
  <h2>New guides</h2>
  <div class="date">December 14, 2026</div>
  <section id="new-guides">
    <h3><span class="icon">&#128214;</span>Guides for new players, money and drops</h3>
    <ul>
      <li><span class="tag new">NEW</span> The website's New Guides page (under More) now has New player guides: game modes, your starter kit, your first hour and a map of home.</li>
      <li><span class="tag new">NEW</span> A Money making guide: daily money, bosses, slayer, skilling prices and thieving stalls.</li>
      <li><span class="tag new">NEW</span> Boss drop guides with the chance of every rare item, raid chests included.</li>
      <li><span class="tag new">NEW</span> The same guides are in the guides channel on Discord.</li>
    </ul>
  </section>
</div>
<div class="update">
  <h2>Raid guides</h2>
  <div class="date">December 13, 2026</div>
  <section id="raid-guides">
    <h3><span class="icon">&#128214;</span>Guides for both raids</h3>
    <ul>
      <li><span class="tag new">NEW</span> A Raid Guides page on the website (under More): what to wear, inventory, prayers and every room for the Theatre of Blood and Chambers of Xeric.</li>
      <li><span class="tag new">NEW</span> The same guides are in the guides channel on Discord.</li>
    </ul>
  </section>
</div>
<div class="update">
  <h2>Chambers of Xeric: the full raid</h2>
  <div class="date">December 13, 2026</div>
  <section id="cox-full">
    <h3><span class="icon">&#128142;</span>Eight rooms before the Olm</h3>
    <ul>
      <li><span class="tag new">NEW</span> Tekton, the Shamans, the Vanguards, Vespula, Vasa, the Muttadile, the Mystics and the Ice demon now stand before the Great Olm.</li>
      <li><span class="tag new">NEW</span> Choose Full raid or Boss only. A full raid has 3x the chance of a rare item and the pet, here and in the Theatre of Blood.</li>
    </ul>
  </section>
</div>
<div class="update">
  <h2>Theatre of Blood: the full raid</h2>
  <div class="date">December 13, 2026</div>
  <section id="tob-full">
    <h3><span class="icon">&#129656;</span>Five rooms before Verzik</h3>
    <ul>
      <li><span class="tag new">NEW</span> The Maiden, Pestilent Bloat, the Nylocas, Sotetseg and Xarpus now stand before Verzik. Each room gives supplies and a small drop.</li>
      <li><span class="tag new">NEW</span> Choose Full raid or Boss only (straight to Verzik), on Normal or Easy. A full raid has 3x the chance of a rare item.</li>
    </ul>
  </section>
</div>
<div class="update">
  <h2>Scythe of vitur charges</h2>
  <div class="date">December 13, 2026</div>
  <section id="scythe-charges">
    <h3><span class="icon">&#129656;</span>Feed it blood</h3>
    <ul>
      <li><span class="tag new">NEW</span> Charge the Scythe with vials of blood and blood runes. While charged it heals you for half the damage you deal to monsters.</li>
      <li><span class="tag new">NEW</span> It now hits every enemy next to your target three times. Hover over it to see your charges.</li>
    </ul>
  </section>
</div>
<div class="update">
  <h2>Theatre of Blood: the Maiden</h2>
  <div class="date">December 13, 2026</div>
  <section id="tob-maiden">
    <h3><span class="icon">&#129656;</span>A new first room</h3>
    <ul>
      <li><span class="tag new">NEW</span> The Maiden of Sugadinti now stands before Verzik. Move off her blood and kill the Nylocas before they reach her.</li>
      <li><span class="tag new">NEW</span> Beating her gives supplies and a small drop. The big chest is still after Verzik.</li>
    </ul>
  </section>
</div>
<div class="update">
  <h2>Cape gamble</h2>
  <div class="date">December 13, 2026</div>
  <section id="cape-gamble">
    <h3><span class="icon">&#127922;</span>Gamble your cape for a pet</h3>
    <ul>
      <li><span class="tag new">NEW</span> Use a Fire cape on TzHaar-Mej-Jal by the Fight Caves for a 1 in 200 chance at a baby Jad, or an Infernal cape for a 1 in 100 chance at a Zuk pet. The cape is gone either way.</li>
      <li><span class="tag changed">CHANGED</span> Shops no longer sell the Fire cape or TokHaar-Kal. Earn them from Jad and the Fight Kiln.</li>
    </ul>
  </section>
</div>
<div class="update">
  <h2>Fight Kiln fix</h2>
  <div class="date">December 13, 2026</div>
  <section id="kiln-fix">
    <h3><span class="icon">&#128293;</span>Fight Kiln</h3>
    <ul>
      <li><span class="tag fixed">FIXED</span> With the start-at-wave-10 donator perk, the Kiln kept repeating wave 10 and could not be finished. It now carries on to wave 11 and beyond.</li>
    </ul>
  </section>
</div>
<div class="update">
  <h2>YouTube songs on profiles</h2>
  <div class="date">December 13, 2026</div>
  <section id="profile-youtube">
    <h3><span class="icon">&#127925;</span>Whole songs on your profile</h3>
    <ul>
      <li><span class="tag new">NEW</span> Add YouTube links to your profile music (<a href="#/settings">Settings</a>, Music). They play the whole song without signing in.</li>
      <li><span class="tag changed">CHANGED</span> Spotify only plays a preview to people who aren't signed in to Spotify.</li>
    </ul>
  </section>
</div>

<div class="update">
  <h2>Tidier Menu Hub</h2>
  <div class="date">December 13, 2026</div>
  <section id="hub-wrap">
    <h3><span class="icon">&#128196;</span>Easier to read</h3>
    <ul>
      <li><span class="tag fixed">FIXED</span> Long lines in Menu Hub lists now wrap onto a second line instead of being cut off.</li>
    </ul>
  </section>
</div>

<div class="update">
  <h2>Boss events</h2>
  <div class="date">December 13, 2026</div>
  <section id="boss-events">
    <h3><span class="icon">&#9760;</span>Fight in waves for prizes</h3>
    <ul>
      <li><span class="tag new">NEW</span> When a boss event starts, a pop-up asks if you want to teleport there (or type <b>::bossevent</b>).</li>
      <li><span class="tag new">NEW</span> Beat every wave to win prizes. The lights go out between waves. You keep your items if you die.</li>
      <li><span class="tag new">NEW</span> Each event has its own name, and chat counts down to the start.</li>
    </ul>
  </section>
</div>

<div class="update">
  <h2>Achievements and Discord price check</h2>
  <div class="date">December 13, 2026</div>
  <section id="milestones">
    <h3><span class="icon">&#127942;</span>New goals to chase</h3>
    <ul>
      <li><span class="tag new">NEW</span> <b>Achievements</b> in the Menu Hub (My Account): progress bars and coin rewards for levels, bosses, Slayer, raids and more.</li>
      <li><span class="tag new">NEW</span> Type <b>/price</b> in Discord to see what an item is worth and where to get it.</li>
      <li><span class="tag new">NEW</span> The Blood skin has a new 3D frame: raised tiles, tabs and buttons.</li>
    </ul>
  </section>
</div>

<div class="update">
  <h2>Item lookup, roadmap and voting</h2>
  <div class="date">December 13, 2026</div>
  <section id="web-lookup">
    <h3><span class="icon">&#128506;</span>New on the website</h3>
    <ul>
      <li><span class="tag new">NEW</span> <a href="#/items">Item lookup</a>: search an item to see what drops it, which shop sells it and what it is worth.</li>
      <li><span class="tag new">NEW</span> <a href="#/roadmap">Roadmap</a>: everything added week by week.</li>
      <li><span class="tag new">NEW</span> <a href="#/vote">Vote</a> on what gets built next, on the website or in Discord.</li>
      <li><span class="tag new">NEW</span> A weekly top players post in Discord.</li>
      <li><span class="tag new">NEW</span> Add your Spotify playlists, albums and songs to your profile (<a href="#/settings">Settings</a>, Music).</li>
      <li><span class="tag new">NEW</span> Give your profile page its own background: one of our pictures or your own.</li>
      <li><span class="tag new">NEW</span> A <a href="#/halloffame">Hall of Fame</a> with each month’s top players and drops.</li>
      <li><span class="tag new">NEW</span> See how many are in game from the top of any page.</li>
      <li><span class="tag new">NEW</span> An <a href="#/events">Events</a> calendar with countdowns, also posted in Discord.</li>
      <li><span class="tag changed">CHANGED</span> Less used pages now sit under the <b>More</b> button.</li>
    </ul>
  </section>
</div>

<div class="update">
  <h2>Farming timers</h2>
  <div class="date">December 13, 2026</div>
  <section id="farm-timers">
    <h3><span class="icon">&#127793;</span>See how long your crops have left</h3>
    <ul>
      <li><span class="tag new">NEW</span> Rest the mouse on any farming patch to see the <b>time left</b>, or that it is Ready, Diseased or Dead. Herbs, allotments, flowers, hops, bushes, cactus, mushrooms, trees and fruit trees.</li>
      <li>Crops only grow while you are logged in, so the timer waits for you.</li>
      <li><span class="tag fixed">FIXED</span> Long messages in the Inbox and other Menu Hub lists are no longer cut off.</li>
      <li><span class="tag fixed">FIXED</span> Dismissing a familiar now removes it straight away.</li>
    </ul>
  </section>
</div>

<div class="update">
  <h2>Thieving stalls pay properly</h2>
  <div class="date">December 13, 2026</div>
  <section id="stall-loot">
    <h3><span class="icon">&#128176;</span>Steal it, then sell it to the Fence</h3>
    <ul>
      <li><span class="tag changed">CHANGED</span> The home thieving stalls now give <b>stolen goods</b>, one every steal. They don&#39;t stack.</li>
      <li><span class="tag new">NEW</span> The <b>Fence</b> stands beside the stalls and buys them: silk 5K, cake 12K, silverware 22K, talisman 32K, gem 44K, scimitar 60K. The higher the stall, the more it pays.</li>
      <li><span class="tag new">NEW</span> Only the stalls give them and only the Fence buys them.</li>
    </ul>
  </section>
</div>

<div class="update">
  <h2>Drop parties</h2>
  <div class="date">December 12, 2026</div>
  <section id="drop-party">
    <h3><span class="icon">&#127880;</span>Balloons in the Falador Party Room</h3>
    <ul>
      <li><span class="tag new">NEW</span> The <b>Falador Party Room</b> works now. Type <b>::party</b> to get there.</li>
      <li><span class="tag new">NEW</span> Open the <b>party chest</b> and put items in (Deposit, 5, 10, All or X). Once they are in they can&#39;t be taken back out.</li>
      <li><span class="tag new">NEW</span> Pull the <b>lever</b> for a Balloon Bonanza (1,000 coins): after 30 seconds, balloons fall all over the room. Click <b>Burst</b> on one: some hold an item, some are empty. What you pop is yours for a minute before anyone else can see it.</li>
      <li><span class="tag new">NEW</span> Owner drop parties: the owner can throw big parties with free prizes, announced in game and in our Discord with reminders. During an owner party only staff can add to the chest.</li>
      <li><span class="tag new">NEW</span> Balloons nobody pops burst by themselves after 2 minutes and drop for anyone.</li>
    </ul>
  </section>
</div>

<div class="update">
  <h2>Prize Wheel</h2>
  <div class="date">December 12, 2026</div>
  <section id="prize-wheel">
    <h3><span class="icon">&#127905;</span>Spin to win</h3>
    <ul>
      <li><span class="tag new">NEW</span> The <b>Prize Wheel</b>: every so often a wheel with the names of everyone online pops up and spins. Whoever it lands on wins a prize, straight into their inventory (or bank).</li>
      <li><span class="tag new">NEW</span> The spin also shows live in our Discord, in #announcements, with the winner pinged if they linked Discord.</li>
      <li><span class="tag new">NEW</span> It never gets in the way: if you're fighting, in the Wilderness or in a minigame you only get a chat line. Don't want the pop-up? Menu Hub &gt; Settings &gt; Widgets &gt; <b>Prize Wheel</b> (you can still win).</li>
    </ul>
  </section>
</div>

<div class="update">
  <h2>Discord help tickets and reports</h2>
  <div class="date">December 12, 2026</div>
  <section id="discord-tickets">
    <h3><span class="icon">&#127915;</span>Tickets</h3>
    <ul>
      <li><span class="tag new">NEW</span> In our Discord, <b>#open-a-ticket</b> has two buttons: <b>Get help</b> and <b>Report someone</b>. You don't need to link your account to use them.</li>
      <li><span class="tag new">NEW</span> Pick what it's about (Account, Bug, Donation, Other) or where it happened (<b>In game, Discord or Website</b>), fill in a short form, and you get your own <b>private ticket</b>. Only you and the staff can see it.</li>
      <li><span class="tag new">NEW</span> One open ticket at a time. When it's sorted, the ticket closes; you can <b>Reopen</b> it for a day if you still need help.</li>
    </ul>
  </section>
</div>

<div class="update">
  <h2>Link Accounts: Discord + website in one click</h2>
  <div class="date">December 12, 2026</div>
  <section id="link-accounts">
    <h3><span class="icon">&#128279;</span>Link Accounts</h3>
    <ul>
      <li><span class="tag new">NEW</span> <b>Menu Hub &gt; Home &gt; Link Accounts</b>: two big buttons, <b>Link Discord</b> and <b>Link Website</b>. One click each.</li>
      <li><span class="tag new">NEW</span> <b>Link Discord</b>: you get a 6-letter code and Discord opens. Click <b>Verify</b> in our Discord and type the code (or type <code>/link CODE</code> in any channel). Done! Your Discord name becomes your game name.</li>
      <li><span class="tag new">NEW</span> <b>Free Legendary mystery chest</b> the first time you link Discord (one per account; it waits for your next login if you're offline).</li>
      <li><span class="tag new">NEW</span> <b>Link Website</b>: the website opens already knowing who you are. Just log in or make an account and it links by itself. No code to type.</li>
      <li><span class="tag changed">CHANGED</span> Discord Verify now uses the code from the hub, so nobody can take your name.</li>
    </ul>
    <h3><span class="icon">&#127881;</span>Discord rewards</h3>
    <ul>
      <li><span class="tag new">NEW</span> <b>Discord giveaways</b>: click <b>Enter</b> on a giveaway post. If you win, the prize goes straight into your game account. Only linked players can enter.</li>
      <li><span class="tag new">NEW</span> <b>Game nights</b>: linked players who join the game-night voice channel (or react to the post) get the reward in game.</li>
      <li><span class="tag new">NEW</span> <b>Your game rank is your Discord rank</b>: donator and staff ranks become Discord roles, and change when your rank does.</li>
      <li><span class="tag new">NEW</span> Big drops, pets, 99s and maxing get posted in <b>#drops-and-achievements</b> (linked players get a ping). The bot shows how many players are online.</li>
    </ul>
  </section>
</div>

<div class="update">
  <h2>HD donator rank icons</h2>
  <div class="date">December 12, 2026</div>
  <section id="hd-rank-icons">
    <h3><span class="icon">&#128128;</span>Rank icons</h3>
    <ul>
      <li><span class="tag changed">CHANGED</span> <b>Donator rank icons are now HD</b>: every rank (Lost Soul to Oblivion) uses the same art as the website's Donate page, in place of the old blocky pixel icons. You see them in chat, in <code>::yell</code> and in the Donator Panel rank table.</li>
      <li><span class="tag new">NEW</span> Bigger HD rank pictures in the Menu Hub: the <b>Donation Guide</b> Ranks list, the <b>Profile</b> "Donator rank" row and the <b>Donator Panel</b> tile (it shows your own rank).</li>
      <li><span class="tag changed">CHANGED</span> Forum donator badges on the website use small, sharp copies of the same art, so pages load faster.</li>
      <li><span class="tag changed">CHANGED</span> <b>Donation Guide pictures</b>: every row now shows the real item it is about. Each perk has its own potion, box or item (Prayer potion, Super antifire, Legendary chest, Reaper's Elixir and so on), Raids show the Twisted bow, and your progress row shows your own rank.</li>
      <li><span class="tag changed">CHANGED</span> <b>Donator Panel pictures</b>: <code>::donator</code> (both the normal panel and the Death, Eternal and Oblivion Edition) now shows the real item beside every perk, command and button: the Elite box or Legendary chest on the daily claim button, the scythe on Death Zone, the slayer helmet on Pick a Slayer task, your rank icon on Rank progress, and so on. Lines are a little taller to fit them.</li>
    </ul>
  </section>
</div>

<div class="update">
  <h2>The Shadow of Death Discord</h2>
  <div class="date">December 12, 2026</div>
  <section id="discord-server">
    <h3><span class="icon">&#128172;</span>Join us</h3>
    <ul>
      <li><span class="tag new">NEW</span> The official <b>Discord</b> is open: <a href="https://discord.gg/NMSgZaPEKT">discord.gg/NMSgZaPEKT</a>. News, patch notes, events, suggestions, bug reports and help.</li>
      <li><span class="tag new">NEW</span> <b>Verify with your in-game name:</b> new members click <b>Verify</b> in #verify and type their in-game username. Their server name becomes their game name and the rest of the server opens. The game server has to be online.</li>
      <li><span class="tag new">NEW</span> Everyone on the Discord shows their <b>in-game name</b>, and players can't change it, so you always know who is who.</li>
      <li><span class="tag new">NEW</span> <b>#ranks</b> shows every donator rank with its in-game icon and perks.</li>
      <li><span class="tag new">NEW</span> A <b>Discord</b> button at the top of the website, a Join the Discord card on the Play page, and <code>::discord</code> in game now opens the invite.</li>
    </ul>
  </section>
</div>


<div class="update">
  <h2>Prayer, Magic, Ranged and Firemaking check-up</h2>
  <div class="date">December 11, 2026</div>
  <section id="skill-checkup-5">
    <h3><span class="icon">&#10013;</span>Prayer and Magic</h3>
    <ul>
      <li><span class="tag fixed">FIXED</span> <b>Drake bones</b> and <b>hydra bones</b> had each other's xp (burying and on an altar). Drake bones give 80, hydra bones 110.</li>
      <li><span class="tag new">NEW</span> <b>Lava dragon bones</b> can be buried (85 xp) and <b>ancient bones</b> can be offered on an altar (180 xp).</li>
      <li><span class="tag fixed">FIXED</span> <b>Varrock Teleport</b> gives 35 Magic xp (was 19).</li>
      <li><span class="tag new">NEW</span> The <b>Runes</b> shop sells body runes.</li>
    </ul>
    <h3><span class="icon">&#127993;</span>Ranged and Firemaking</h3>
    <ul>
      <li><span class="tag new">NEW</span> The <b>Crossbows &amp; Bolts</b> shop sells bronze and iron crossbows for low levels.</li>
      
    </ul>
  </section>
</div>


<div class="update">
  <h2>Farming, Hunter, Woodcutting, Thieving, Agility and Construction check-up</h2>
  <div class="date">December 11, 2026</div>
  <section id="skill-checkup-4">
    <h3><span class="icon">&#127793;</span>Farming</h3>
    <ul>
      <li><span class="tag new">NEW</span> The <b>General Seeds</b> farming shop also sells ranarr (30K), snapdragon (40K), torstol (60K) and fellstalk seeds, cactus, belladonna and morchella seeds, and every bush seed. Patch levels and xp were already right.</li>
    </ul>
    <h3><span class="icon">&#129419;</span>Hunter</h3>
    <ul>
      <li><span class="tag fixed">FIXED</span> <b>Pirate impling jars</b> were used up with no loot (and sometimes caused an error). Jars with no loot set up now stay closed and tell you so.</li>
    </ul>
  </section>
</div>


<div class="update">
  <h2>Summoning, Dungeoneering, Runecrafting, Fishing and Mining check-up</h2>
  <div class="date">December 11, 2026</div>
  <section id="skill-checkup-3">
    <h3><span class="icon">&#10024;</span>Summoning</h3>
    <ul>
      <li><span class="tag fixed">FIXED</span> The <b>Rune minotaur pouch</b> asked for 1,000 spirit shards. It needs 1, like the real game. The <b>Unicorn stallion pouch</b> needs Summoning 88 (was 89).</li>
      <li><span class="tag new">NEW</span> The <b>Summoning Shop</b> (::shops, Skilling) now sells the special charms at 5K each (abyssal, obsidian, talon beast and the four void charms), so void, abyssal, obsidian golem, lava titan and talon beast pouches can be made. It also sells chinchompas, yak-hide, flowers, bronze claws, thin snails, granite (5kg) and clean guam.</li>
    </ul>
    <h3><span class="icon">&#9876;</span>Dungeoneering</h3>
    <ul>
      <li><span class="tag fixed">FIXED</span> Crafting cloth or leather inside Daemonheim listed shields and orbs that don't exist in this game; picking one could give a blank item. Those now say they can't be made yet. Everything else in Dungeoneering is unchanged.</li>
    </ul>
    <h3><span class="icon">&#9670;</span>Runecrafting, Fishing and Mining</h3>
    <ul>
      <li><span class="tag new">NEW</span> The <b>Runecrafting Store</b> sells air, mind, water, earth, fire and body talismans (mind and body were nowhere before, so those altars couldn't be entered without a tiara).</li>
      <li><span class="tag fixed">FIXED</span> <b>Nature runes</b> need Runecrafting 44 (was 45).</li>
      <li><span class="tag new">NEW</span> <b>Fishing Shop</b> (::shops, Skilling): every net, rod, harpoon and lobster pot, the barbarian rod, bait, feathers and living minerals (for rocktails).</li>
      <li><span class="tag new">NEW</span> The <b>Mining</b> shop also sells a rune pickaxe.</li>
    </ul>
  </section>
</div>


<div class="update">
  <h2>Fletching, Cooking and Smithing fixes</h2>
  <div class="date">December 11, 2026</div>
  <section id="fletch-cook-smith-fixes">
    <h3><span class="icon">&#127993;</span>Fletching</h3>
    <ul>
      <li><span class="tag fixed">FIXED</span> Stringing a <b>steel crossbow</b> gave a runite crossbow (u). It gives a Steel crossbow now.</li>
      <li><span class="tag fixed">FIXED</span> <b>Iron and steel bolts</b> wanted sapphire and ruby bolts instead of the unfinished bolts. <b>Jade bolts</b> are made from blurite bolts (not unfinished ones), and cutting an <b>opal</b> gives opal bolt tips (it gave jade tips).</li>
      <li><span class="tag fixed">FIXED</span> Levels: bronze arrows and headless arrows 1 (was 15), emerald bolts 58 (was 26), mithril crossbow 54 (was 52), bronze darts 10 (was 1).</li>
      <li><span class="tag new">NEW</span> A knife on <b>teak logs</b> makes a teak stock (level 46) and on <b>mahogany logs</b> a mahogany stock (level 61). Steel and adamant crossbows could not be made before.</li>
      <li><span class="tag new">NEW</span> <b>Fletching Shop</b> (::shops, Skilling tab): knife, bow strings, crossbow strings, feathers, every log, arrowtips, dart tips, crossbow limbs and unfinished bolts (bronze to rune). Dragon tips stay drop-only.</li>
    </ul>
    <h3><span class="icon">&#127859;</span>Cooking</h3>
    <ul>
      <li><span class="tag fixed">FIXED</span> Cooking a <b>raw karambwan</b> gave karambwanji. It now makes a Cooked karambwan (level 30, 190 xp).</li>
      <li><span class="tag fixed">FIXED</span> Burning a <b>pike</b> left it raw; it gives burnt fish now. <b>Rocktail</b> needs Cooking 93 (was 92).</li>
      <li><span class="tag new">NEW</span> The <b>Cooking Store</b> (::shops, Skilling) sells raw fish from shrimp to rocktail, raw beef, raw chicken and potatoes.</li>
    </ul>
    <h3><span class="icon">&#9874;</span>Smithing</h3>
    <ul>
      <li><span class="tag new">NEW</span> The <b>Smithing</b> shop (::shops, Skilling) sells every ore (copper to runite, coal, blurite) and every bar (bronze to rune, silver, gold). The Ore box and Metal Bank work as before.</li>
    </ul>
  </section>
</div>


<div class="update">
  <h2>Crafting fixes</h2>
  <div class="date">December 11, 2026</div>
  <section id="crafting-fixes">
    <h3><span class="icon">&#128142;</span>Crafting</h3>
    <ul>
      <li><span class="tag fixed">FIXED</span> <b>Amulets and bracelets</b> had each other's levels and xp. Amulets now need 8 / 24 / 31 / 50 / 70 / 80 / 90 and give 30-165 xp; bracelets need 7 / 23 / 30 / 42 / 58 / 74 / 84 and give 25-125 xp,.</li>
      <li><span class="tag fixed">FIXED</span> Making jewellery at a furnace now needs the right <b>mould</b> (ring, necklace, amulet or bracelet). Before, you could make any of them without one.</li>
      <li><span class="tag fixed">FIXED</span> The <b>tanning</b> list showed the wrong levels for dragonhides (one place off): green 57, blue 66, red 73, black 79, royal 87.</li>
      <li><span class="tag new">NEW</span> The <b>Crafting Shop</b> (::shops, Skilling tab) now sells every Crafting supply: all four moulds, glassblowing pipe, molten glass, bucket of sand, soda ash, seaweed, clay, soft clay, gold bars, cowhide, snake hide, flax, wool, balls of wool, sinew, yak hair, limestone and uncut gems from opal to diamond. Dragonhides, dragonstones, onyx, zenyte and hydrix are still drops only, so they keep their value.</li>
    </ul>
  </section>
</div>


<div class="update">
  <h2>Herblore fixes</h2>
  <div class="date">December 11, 2026</div>
  <section id="herblore-fixes">
    <h3><span class="icon">&#9879;</span>Herblore and potions</h3>
    <ul>
      <li><span class="tag fixed">FIXED</span> <b>Combat potions</b> and <b>Magic essence</b> you make can now be drunk. The Magic essence flask and Hunter flask (1) work too.</li>
      <li><span class="tag fixed">FIXED</span> <b>Sanfew serum</b> is made the proper way: Mixture - step 1, then snake weed for Mixture - step 2, then nail beast nails. The doses carry through each step.</li>
      <li><span class="tag fixed">FIXED</span> The <b>Ranging flask</b> gives the same boost as the Ranging potion.</li>
      <li><span class="tag fixed">FIXED</span> Attack potion needs Herblore 3; Crafting potion needs 42 and gives 95 xp.</li>
      <li><span class="tag changed">CHANGED</span> <b>Unfinished potions</b> need the herb's Herblore level, like the real game (guam 3, ranarr 30, snapdragon 63, torstol 78 and so on). The full list is in the Player Guide.</li>
      <li><span class="tag fixed">FIXED</span> <b>Potion flasks</b>: use any potion on an empty potion flask, or on a flask of the same potion, to pour it in. Works for every potion that has a flask.</li>
      <li><span class="tag fixed">FIXED</span> 15 swamp tar and one herb make <b>15 tars</b>. Cleaning grimy fellstalk needs Herblore 91.</li>
      <li><span class="tag new">NEW</span> <b>Every Herblore ingredient can be bought</b>: the Herblore Shop has all the secondaries, and the new <b>Herb Shop</b> sells every grimy herb, vials, a pestle and mortar, swamp tar and coconut milk. Both are in ::shops, Skilling tab.</li>
      <li><span class="tag fixed">FIXED</span> The Crafting potion is made with Frog spawn, and the Herblore Shop sells Blamish snail slime (it was selling the finished oil).</li>

    </ul>
  </section>
</div>

<div class="update">
  <h2>Play on your phone</h2>
  <!-- updated: December 11, 2026 -->
  <!-- launcher: Shadow of Death is now on iPhone, iPad and Android - same server, same account. -->
  <div class="date">December 11, 2026</div>
  <section id="phone-version">
    <h3><span class="icon">&#128241;</span>Phone version</h3>
    <ul>
      <li><span class="tag new">NEW</span> <b>Shadow of Death on your phone</b>: same game, same server, same accounts. On your phone open <b>http://shadowofdeath.duckdns.org:43602</b> in Safari (iPhone) or Chrome (Android), then <b>Add to Home Screen</b> and play sideways. See the Player Guide, chapter 1, <b>Playing on your phone</b>.</li>
      <li><span class="tag new">NEW</span> Touch controls: tap to click, hold for the right-click menu (with extra-tall rows), drag to turn the camera, pinch to zoom, drag lists to scroll.</li>
      <li><span class="tag new">NEW</span> Big tab buttons down the right side with the game's own pictures, an <b>Esc</b> button that closes windows, a phone keyboard button, and buttons to hide the chat or the hotbars. The top buttons fold away, and hide on their own when the bank or Menu Hub is open.</li>
      <li><span class="tag new">NEW</span> Your combat and prayer/spell hotbars work by touch. The <b>+</b> button lets you add prayers and spells, move the hotbars and move the round buttons (Hub, T and the rest), and &#8634; puts them all back.</li>
      <li><span class="tag new">NEW</span> The bank fills the phone screen, small buttons are easier to hit, and the side panels sit low so the minimap stays clear.</li>
      <li><span class="tag new">NEW</span> One loading bar from start to the login box, and a banner that tells you when a newer version is ready (tap it to reload).</li>
      <li><span class="tag new">NEW</span> <b>Sound on your phone</b>: music and sound effects now play. Tap the screen once and the sound starts (phones need a tap first). Still quiet? Check the volume sliders in the game settings.</li>
      <li><span class="tag new">NEW</span> The home-screen app opens on a Shadow of Death splash screen. On iPhone, delete the old icon and add it to the Home Screen again to get it.</li>
      <li><span class="tag new">NEW</span> <b>Your screen stays awake</b> while you play, so it won't dim or lock while you skill or AFK.</li>
      <li><span class="tag new">NEW</span> On Android, your <b>battery level</b> shows in the top-left corner (iPhone doesn't allow this).</li>
      <li><span class="tag changed">CHANGED</span> <b>What's New opens by itself</b> a few seconds after you log in (on PC and phone) when there's an update you haven't read yet.</li>
      <li><span class="tag fixed">FIXED</span> The big tab buttons on the right now open the right tab every time, and tapping a hotbar no longer pops up the phone keyboard.</li>
      <li><span class="tag changed">CHANGED</span> It's new: some phones stutter for a moment now and then. Close the app fully and reopen it to get the newest version. Found a bug? Use the round <b>!</b> button.</li>
    </ul>
  </section>
</div>

<div class="update">
  <h2>Home lighting &amp; floors</h2>
  <div class="date">December 6, 2026</div>
  <section id="home-lighting">
    <h3><span class="icon">&#9728;</span>HD lighting</h3>
    <ul>
      <li><span class="tag changed">CHANGED</span> HD daytime and night lighting is softer at <b>Shadow Home, the Pens and the Death Zone</b>: no more washed-out white, and night lamps glow a warmer orange.</li>
      <li><span class="tag new">NEW</span> New stone floor tiles in the halls and darker paths between them at Home and the Pens.</li>
      <li><span class="tag fixed">FIXED</span> Clicking some floor tiles no longer shows a Look-at menu: you just walk.</li>
    </ul>
  </section>
</div>

<div class="update">
  <h2>Pens for everyone &amp; Elite Slayer button</h2>
  <div class="date">December 6, 2026</div>
  <section id="pens-everyone">
    <h3><span class="icon">&#9876;</span>Pens area</h3>
    <ul>
      <li><span class="tag new">NEW</span> <b>Pens area</b>: a new place, open to <b>everyone</b>, with the same five monster pens, the <b>Death's Contracts</b> board and the <b>Elite Slayer Master</b>. Get there from the Menu Hub (Teleports tab, <b>Pens Area</b>), the Teleport Manager (Minigames) or the portal at home. The Death Zone stays Death rank only.</li>
      <li><span class="tag new">NEW</span> Take a contract and fill a pen (or get an Elite task and fill a pen) exactly like the Death Zone. Rewards here are <b>about half</b>: monster drops, contract coins, boxes and Elite points. The Death Zone pays full.</li>
      <li><span class="tag new">NEW</span> <b>Elite Slayer</b> button in the Menu Hub next to Slayer Task (Home and Tasks tabs). Needs 99 Slayer.</li>
      <li><span class="tag changed">CHANGED</span> <b>Home map is now a real map</b>: the map (world map button at Home, the Death Zone and the Pens area) now shows the actual ground, with the real floors, walls and doors, trees, stalls, portals and water drawn where they really stand, so it follows the island (and anything built in Edit Mode). Names, your flashing dot, other players, click to walk and resize all work as before. The Pens area now has its own map too.</li>
      <li><span class="tag fixed">FIXED</span> You can now scroll the <b>Keybinds</b> window (mouse wheel and the scroll bar).</li>
    </ul>
  </section>
</div>

<div class="update">
  <h2>Cities tab and Old Home</h2>
  <div class="date">December 6, 2026</div>
  <section id="cities-tab">
    <h3><span class="icon">&#127984;</span>Teleports</h3>
    <ul>
      <li><span class="tag new">NEW</span> <b>Cities tab</b> in the Teleport Manager (T button): Home and the Old Home, with more places to come.</li>
      <li><span class="tag changed">CHANGED</span> <b>Old Home</b> is now open to everyone: type <code>::oldhome</code> or use the Cities tab.</li>
    </ul>
  </section>
</div>


<div class="update">
  <h2>HD graphics (optional)</h2>
  <!-- launcher: Turn on HD for glowing lights, better shadows and a brand new look. -->
  <div class="date">December 6, 2026</div>
  <section id="hd-graphics">
    <h3><span class="icon">&#127751;</span>HD graphics</h3>
    <ul>
      <li><span class="tag new">NEW</span> <b>HD graphics, on or off</b>: type <code>::hd</code> in the chat box, then close and reopen the game. You get a day and night sky with a golden sun and drifting clouds (a star-filled galaxy at night), richer colours, cool blue shadows, and sharper textures. Type <code>::hd</code> again to go back. It is off until you turn it on, and your normal game is unchanged. Needs a decent graphics card; Mac players do not see the HD effects yet.</li>
      <li><span class="tag new">NEW</span> <b>Shared day and night</b>: in HD everyone sees the same time. It switches between day and night (10 minutes each by default; the owner can change both lengths), with a soft dusk or dawn glow and a chat warning one minute and ten seconds before. A small sun/moon badge near the minimap shows it; its rim empties as the phase runs out and hovering it shows the exact time left. Shift + drag moves it.</li>
      <li><span class="tag new">NEW</span> <b>Options tab buttons</b>: <b>View</b> turns the free camera (::view) on or off, and <b>Time</b> picks Auto (the shared clock), always Day or always Night (the Menu Hub > Settings > Widgets tiles Always Day and Always Night do the same; both off = Auto). Your choice is remembered.</li>
    </ul>
  </section>
</div>

<div class="update">
  <h2>Realistic Grand Exchange &amp; box rewards in chat</h2>
  <!-- launcher: A living Grand Exchange for Realistic mode, and your box rewards show in chat. -->
  <div class="date">December 5, 2026</div>
  <section id="realistic-market">
    <h3><span class="icon">&#128176;</span>Realistic market</h3>
    <ul>
      <li><span class="tag new">NEW</span> <b>A Grand Exchange for solo Realistic players</b>: with nobody to trade with, Realistic now has a pretend market. Every tradeable item is for sale and wanted at a fixed price: you buy for 10% more than the guide price, sell for 10% less, and 2% tax comes off sales. No haggling.</li>
      <li><span class="tag new">NEW</span> <b>Offers take a few minutes</b>: they fill in pieces over 1 to 10 minutes, even while you are logged out. Collect them at the Grand Exchange. Very expensive items have a small buy limit every 4 hours.</li>
      <li><span class="tag changed">CHANGED</span> Player shops in the Trading Post work exactly as before.</li>
    </ul>
  </section>
  <section id="box-chat-update">
    <h3><span class="icon">&#127873;</span>Boxes, items &amp; profile</h3>
    <ul>
      <li><span class="tag fixed">FIXED</span> <b>Box rewards in chat</b>: every mystery box and chest now tells you what you got and what it was worth, not only Open all.</li>
      <li><span class="tag changed">CHANGED</span> <b>Chaotic weapons and Korasi's sword</b> can now be traded and sold (Chaotic claws are still untradeable).</li>
      <li><span class="tag new">NEW</span> <b>Game mode on your Profile</b>: your Profile card now shows which game mode you are playing.</li>
    </ul>
  </section>
</div>

<div class="update">
  <h2>Open all rewards window, satchel bones &amp; fixes</h2>
  <div class="date">December 2, 2026</div>
  <section id="satchel-toolkit">
    <h3><span class="icon">&#128128;</span>Death Zone gear</h3>
    <ul>
      <li><span class="tag new">NEW</span> <b>Offer bones from your satchel</b>: use the Death satchel (or bones it holds) on an altar and it offers every bone, from your bag first and then the satchel, for double Prayer XP.</li>
      <li><span class="tag changed">CHANGED</span> <b>Death satchel menu</b>: Fill is now at the top, with a new Empty option to take everything out with a right-click.</li>
      <li><span class="tag changed">CHANGED</span> <b>Reaper's toolkit Wield</b>: the toolkit now has a proper Wield option, and Auto-bank, Auto-smelt and Auto-cook do what they say.</li>
    </ul>
  </section>
  <section id="xmas-box-fix">
    <h3><span class="icon">&#127873;</span>Fixes</h3>
    <ul>
      <li><span class="tag new">NEW</span> <b>Open all rewards window</b>: Open all now works on every mystery box, including the Elite box and the Legendary chest, and shows everything you got in one window, with pictures, the value of each reward and the total. Rare rewards shine gold.</li>
      <li><span class="tag fixed">FIXED</span> <b>Buy 1b ticket</b> on the money pouch works now.</li>
      <li><span class="tag fixed">FIXED</span> <b>Christmas box opens again</b>: the spin window closed straight after opening. It stays open now.</li>
      <li><span class="tag changed">CHANGED</span> <b>Shop prices</b>: some weapons, the amulet of glory and Smiddi's shop items now cost more, so they fit the economy.</li>
    </ul>
  </section>
</div>

<div class="update">
  <h2>Hotbars, Fight Mode &amp; Keybinds</h2>
  <!-- launcher: Combat and prayer hotbars, Fight Mode and your own key binds. -->
  <div class="date">November 30, 2026</div>
  <section id="hotbars">
    <h3><span class="icon">&#9876;</span>Fast fights</h3>
    <ul>
      <li><span class="tag new">NEW</span> <b>Combat Hotbar</b>: put food, potions and weapons on nine slots at the bottom of your screen and use them with a key. It shows how many you have left. Turn it on in Settings &rsaquo; Widgets.</li>
      <li><span class="tag new">NEW</span> <b>Prayer and Spell Hotbar</b>: prayers, curses and spells from every book. A prayer lights up while it is on.</li>
      <li><span class="tag new">NEW</span> <b>Fight Mode</b>: one button and plain 1&ndash;9 use prayers and spells while Shift + 1&ndash;9 use items. Chat still works.</li>
      <li><span class="tag new">NEW</span> <b>Keybinds</b> (Settings &rsaquo; Keybinds): change any hotbar key to any key or mouse button, with three presets saved on your account and a reset to factory.</li>
    </ul>
  </section>
  <section id="features-page">
    <h3><span class="icon">&#11088;</span>Features page</h3>
    <ul>
      <li><span class="tag new">NEW</span> A <b>Features</b> page on the website, and Help &rsaquo; Features in the Menu Hub, show what makes Shadow of Death different, with pictures of the real menus.</li>
    </ul>
  </section>
</div>

<div class="update">
  <h2>Christmas event &amp; Change My Look</h2>
  <!-- launcher: The Christmas event is here, and you can now change your look any time. -->
  <div class="date">November 29, 2026</div>
  <section id="christmas-event">
    <h3><span class="icon">&#127876;</span>Christmas is here</h3>
    <ul>
      <li><span class="tag new">NEW</span> <b>Christmas AFK tree</b>, a big decorated tree: every chop gives <b>candy canes</b>, with the same rare drops as the other AFK trees.</li>
      <li><span class="tag new">NEW</span> <b>Santa</b> stands on the Home and Death Zone plazas with a <b>candy cane shop</b>: Santa and reindeer hats, snowballs, snowman toppings, crackers and a Mystery box.</li>
      <li><span class="tag new">NEW</span> <b>Snow imp hunt</b>: find Santa's 10 snow imps around Home and the Death Zone (not in the pens). A counter at the top of the screen tracks them. Catch all 10 for the <b>Santa outfit</b>.</li>
      <li><span class="tag new">NEW</span> <b>Snow</b> falls over Home and the Death Zone, and the Event Garden is decorated for Christmas.</li>
    </ul>
  </section>
  <section id="change-look">
    <h3><span class="icon">&#9986;</span>Change your look any time</h3>
    <ul>
      <li><span class="tag new">NEW</span> <b>Change My Look</b> (Menu Hub &rsaquo; My Account): change your hair, skin, clothes and colours for free whenever you like. Take off all your armour first. Press <kbd>Esc</kbd> to leave without changing.</li>
      <li><span class="tag changed">CHANGED</span> New accounts now get the full character editor after picking a game mode.</li>
      <li><span class="tag changed">CHANGED</span> You can save <b>4 accounts</b> on the login screen (was 3).</li>
    </ul>
  </section>
</div>

<div class="update">
  <h2>Blood skin &amp; new lobby</h2>
  <div class="date">November 29, 2026</div>
  <section id="blood-skin">
    <h3><span class="icon">&#10070;</span>A new look for the hub</h3>
    <ul>
      <li><span class="tag new">NEW</span> <b>Blood skin</b>: tick it in Menu Hub &rsaquo; Settings &rsaquo; Hub for a dark red, carved-stone look on the hub and every window opened from it. Untick it to go back to your colour.</li>
      <li><span class="tag new">NEW</span> <b>New lobby</b> (with the skin on): your character, events, news and a row of tiles showing what to do next, including daily tasks, login streak, Slayer, Reaper task, contract, High Scores, rank progress and voting.</li>
      <li><span class="tag changed">CHANGED</span> Home tiles fit without scrolling, and pages that scroll now show a scroll bar.</li>
      <li><span class="tag new">NEW</span> Press <b>Esc</b> to close the Menu Hub.</li>
    </ul>
  </section>
</div>

<div class="update">
  <h2>High Scores</h2>
  <div class="date">November 28, 2026</div>

  <section id="highscores">
    <h3><span class="icon">&#127942;</span>High Scores for every game mode</h3>
    <ul>
      <li><span class="tag new">NEW</span> <b>High Scores</b> in game: Menu Hub &rsaquo; My Account &rsaquo; High Scores, or <b>::highscores</b>. A tab for every game mode, Overall or any skill, the top 50 and your own rank.</li>
      <li><span class="tag new">NEW</span> <b>Click a name</b> to see all of that player's skills, with their level and rank in each.</li>
      <li><span class="tag new">NEW</span> <b>High Scores on the website</b>: the new <a href="#/highscores">High Scores</a> page in the top menu, with skill icons, a page per mode and a <b>Look up a player</b> box. Click a name for their full skills card.</li>
      <li><span class="tag changed">CHANGED</span> Both update <b>every minute</b>.</li>
    </ul>
  </section>
  <section id="website-button">
    <h3><span class="icon">&#127760;</span>Website in game</h3>
    <ul>
      <li><span class="tag new">NEW</span> <b>::website</b> or the <b>Website</b> tile in Menu Hub &rsaquo; Help opens this website in your browser. Thanks to Kagemaru for the idea!</li>
    </ul>
  </section>
</div>

<div class="update">
  <h2>Bigger bank in your hub colour</h2>
  <div class="date">November 28, 2026</div>

  <section id="bank">
    <h3><span class="icon">&#127974;</span>The bank</h3>
    <ul>
      <li><span class="tag changed">CHANGED</span> On a big game window the bank is <b>wider</b> and shows up to <b>16 items per row</b> instead of 10, so you scroll less. It stays in the middle of the screen. Items stay their normal size.</li>
      <li><span class="tag changed">CHANGED</span> The bank's frame, tabs and buttons now use <b>your hub colour</b> (Menu Hub &rsaquo; Settings &rsaquo; Hub &rsaquo; Hub colour). Change your hub colour and the bank changes too.</li>
      <li><span class="tag fixed">FIXED</span> The <b>Bank value / Total wealth</b> line at the top of the bank stays put.</li>
    </ul>
  </section>
</div>

<div class="update">
  <h2>New game modes &amp; a new mode picker</h2>
  <div class="date">November 28, 2026</div>

  <section id="game-modes">
    <h3><span class="icon">&#9881;</span>Special game modes</h3>
    <ul>
      <li><span class="tag new">NEW</span> The owner can now add <b>new game modes</b> on top of the usual six. Each one plays like Normal or one of the Ironman modes, with its own XP rates, drop boost and starter kit. Idea from Kagemaru!</li>
      <li><span class="tag new">NEW</span> A mode can make <b>rare drops 2x, 5x or 10x more often</b>, turn off <b>XP boosts</b> (weekend double XP, vote XP and XP items), or only let you <b>trade with players on the same mode</b>.</li>
      <li><span class="tag new">NEW</span> Each mode can have its own <b>chat icon and tag</b>. The icon shows before your name in chat, and the tag in <code>::yell</code>.</li>
      <li><span class="tag new">NEW</span> If a mode is ever removed, you keep all your items and levels and simply pick a new mode.</li>
    </ul>
  </section>

  <section id="mode-picker">
    <h3><span class="icon">&#127919;</span>New mode picker</h3>
    <ul>
      <li><span class="tag changed">CHANGED</span> New players pick their mode in a <b>hub-style window</b>: a card for every mode with its XP and drop rate. Click one to see everything about it, including the whole starter kit, then <b>Confirm</b>.</li>
      <li><span class="tag new">NEW</span> Closed it before picking? Type <code>::pickmode</code>.</li>
    </ul>
  </section>
</div>

<div class="update">
  <h2>Login Streak, Profiles &amp; Hub colours</h2>
  <div class="date">November 23, 2026</div>

  <section id="login-streak">
    <h3><span class="icon">&#128197;</span>Login Streak</h3>
    <ul>
      <li><span class="tag new">NEW</span> <b>Menu Hub &rsaquo; Tasks &rsaquo; Login Streak</b> (<code>::streak</code>): a reward every day you log in. Day 1 is 10M coins, +2M a day, up to 60M a day from day 26.</li>
      <li><span class="tag new">NEW</span> Bonus boxes: Elite box on days 7 and 14, 2 Elite boxes on day 21, and a Legendary chest + 100M cash ticket on day 30. Then it starts again.</li>
      <li><span class="tag new">NEW</span> One missed day a week is free. Miss more and it goes back to day 1.</li>
    </ul>
  </section>

  <section id="profile-card">
    <h3><span class="icon">&#128100;</span>Profile card</h3>
    <ul>
      <li><span class="tag new">NEW</span> <b>My Account &rsaquo; Profile</b> or right-click a player &rsaquo; <b>View Profile</b>: rank, levels, play time, joined date, login streak, top boss kills, collection log %, Slayer, raids, Reaper tasks, Death Zone prestige and best drop.</li>
      <li><span class="tag changed">CHANGED</span> "View Stats" on players is now "View Profile".</li>
    </ul>
  </section>

  <section id="hub-colours">
    <h3><span class="icon">&#127912;</span>Hub colours &amp; What's New</h3>
    <ul>
      <li><span class="tag new">NEW</span> <b>Settings &rsaquo; Hub &rsaquo; Hub colour</b>: Green, Red, Purple and Ice for everyone; Gold, Blue, Rose, Inferno and Silver for donators. Back to default any time.</li>
      <li><span class="tag new">NEW</span> <b>Help &rsaquo; What's New</b> shows these update notes in game, with a gold dot when there's a new one.</li>
      <li><span class="tag new">NEW</span> Donator colours glow with moving bands and rising sparks. Donators can tick <b>Sparkle</b> to get it on any colour, even green.</li>
      <li><span class="tag new">NEW</span> <b>Settings &rsaquo; Hub &rsaquo; Colour effects</b> turns the glow and sparks off if you just want the plain colour.</li>
      <li><span class="tag fixed">FIXED</span> What's New text no longer gets cut off, and its tabs use short names.</li>
    </ul>
  </section>
</div>

<div class="update">
  <h2>New shops, Inbox &amp; player reports</h2>
  <div class="date">November 23, 2026</div>

  <section id="hub-shops">
    <h3><span class="icon">&#128722;</span>Shops</h3>
    <ul>
      <li><span class="tag changed">CHANGED</span> Every shop now opens in the same glowing window as the Menu Hub, with each item's picture, name and price. Click to buy one, or use <b>Buy X</b>. General stores have a <b>Sell</b> tab.</li>
      <li><span class="tag changed">CHANGED</span> Every shop on the Shops page has a picture that fits it.</li>
    </ul>
  </section>

  <section id="inbox">
    <h3><span class="icon">&#9993;</span>Inbox</h3>
    <ul>
      <li><span class="tag new">NEW</span> An <b>envelope</b> on the Menu Hub with a red number for unread notes. It keeps what you missed: Trading Post sales, fixed bug reports, rare drops, finished Death's Contracts, events starting and messages from staff.</li>
      <li><span class="tag new">NEW</span> Some messages from staff say <b>REPLY (click)</b>: click to type an answer, and it goes straight to their Inbox.</li>
    </ul>
  </section>

  <section id="player-reports">
    <h3><span class="icon">&#9888;</span>Report a player</h3>
    <ul>
      <li><span class="tag new">NEW</span> <b>Help &rsaquo; Report a Player</b> or <code>::report name</code>: pick the rule, say what happened and add a proof link. Staff see it straight away, and you get an Inbox note when it's handled.</li>
    </ul>
  </section>

  <section id="donator-reset">
    <h3><span class="icon">&#8634;</span>Donators</h3>
    <ul>
      <li><span class="tag new">NEW</span> <b>Settings &rsaquo; Donator &rsaquo; Reset look</b> puts your title, colours, display name and skin back to your rank's normal look.</li>
    </ul>
  </section>

  <section id="nov23-fixes">
    <h3><span class="icon">&#128295;</span>Fixes</h3>
    <ul>
      <li><span class="tag fixed">FIXED</span> The New Player Guide's grey text is no longer cut short.</li>
    </ul>
  </section>
</div>

<div class="update">
  <h2>The Menu Hub</h2>
  <div class="date">November 23, 2026</div>

  <section id="menu-hub">
    <h3><span class="icon">&#9776;</span>Menu Hub</h3>
    <ul>
      <li><span class="tag new">NEW</span> <b>One window for everything.</b> Tabs down the left (Home, Teleports, Tasks, Shops &amp; Money, My Account, Donator, Fun &amp; Events, Help, Settings) and big picture tiles on the right. Click a tile to open it, and <b>&lt; Hub</b> takes you back.</li>
      <li><span class="tag new">NEW</span> Open it with the green <b>hub button</b> under the minimap, <b>F1</b> or <code>::hub</code>. It also opens when you log in.</li>
      <li><span class="tag new">NEW</span> <b>Settings &rsaquo; Widgets</b>: turn each button (T, D, M, !) and on-screen box (event timer, slayer counter, pinned task, Death's Contract, potion timers, boss health bar) on or off. Saved on your account.</li>
      <li><span class="tag changed">CHANGED</span> Everyone starts with just the hub button, so the screen is clean. Turn your old buttons back on in Widgets.</li>
      <li><span class="tag changed">CHANGED</span> Donator tiles only show if you have the rank.</li>
      <li><span class="tag changed">CHANGED</span> The glowing windows now have a dark green background instead of brown.</li>
    </ul>
  </section>

  <section id="menu-hub-rightnow">
    <h3><span class="icon">&#9889;</span>Right now strip</h3>
    <ul>
      <li><span class="tag new">NEW</span> The top of the Menu Hub's <b>Home</b> page shows what's on right now: <b>Double XP</b>, <b>Double drops</b>, the <b>World boss</b> and players <b>Online</b>. Anything ON glows, with the time left.</li>
      <li><span class="tag new">NEW</span> When a world boss is up, click its box to go straight there.</li>
    </ul>
  </section>

  <section id="menu-hub-account">
    <h3><span class="icon">&#128273;</span>Change password + New Player Guide</h3>
    <ul>
      <li><span class="tag new">NEW</span> <b>Settings &rsaquo; Account</b>: change your password in the Menu Hub. Type your current password, the new one and the new one again. It shows as stars and never goes in the chat. 5 to 15 characters, no spaces, capitals count.</li>
      <li><span class="tag changed">CHANGED</span> The Help tab's Welcome tile is now <b>New Player Guide</b> (the same window as the M button).</li>
      <li><span class="tag changed">CHANGED</span> The Money guide (<code>::guide</code>) has a Menu Hub line, and <code>::changepass</code> now takes you to Settings &rsaquo; Account.</li>
    </ul>
  </section>

  <section id="menu-hub-favourites">
    <h3><span class="icon">&#9733;</span>Favourites, Recent and glow badges</h3>
    <ul>
      <li><span class="tag new">NEW</span> Click the small <b>&#9733;</b> on any hub tile to make it a favourite (up to 6). Favourites show first on <b>Home</b>, then the last 4 tiles you opened.</li>
      <li><span class="tag new">NEW</span> A pulsing <b>gold dot</b> on a tile or tab means something is waiting: daily tasks left, no slayer or boss task, a donator box to claim, or a bug reward. Hover the tile to see what.</li>
    </ul>
  </section>

  <section id="menu-hub-settings">
    <h3><span class="icon">&#9881;</span>Settings pages</h3>
    <ul>
      <li><span class="tag new">NEW</span> Menu Hub &rsaquo; Settings now has pages along the top: <b>Widgets, Display, Chat, Loot, Hub</b> and <b>Donator</b>. Everything is a big ON/Off square, saved on your account.</li>
      <li><span class="tag new">NEW</span> Turn off <b>loot beams</b> or other players' <b>drop broadcasts</b>, and get a <b>Low HP warning</b> (a red flash round the screen) when your health drops under 25%.</li>
      <li><span class="tag new">NEW</span> Hub &amp; accessibility: stop the hub opening at login, turn off the glow, use <b>bigger tiles</b> or <b>high contrast</b>, and put every button back in its starting spot.</li>
      <li><span class="tag new">NEW</span> Donators: pick your <b>title, shadow, yell and chat colours</b> by clicking colour squares, with a live preview, plus custom title, display name and more (only what your rank unlocks).</li>
    </ul>
  </section>

  <section id="menu-hub-search">
    <h3><span class="icon">&#128269;</span>Hub search</h3>
    <ul>
      <li><span class="tag new">NEW</span> Click <b>Search everything...</b> at the top right of the Menu Hub and type. It finds panels ("money", "ge", "drops"), every teleport by name or nickname ("zulrah", "gwd", "jad": click one to go straight there), commands ("bank", "lock xp") and settings ("hide buttons").</li>
      <li><span class="tag new">NEW</span> Small typos are fine: "slyer" still finds Slayer. <b>Enter</b> opens the best match, <b>Esc</b> clears the box.</li>
      <li><span class="tag new">NEW</span> The last tile, <b>Find "..."</b>, looks your words up as an item and shows which monsters drop it and which shops sell it.</li>
    </ul>
  </section>
</div>

<div class="update">
  <h2>Glowing Teleport Manager</h2>
  <div class="date">November 23, 2026</div>

  <section id="teleport-glow">
    <h3><span class="icon">T</span>Teleport Manager</h3>
    <ul>
      <li><span class="tag changed">CHANGED</span> The Teleport Manager (<b>T</b> button or <code>::tpmanager</code>) has the new green glow look, and it's bigger with easier-to-read text. Same layout: tabs on the left, teleports in the middle, Favourites on the right.</li>
      <li><span class="tag new">NEW</span> <b>+ Fav</b> saves a teleport to your Favourites (up to 8) and <b>X</b> removes one. Your old favourites are still there.</li>
      <li><span class="tag changed">CHANGED</span> Raids and Dragons open their own lists, with <b>&lt; Back</b> to return. The window closes by itself when you teleport.</li>
    </ul>
  </section>
</div>

<div class="update">
  <h2>New donator ranks: Eternal &amp; Oblivion</h2>
  <div class="date">November 23, 2026</div>

  <section id="ranks-eternal-oblivion">
    <h3><span class="icon">&#9813;</span>Donator ranks</h3>
    <ul>
      <li><span class="tag new">NEW</span> Two new top ranks: <b>Eternal ($2,500)</b> and <b>Oblivion ($5,000)</b>, with animated name glows (white-cyan and void purple). See everything on the new <a href="#/donate">Donate</a> page.</li>
      <li><span class="tag new">NEW</span> <b>Eternal</b>: prayer never drains, a daily Legendary chest and free Reaper's Elixir, 2x special restore, double Contract points, the full bond drop chance, coins straight to your pouch and <code>::picktask</code>.</li>
      <li><span class="tag new">NEW</span> <b>Oblivion</b>: all of Eternal, plus your own private island (<code>::myisland</code>), a weekly hour of Death Zone double drops (<code>::zoneevent</code>) and a login entrance.</li>
      <li><span class="tag changed">CHANGED</span> New rank amounts: Lost Soul $25, Wraith $50, Phantom $100, Shade $200, Revenant $350, Reaper $600, Death $1,000. Everyone's donated total is <b>multiplied by 5</b> at their next login, so nobody loses a rank.</li>
      <li><span class="tag changed">CHANGED</span> Perk shuffle: Revenant gets longer potions, slower prayer drain, double minigame points and better familiars; vote perks move to Shade+, ammo saver to Death, blood money to bank to Phantom+, the cheap Slayer skip to Shade+.</li>
      <li><span class="tag changed">CHANGED</span> Bonds are worth <b>150M coins per $1</b> and can only be sold to other players (trade or Trading Post player shops).</li>
      <li><span class="tag new">NEW</span> <b>Special Edition</b> <code>::donator</code> panels for Death, Eternal and Oblivion with one-click buttons, including a Death Zone teleport.</li>
      <li><span class="tag new">NEW</span> <b>Donation guide</b>: <code>::donateguide</code> in game shows every rank, every perk by type and every way to get bonds. <code>::rank</code> now shows your progress from your rank to the next.</li>
    </ul>
  </section>
</div>

<div class="update">
  <h2>Earn bonds in game</h2>
  <div class="date">November 23, 2026</div>

  <section id="bonds">
    <h3><span class="icon">&#36;</span>Bonds</h3>
    <ul>
      <li><span class="tag new">NEW</span> <b>Bonds drop from bosses</b>: very rare $5, $10 and $20 bonds, and the super rare <b>Lucky bond chest</b> ($5 to $100). Lower ranks are luckier. Bonds can be traded and sold on the Trading Post.</li>
      <li><span class="tag new">NEW</span> <b>Milestone bonds</b>: first 99, total level 2,000, every 99, the Completionist Cape, every 250 Slayer tasks and every 150 Elite Slayer tasks (not on Easy mode).</li>
      <li><span class="tag new">NEW</span> Rare bonds from <b>normal-mode raids</b> and <b>events</b> (event boss top damage, the Death giveaway wheel, trivia).</li>
      <li><span class="tag new">NEW</span> <b>Weekly bond hunt</b>: every Saturday from 6pm a chest with a $5 bond is hidden in a town. Solve the riddle and open it first.</li>
      <li><span class="tag new">NEW</span> <b>Redeem choices</b>: rank + Credits, rank only, or Credits only (2x). Every claim gives +10% drop rate for an hour. <code>::rank</code> shows your progress to the next rank.</li>
      <li><span class="tag new">NEW</span> <b>Bond Exchange</b> in the Death Plaza: combine bonds into bigger ones or split one into two.</li>
    </ul>
  </section>
</div>

<div class="update">
  <h2>Reaper's Elixir &amp; Death Zone improvements</h2>
  <div class="date">November 23, 2026</div>

  <section id="reapers-elixir">
    <h3><span class="icon">&#9883;</span>Reaper's Elixir</h3>
    <ul>
      <li><span class="tag new">NEW</span> <b>Reaper's Elixir</b>: a swirling red and purple super overload from the Death Shop (Death's Merchant, 500M). For 20 minutes Attack, Strength, Defence, Magic and Ranged go up by 15 + 48%, with no life point cost. It also protects you from dragonfire and poison, restores Prayer, heals 2% of your life points every 6 seconds and stays on when you die. Not usable in the Wilderness.</li>
      <li><span class="tag changed">CHANGED</span> The Death Zone <b>potion fountain</b> overload now lasts 20 minutes (still every 30 minutes).</li>
      <li><span class="tag changed">CHANGED</span> Donator <b>anti-fire</b> and <b>super anti-fire</b> perks never run out and show an infinity timer.</li>
      <li><span class="tag fixed">FIXED</span> Fishing spots no longer stop you short with "You can't reach that".</li>
      <li><span class="tag fixed">FIXED</span> Korasi's sword, coloured whips and coloured dark bows examined far too cheap. Rare Legendary chest gear (spirit shields, Primal, Nex bodies, Zaryte bow) is now worth more than the common cash tickets.</li>
    </ul>
  </section>
</div>

<div class="update">
  <h2>Death's Contracts, fishing contracts &amp; the Death satchel</h2>
  <div class="date">November 22, 2026</div>

  <section id="death-contracts">
    <h3><span class="icon">&#9760;</span>Death's Contracts</h3>
    <ul>
      <li><span class="tag new">NEW</span> <b>Contract points</b>: 3 per contract, 5 for the boss. Do all 3 on a board for a <b>clean sweep</b>: 100M, an Elite mystery box, +5 points and a <b>Superior contract</b> (the board's boss with 2x HP, just for you, for 350M and a rare drop roll).</li>
      <li><span class="tag new">NEW</span> <b>Sweep streaks</b>: keep sweeping within 24 hours for a toolkit roll every 3rd sweep, a <b>Reaper's hand</b> pet roll every 7th and the <b>the Contractor</b> title at 10.</li>
      <li><span class="tag new">NEW</span> <b>Contract Store</b>: 2x drop scroll, pen-time token, the Death satchel, Satchel upgrades and the Reaper's hand pet, all for Contract points.</li>
      <li><span class="tag new">NEW</span> New boards are announced to everyone, with 3, 2 and 1 hour warnings, and you see the current contracts when you log in. A weekly <b>Most clean sweeps</b> board pays out on Sundays.</li>
    </ul>
  </section>

  <section id="fishing-contracts">
    <h3><span class="icon">&#127907;</span>Fishing contracts</h3>
    <ul>
      <li><span class="tag new">NEW</span> Talk to <b>Death's Angler</b> on the Death Zone fishing dock: 3 fishing contracts a day (easy, medium, hard). Fish you catch in the Death Zone count by themselves. Each pays coins + Contract points, and all 3 add 25M, 5 points and a 1 in 25 shot at the <b>Heron pet</b>.</li>
      <li><span class="tag new">NEW</span> <b>Death's Angler Store</b>: fishing outfit, <b>Dragon harpoon</b> (works as a harpoon, 20% faster), Heron pet, the Death satchel and Satchel upgrades.</li>
      <li><span class="tag new">NEW</span> Fishing spots in the Death Zone show what they catch when you hover them, and the shark spots are Harpoon only.</li>
    </ul>
  </section>

  <section id="death-satchel">
    <h3><span class="icon">&#128188;</span>Death satchel</h3>
    <ul>
      <li><span class="tag new">NEW</span> <b>Death satchel</b> (Death rank, 300 Contract points): 28 extra slots in a bank-style window. Loot you pick up, and fish, ore and logs you gather, go into it when your inventory is full. Kept on death, empties into your bank, not usable in the Wilderness.</li>
      <li><span class="tag new">NEW</span> <b>Satchel upgrades</b> (150 points each, up to 2): +14 slots each, 56 in all. Use any item on the satchel to put it in.</li>
      <li><span class="tag new">NEW</span> Death Zone ranges have a <b>Cook</b> option: you cook one fish at a time, your inventory first, then on into the satchel.</li>
    </ul>
  </section>
</div>

<div class="update">
  <h2>The Death Zone</h2>
  <!-- launcher: Enter the Death Zone: fight, survive and earn big rewards. -->
  <div class="date">November 21, 2026</div>

  <section id="death-zone">
    <h3><span class="icon">&#9760;</span>Death Zone (Death rank)</h3>
    <ul>
      <li><span class="tag new">NEW</span> <b>A zone of its own for the Death rank</b> (and staff), just east of home, all black and gold. Teleport Manager &gt; Minigames &gt; <b>Death Zone</b>, or the portal at home.</li>
      <li><span class="tag new">NEW</span> <b>Skilling heaven</b>: every ore and tree, a forge with the Metal Bank, a fishing dock and a workshop. 1.25x XP, a <b>skill of the day</b> at 1.5x, trees that never fall, spots that never move, no bait, no burnt food, unlimited run and no prayer drain.</li>
      <li><span class="tag new">NEW</span> <b>Golden spots</b>: a rock, tree and fishing spot with double XP and bonus resources, moving every 15 minutes.</li>
      <li><span class="tag new">NEW</span> <b>Dark crab</b> and <b>deep sea fishing</b> (dark crab, manta ray, sea turtle).</li>
      <li><span class="tag new">NEW</span> <b>Reaper's toolkit</b>: every skilling tool in one, with Auto-bank, Auto-smelt, Auto-cook and Bank everything.</li>
      <li><span class="tag new">NEW</span> <b>Monster pens</b> with safe deaths, drops to your bank, their own slayer master, and rare <b>Superior</b> monsters with triple loot.</li>
      <li><span class="tag new">NEW</span> <b>The plaza</b>: rejuvenation pool, potion fountain, Death Shop, daily Death chest, teleport hub, fast garden, pet garden, Hall of Death, trophy room and a weekly giveaway wheel.</li>
      <li><span class="tag new">NEW</span> <b>Weekly boards</b>: top killers and top skillers win coins every Sunday.</li>
      <li><span class="tag new">NEW</span> <b>Death outfit</b> and a gold <b>Aura of Death</b>, plus fireworks for everyone who reaches the Death rank. Death players can bring a friend with a 30 minute <b>guest pass</b>.</li>
    </ul>
  </section>
</div>

<div class="update">
  <h2>Infernal cape &amp; cape fixes</h2>
  <div class="date">November 20, 2026</div>

  <section id="capes">
    <h3><span class="icon">C</span>Capes</h3>
    <ul>
      <li><span class="tag new">NEW</span> <b>Infernal cape</b>: beat the Fight Kiln, right-click your <b>TokHaar-Kal &gt; Exchange</b> and sacrifice it for an Infernal cape.</li>
      <li><span class="tag fixed">FIXED</span> The <b>Fire cape</b> and <b>TokHaar-Kal</b> now sit properly on your back with the whole cape showing, and the TokHaar-Kal no longer waves side to side.</li>
      <li><span class="tag fixed">FIXED</span> The bottom of the <b>prayer tab</b> no longer has stray lines.</li>
    </ul>
  </section>
</div>

<div class="update">
  <h2>Slayer duo, examine prices &amp; fixes</h2>
  <div class="date">November 15, 2026</div>

  <section id="slayer-duo">
    <h3><span class="icon">S</span>Slayer duo</h3>
    <ul>
      <li><span class="tag new">NEW</span> <b>Do Slayer with a friend</b>: right-click them and pick <b>Slayer duo</b>. Your tasks never change. A kill counts for whoever's task it is, so helping a friend makes their task go about twice as fast. The helper gets Slayer XP and half the slayer points. Both have no task? The first to get one gives the other the same task. Stay within 16 squares of each other. Right-click your partner to teleport to their task.</li>
    </ul>
  </section>

  <section id="bug-reports">
    <h3><span class="icon">!</span>Report a bug in game</h3>
    <ul>
      <li><span class="tag new">NEW</span> <b>Report a bug</b> with the new round <b>!</b> button (or in the Welcome window): pick what kind of bug, say what happened and where, and which item or monster. Your spot, gear and recent clicks are added for you. <b>My reports</b> shows how each one is going, and when a bug you reported is fixed you get <b>1M coins</b> in your bank.</li>
    </ul>
  </section>

  <section id="nov15-more">
    <h3><span class="icon">+</span>More</h3>
    <ul>
      <li><span class="tag new">NEW</span> <b>Examine shows the price</b> of items in your bag, bank, worn gear and trades (and the total for a stack).</li>
      <li><span class="tag changed">CHANGED</span> <b>Rare prices</b>: party hats, h'ween masks and Santa hats were worth only a few coins. Now Red/White/Blue partyhats are 1b, Yellow/Green/Purple and custom colours 1.5b, dyed partyhats 2.5b, Black partyhat 5b, masks 500m, Santa hat 100m. Rares can't be Quick Sold.</li>
      <li><span class="tag changed">CHANGED</span> <b>Money pouch shows 1.5B</b>, 2.3B and so on, instead of rounding down to 1B, 2B.</li>
      <li><span class="tag new">NEW</span> <b>Sort your bank</b> with the bank's <b>?</b> button: tabs by type, most valuable first.</li>
      <li><span class="tag new">NEW</span> <b>Vet'ion teleport</b> in Teleport Manager &gt; Bosses (Wilderness, with a warning).</li>
      <li><span class="tag fixed">FIXED</span> <b>Dreadfowl</b> pouch now summons, and the obelisk can make <b>Spirit mosquito</b> pouches.</li>
      <li><span class="tag fixed">FIXED</span> Pets now count toward your raid damage, and burying bones at the altar no longer walks you away.</li>
    </ul>
  </section>
</div>

<div class="update">
  <h2>Ring of the gods &amp; Great Olm fix</h2>
  <div class="date">November 14, 2026</div>

  <section id="ring-of-gods">
    <h3><span class="icon">R</span>Ring of the gods</h3>
    <ul>
      <li><span class="tag new">NEW</span> <b>Loot straight to your bank</b>: while you wear the Ring of the gods (or the imbued one), every monster drop goes to your bank. If your bank is full, it drops on the floor as usual.</li>
      <li><span class="tag changed">CHANGED</span> <b>Now worth 10b</b> (was 60m), the imbued ring too. Sell it on the Trading Post. Dropped by Vet'ion Reborn and Cursed Vet'ion (about 1/228).</li>
      <li><span class="tag fixed">FIXED</span> <b>Great Olm melee</b>: you can now hit the Olm's claws and head with melee in the Chambers of Xeric.</li>
    </ul>
  </section>
</div>

<div class="update">
  <h2>Update 4 &mdash; Thanksgiving &amp; fixes</h2>
  <div class="date">November 9 &ndash; 13, 2026</div>

  <section id="thanksgiving">
    <h3><span class="icon">&#127810;</span>Thanksgiving</h3>
    <ul>
      <li><span class="tag new">NEW</span> <b>Thanksgiving AFK Tree</b>: the AFK tree at home has its autumn look, the same moving tree in warm orange, red and gold. Chop it forever for candy and rare boxes, same as before. (Get the new client: just open the launcher.)</li>
      <li><span class="tag fixed">FIXED</span> <b>The AFK tree stops cutting</b>: closing a window (a level-up message, Esc) no longer stops you chopping.</li>
    </ul>
  </section>

  <section id="raids4">
    <h3><span class="icon">R</span>Raids</h3>
    <ul>
      <li><span class="tag new">NEW</span> <b>Raid difficulty: Normal or Easy</b> for the Theatre of Blood and Chambers of Xeric. When the leader presses <b>Start</b> on the Raid Board (or you use a raid teleport) you pick <b>Normal</b>, the same hard fight with the full rewards, or <b>Easy</b>: half boss HP, 60% max hits, weaker and rarer specials, and a smaller chest (1 x 100m ticket, uniques 1 in 20, half-size loot, no Torva/Primal roll, no records). See it with <code>::drops tob easy</code> / <code>::drops cox easy</code>.</li>
    </ul>
  </section>

  <section id="prices4">
    <h3><span class="icon">&#128176;</span>Prices &amp; trading</h3>
    <ul>
      <li><span class="tag new">NEW</span> <b>New prices for raid and boss rares</b>, based on how rare they are: Twisted bow 3b, Scythe of vitur 2b, Kodai wand 1.5b, Ancestral top 1.2b, Ghrazi rapier and Sanguinesti staff 900m, Hydra's claw 250m, third-age platebody 250m, Imbued heart 150m, and more. Easy mode raid items are worth the same as Normal. Quick Sell still pays 40%; selling to players earns up to 2.5x more.</li>
      <li><span class="tag fixed">FIXED</span> <b>One price everywhere</b>: the Grand Exchange, Trading Post, price checker, trade window and items kept on death all show the same price now.</li>
      <li><span class="tag fixed">FIXED</span> <b>More rares can be traded</b>: the Ghrazi rapier, Scythe of vitur, Hydra pieces, Kraken tentacle, tridents, Unsired, occult necklaces, Dark claw and wilderness rings can now be sold to other players.</li>
    </ul>
  </section>

  <section id="skilling4">
    <h3><span class="icon">&#9874;</span>Skilling</h3>
    <ul>
      <li><span class="tag fixed">FIXED</span> <b>Anvils always opened bronze</b>: with more than one kind of bar, the anvil asks <b>"Which metal do you want to smith?"</b>, best metal first.</li>
      <li><span class="tag fixed">FIXED</span> <b>Smelting from the Metal Bank stopped after 28 bars</b>: at the home furnace, picking 28 now smelts <b>all</b> of that ore. <b>Make All</b> at the home anvil keeps going until you run out of bars or your bag is full.</li>
      <li><span class="tag fixed">FIXED</span> <b>Farming with the tool belt</b>: the rake, seed dibber and spade on your tool belt work on farm patches. <b>Tool leprechauns</b>: Exchange opens the farming shops and Teleport works. New <b>Fruit/Wood Trees</b> seed shop.</li>
      <li><span class="tag fixed">FIXED</span> <b>Summoning</b>: the spirit wolf pouch summons a wolf again (not a plant), as do the dreadfowl, spirit spider and granite crab. The <b>bull ant</b> and <b>void shifter</b> pouches work. The big obelisk's <b>Renew-points</b> refills your Summoning points.</li>
      <li><span class="tag fixed">FIXED</span> <b>Mining with the basic tool belt</b>: new players can mine with the tool belt's bronze pickaxe.</li>
    </ul>
  </section>

  <section id="rewards4">
    <h3><span class="icon">$</span>Rewards &amp; items</h3>
    <ul>
      <li><span class="tag new">NEW</span> <b>Warriors' Guild</b> in the Teleport Manager (Minigames). Earn guild points on the dummies, shot put, catapult, kegs and animated armour, then talk to Kamfreena on the top floor and fight cyclopes for <b>defenders</b>, bronze up to dragon, like RuneScape. The cyclops room now always uses the points shown on screen.</li>
      <li><span class="tag fixed">FIXED</span> <b>Fight Caves</b>: the top donator rank always gets <b>double Tokkul</b> for beating TzTok-Jad.</li>
      <li><span class="tag new">NEW</span> <b>Torva set</b> in the purple Torva platebody look.</li>
      <li><span class="tag fixed">FIXED</span> <b>TokHaar-Kal</b> can be worn.</li>
      <li><span class="tag changed">CHANGED</span> <b>Well of Shadows</b>: the well is dark red, and prices show with commas.</li>
    </ul>
  </section>
</div>

<div class="update">
  <h2>Update 3 &mdash; The Shadow Home</h2>
  <div class="date">November 8, 2026</div>

  <section id="newhome">
    <h3><span class="icon">&#9760;</span>A brand new home</h3>
    <ul>
      <li><span class="tag new">NEW</span> <b>The Shadow Home island</b>: home has moved to a dark stone and purple island. New players start here, you respawn here after dying, and <code>::home</code> brings you back to the <b>Shadow plaza</b> in the middle.</li>
      <li><span class="tag new">NEW</span> <b>Shadow plaza</b>: the Well of Shadows, the Shops board, the Raid board, Death (Reaper tasks) and a prayer altar, with dark stone paths out to every wing.</li>
      <li><span class="tag new">NEW</span> <b>Bank</b> (north): bank booths, deposit boxes and Grand Exchange clerks. Doorways lead through to the services hall and the reward chests hall.</li>
      <li><span class="tag new">NEW</span> <b>Shops hall</b> (west): every shopkeeper, Smiddi's legendary gear and the Trading Post booth.</li>
      <li><span class="tag new">NEW</span> <b>Slayer hall</b> (east): all the slayer masters, Mandrith and Max.</li>
      <li><span class="tag new">NEW</span> <b>Portal hall</b> (south): the Shadow Portal (teleports), the money-making portal and the house portal.</li>
      <li><span class="tag new">NEW</span> <b>Services hall</b> (north-west): make-over mage, estate agent, Xuan and the pet shop.</li>
      <li><span class="tag new">NEW</span> <b>Reward chests hall</b> (north-east): the Reaper, Toxic, Crystal and Brimstone chests.</li>
      <li><span class="tag new">NEW</span> <b>Event garden</b> (south-west): a Halloween garden around the AFK Tree, with Pumpkin Pete wandering the plaza.</li>
      <li><span class="tag new">NEW</span> <b>Skilling hall</b> (south-east): rocks from tin to runite, the furnace, anvils and Metal Bank, a range, workbenches, thieving stalls, the tool leprechaun, the sawmill and net fishing spots.</li>
    </ul>
    <h4><span class="tag new">NEW</span>Finding your way</h4>
    <ul>
      <li><span class="tag new">NEW</span> <b>Home map</b>: press the world map at home for a map of the island with every wing named, a flashing dot for you and yellow dots for other players. Drag the title to move it and the corner to resize it.</li>
      <li><span class="tag new">NEW</span> <b>Wing names</b>: the top of your screen says which wing you're in, and the minimap shows the wing names too.</li>
    </ul>
  </section>

  <section id="fixes3">
    <h3><span class="icon">&#9874;</span>Shops &amp; fixes</h3>
    <ul>
      <li><span class="tag new">NEW</span> <b>Summoning Shop at home</b>: a Summoning shopkeeper in the Skilling hall sells gold, green, crimson and blue charms, spirit shards and pouches, and opens the Summoning ingredient shops. It's also under Skilling in <code>::shops</code>.</li>
      <li><span class="tag new">NEW</span> <b>Noose wand</b> in the Hunting Shop (Emir, in the Shops hall).</li>
      <li><span class="tag new">NEW</span> <b>Click the Home map to walk</b> there, like the minimap.</li>
      <li><span class="tag changed">CHANGED</span> <b>Farming grows slower</b>: 5 minutes a stage for flowers, herbs, allotments and hops, 8 for bushes, 10 for trees. You also get 5 minutes to cure a diseased plant.</li>
      <li><span class="tag fixed">FIXED</span> Dead farming patches can be cleared again (needs a spade, tool belt counts).</li>
      <li><span class="tag fixed">FIXED</span> Leather and dragonhides have a <b>Craft</b> option, so the needle on your tool belt works.</li>
      <li><span class="tag fixed">FIXED</span> Gates and doors close when you click them again, like the Lumbridge cow field gate.</li>
      <li><span class="tag fixed">FIXED</span> Lumbridge castle stairs no longer leave you stuck upstairs.</li>
      <li><span class="tag fixed">FIXED</span> Capes no longer sink into the Bandos chestplate.</li>
    </ul>
  </section>
</div>

<div class="update">
  <h2>Update 2 &mdash; Quality of life &amp; Halloween</h2>
  <div class="date">October 24 &ndash; November 7, 2026</div>

  <section id="screen">
    <h3><span class="icon">&#9670;</span>Screen &amp; controls</h3>
    <ul>
      <li><span class="tag new">NEW</span> <b>Stretched mode</b>: a button on the Options tab stretches the whole game to fill your window, so everything is big instead of tiny.</li>
      <li><span class="tag changed">CHANGED</span> <b>Zoom with the mouse wheel</b>: no need to hold Alt any more. Lists and panels still scroll as normal.</li>
      <li><span class="tag new">NEW</span> <b>Lobby screen</b>: see your character, ranks, levels and time played before entering the world.</li>
      <li><span class="tag new">NEW</span> <b>Saved accounts</b>: up to 3 account cards on the login screen. Click one to log in instantly.</li>
      <li><span class="tag changed">CHANGED</span> <b>New Welcome window</b> at login: what's running (double XP, double drops, events) and your tasks, all clickable.</li>
      <li><span class="tag new">NEW</span> <b>Event countdown</b>: a small box at the top of the screen counts down double XP and double drops.</li>
      <li><span class="tag new">NEW</span> <b>Pin a task</b>: pin your Reaper task, contract or daily task to the corner of your screen to watch its progress.</li>
      <li><span class="tag changed">CHANGED</span> <b>New red &amp; black interface</b> and reaper-themed donator ranks: Lost Soul, Wraith, Phantom, Shade, Revenant, Reaper and Death.</li>
    </ul>
  </section>

  <section id="panels">
    <h3><span class="icon">W</span>Handy windows</h3>
    <ul>
      <li><span class="tag new">NEW</span> <b>Shops panel</b> (<code>::shops</code>): every home shop in one window, in five tabs.</li>
      <li><span class="tag new">NEW</span> <b>Quests panel</b> (<code>::quests</code>): every quest coloured by how far you've got.</li>
      <li><span class="tag new">NEW</span> <b>Item lookup</b> (<code>::whereget</code>): which monsters drop an item and which shops sell it, with chances and prices.</li>
      <li><span class="tag new">NEW</span> <b>Drop tables</b> (<code>::drops</code>): every boss and raid drop with its picture and chance, shown as "1/300".</li>
      <li><span class="tag new">NEW</span> <b>Loot tables on the key chests</b>: right-click any key chest and pick Loot table.</li>
      <li><span class="tag new">NEW</span> <b>Reaper Task window</b> (<code>::reapertask</code>): your boss task, progress, keys and a teleport button.</li>
      <li><span class="tag new">NEW</span> <b>Donator Panel</b> (<code>::donator</code>): your rank, boosts and perks, plus a daily Elite box for Death-rank donators.</li>
      <li><span class="tag new">NEW</span> <b>Bank value</b>: the bank title shows what your bank and total wealth are worth.</li>
      <li><span class="tag new">NEW</span> <b>Death Recap</b>: after dying, see where you died, what killed you and what you left behind.</li>
    </ul>
  </section>

  <section id="skilling">
    <h3><span class="icon">&#9874;</span>Skilling</h3>
    <ul>
      <li><span class="tag new">NEW</span> <b>Ore box and Wood box</b>: 1M each from the home Mining and Woodcutting shops. Each holds 200 ore or logs.</li>
      <li><span class="tag new">NEW</span> <b>Metal Bank</b>: a chest that stores ores and bars separately from your bank. The home furnace and anvils use it directly.</li>
      <li><span class="tag changed">CHANGED</span> <b>Rocks never run out</b>: click once and mine until your bag is full.</li>
      <li><span class="tag changed">CHANGED</span> <b>Faster mithril, adamant and rune mining</b>: twice as fast as before.</li>
      <li><span class="tag new">NEW</span> <b>Upgradeable tool belt</b>: add your best hatchet and pickaxe to the tool belt so they need no bag space.</li>
      <li><span class="tag new">NEW</span> <b>Skilling Contracts</b> (<code>::contracts</code>): pick a contract matched to your levels for coins and rewards.</li>
      <li><span class="tag new">NEW</span> <b>Halloween AFK Tree</b>: chop forever for candy and a chance at mystery boxes.</li>
    </ul>
  </section>

  <section id="rewards">
    <h3><span class="icon">$</span>Bosses, raids &amp; rewards</h3>
    <ul>
      <li><span class="tag changed">CHANGED</span> <b>Easier boss uniques</b>: rare boss drops are 3 times more likely.</li>
      <li><span class="tag changed">CHANGED</span> <b>Easier raid uniques</b>: Theatre of Blood and Chambers of Xeric chests give a unique 1 in 5.</li>
      <li><span class="tag new">NEW</span> <b>Skip to TzTok-Jad</b>: Phantom donators and up can go straight to Jad in the Fight Caves.</li>
      <li><span class="tag new">NEW</span> <b>Smiddi's Dragon &amp; Barrows shop</b>: dragon armour and all four Barrows sets.</li>
      <li><span class="tag new">NEW</span> <b>Blackjack</b> (<code>::blackjack name amount</code>): play another player for coins.</li>
      <li><span class="tag new">NEW</span> <b>Happy Halloween! box</b>: every Halloween cosmetic in one box.</li>
    </ul>
  </section>

  <section id="community">
    <h3><span class="icon">&#9733;</span>Website &amp; community</h3>
    <ul>
      <li><span class="tag new">NEW</span> <b>This website</b>: forums, community posts, profiles and live chat with friends.</li>
      <li><span class="tag new">NEW</span> <b>Game and forums linked</b>: type <code>::forums</code> in game for a code, and your profile shows your levels and ranks.</li>
      <li><span class="tag new">NEW</span> <b>Player Guide</b>: a full guide from your first login to raids. See the Guide tab.</li>
    </ul>
  </section>

  <section id="fixes">
    <h3><span class="icon">&#10003;</span>Fixes</h3>
    <ul>
      <li><span class="tag fixed">FIXED</span> <b>Dungeoneering is easy to start</b>: the entrance makes a party for you and gives you a Ring of kinship.</li>
      <li><span class="tag fixed">FIXED</span> <b>Tool belt tools work everywhere</b>: the belt's pickaxe, knife, chisel and tinderbox now work on rocks, logs and gems.</li>
    </ul>
  </section>
</div>

`;
