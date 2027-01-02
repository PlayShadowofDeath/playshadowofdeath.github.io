// The Soulblade guide shown on #/guides. Built, not tested in the game yet.
window.soulGuideHtml = function (fresh) {
  const img = (f, alt) => `<img src="img/guides/${f}.jpg?t=${fresh}" alt="${alt}" loading="lazy">`;
  return `
  <div class="sg-hero">${img('shadow-knight', 'The Shadow Knight')}
    <div class="sg-cap"><h3>Soul of the Shadow Knight</h3><p>A quest, a sword that grows with you, and a captain who never wanted to leave.</p></div></div>
  <div class="sg-chips"><span class="sg-chip">Needs <b>combat level 70</b></span><span class="sg-chip">Takes about <b>30 to 45 minutes</b></span><span class="sg-chip">Reward: <b>Soulblade</b>, 3 Quest Points, 50,000,000 coins, 2 spins</span><span class="sg-chip">Start: <b>Captain Vaelor</b>, home island</span></div>
  <p class="muted">The quest and the sword are built but not tested in the game yet. Numbers may change.</p>

  <h3 class="sg-h">The quest, step by step</h3>
  <ol class="sg-steps">
    <li><b class="t">Talk to Captain Vaelor</b>He stands on the home island, next to two odd stones. He gives you a <b>Cracked Hilt</b> and a <b>Soul Journal</b>. Read the journal at any time and a pop-up shows your next step. The quest is in the Quests tab too, with a teleport button.</li>
    <li><b class="t">Find four soul fragments</b>Each one holds the last memory of a fallen Shadow Knight.
      <div class="sg-frag">
        <div><h4>Rage</h4>Kill any <b>demon</b>.<small>Fill: 40 demons</small></div>
        <div><h4>Sorrow</h4>Mine the <b>Weeping stone</b> by Vaelor (30 Mining).<small>Fill: 40 undead</small></div>
        <div><h4>Hunger</h4>Kill any monster of <b>combat level 20 or more</b>.<small>Fill: 60 such monsters</small></div>
        <div><h4>Silence</h4>Use the <b>Silent stone</b> by Vaelor.<small>Fill: 25 dragons</small></div>
      </div></li>
    <li><b class="t">Fill them with souls</b>Carry each fragment and kill the right monsters. The journal shows every count. Lose a fragment or the hilt? Vaelor replaces them.</li>
    <li><b class="t">The ritual</b>With all four full, talk to Vaelor or click the <b>Shadow altar</b> beside him. He runs the ritual.</li>
    <li><b class="t">Face the Shadow of Vaelor</b>He calls the shadow and it appears next to you, in the open. It can kill you, but dying to it is safe: you keep everything and respawn as normal. It swings the Awakened Soulblade, gathers the dark for a huge <b>SOUL SLAM</b> every few attacks, and when hurt uses <b>SOUL DRAIN</b> to heal itself. <b>Prayer will not save you from everything:</b> the SOUL SLAM goes straight through Protect from Melee, and on hard mode that prayer only stops half of the other hits. Beat it and take the Shadow's Fragment.</li>
    <li><b class="t">Choose his fate</b>Free Captain Vaelor, or bind him into the blade. Either way you get the Soulblade, and you can give it a name. Lost it? Vaelor gives it back, and it is never lost when you die.</li>
  </ol>
  <div class="sg-note"><b>Hard mode.</b> After the quest, ask Vaelor to call the shadow on hard. It has far more health and hits much harder. Win once for a glowing <b>aura</b> around your blade and a message to the whole server.</div>

  <h3 class="sg-h">The sword</h3>
  <div class="sg-swords"><div>${img('soulblade-sword', 'The Soulblade')}<h4>Soulblade</h4><span class="muted">Soul levels 1 to 10</span></div><div>${img('soulblade-awakened', 'The Awakened Soulblade')}<h4>Awakened Soulblade</h4><span class="muted">After the awakening</span></div></div>
  <p>Every kill with the sword feeds it: soul XP equals the monster's health divided by 10 (at most 10,000 a kill). Right-click it and click <b>Check soul</b> to see its level, paths, healing and awakening progress. A bar on screen shows its progress while you hold it.</p>
  <table class="sg-table"><tr><th>Soul level</th><th>Total soul XP</th><th>What you get</th></tr>
    <tr><td>1</td><td>0</td><td>69 slash, 50 crush, +70 strength, heals 2% of damage dealt</td></tr>
    <tr><td>3</td><td>20,000</td><td>First path opens</td></tr>
    <tr><td>5</td><td>100,000</td><td><b>Soul Rend</b> special attack</td></tr>
    <tr><td>6</td><td>180,000</td><td>Second path opens</td></tr>
    <tr><td>9</td><td>800,000</td><td>Third path opens</td></tr>
    <tr><td>10</td><td>1,200,000</td><td>215 slash, 110 crush, +211 strength, heals 10%. The awakening unlocks</td></tr></table>
  <p>The stats grow evenly between level 1 and level 10, and so does the healing. At level 10 the blade is about a fifth stronger than the best raid weapon.</p>

  <h3 class="sg-h">Soul Rend, the sword's skill</h3>
  <p>From soul level 5, turn on the special attack bar. <b>Soul Rend</b> costs <b>50%</b> special energy. It is a heavy swing that can hit up to <b>1.5 times your top hit</b>, and it heals you for <b>half of the damage</b> it deals.</p>

  <h3 class="sg-h">The three paths</h3>
  <p>At soul levels 3, 6 and 9 the sword opens a path. Right-click the sword, click <b>Paths</b>, then <b>Choose my next path</b>. Every choice has a good side and a price, and <b>all three choices stack</b>. Total bonus damage never goes over +40%.</p>
  <div class="sg-paths">
    <div class="sg-path"><span class="lvl">Choice 1, level 3</span><h4>Hungry</h4><p class="sg-pro">+25% soul XP from kills</p><p class="sg-con">Strength bonus 10% lower</p><h4>Furious</h4><p class="sg-pro">Strength bonus 10% higher</p><p class="sg-con">25% less soul XP</p></div>
    <div class="sg-path"><span class="lvl">Choice 2, level 6</span><h4>Hunter</h4><p class="sg-pro">+15% damage on your Slayer task</p><p class="sg-con">10% less damage on bosses</p><h4>Giant-slayer</h4><p class="sg-pro">+15% damage on bosses (2,300+ health)</p><p class="sg-con">10% less on normal monsters</p></div>
    <div class="sg-path"><span class="lvl">Choice 3, level 9</span><h4>Reaper</h4><p class="sg-pro">Heal 3% more of every hit</p><p class="sg-con">You take 10% more damage</p><h4>Guardian</h4><p class="sg-pro">You take 5% less damage</p><p class="sg-con">You deal 10% less damage</p></div>
  </div>
  <p class="muted">Changed your mind? Click <b>Paths</b>, then <b>Forget my paths</b>, for 5,000,000 coins.</p>

  <h3 class="sg-h">Where to find the monsters</h3>
  <p>Open <b>F1 &gt; Teleports</b>. Every place below is a teleport. A monster can count for more than one fragment (a dragon is also a monster of combat 20+).</p>
  <table class="sg-table"><tr><th>Fragment</th><th>What counts</th><th>Teleport to</th></tr>
  <tr><td><b>Rage</b> (40)</td><td>Any monster with &ldquo;demon&rdquo; in its name</td><td><b>Monsters tab &gt; Demons</b> (easiest). Also Bosses tab: Tormented Demons, Dark Demon, Demonic Gorillas. Monsters tab &gt; Slayer: Taverley Slayer Dungeon, Brimhaven Dungeon</td></tr>
  <tr><td><b>Sorrow</b> (40)</td><td>Skeletons, zombies, ghosts, banshees, shades, wraiths, revenants</td><td>Monsters tab &gt; Slayer: Edgeville Dungeon (easiest), Slayer Tower (stronger players)</td></tr>
  <tr><td><b>Hunger</b> (60)</td><td>Any monster of combat level 20 or more</td><td>Monsters tab &gt; Training: Yaks, Experiments, Goraks. Rock Crabs and the Bandit Camp are too weak</td></tr>
  <tr><td><b>Silence</b> (25)</td><td>Any monster with &ldquo;dragon&rdquo; in its name, baby dragons too</td><td>Monsters tab &gt; Dragons: Green (baby dragons, the gentlest start), Blue, Black, Red, Metal, Frost, Adamant and Rune</td></tr></table>
  <p class="muted">Written from the teleport menus, not tested in the game yet.</p>

  <h3 class="sg-h">The awakening</h3>
  <p>At soul level 10, the sword can awaken. After reaching level 10 you must, with the sword in hand:</p>
  <table class="sg-table"><tr><th>Task</th><th>Amount</th></tr><tr><td>Kill bosses (2,300+ health)</td><td>5</td></tr><tr><td>Kill mega bosses (10,000+ health)</td><td>3</td></tr><tr><td>Finish a raid</td><td>1</td></tr></table>
  <p>Check soul shows your progress. When it is full, carry the sword in your backpack (not wielded), talk to Vaelor and click <b>Awaken my blade</b>. It becomes the <b>Awakened Soulblade</b> with <b>+10% attack and strength</b>, and the whole server hears about it.</p>
  <p class="muted">Tip: the sword keeps its level if you lose it. Vaelor can always give it back.</p>`;
};
