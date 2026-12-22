var WORLD_ADMINS = ["Lokopoko", "DraugrStudios"];

// =====================================================================
// JUJUTSU BLOXD (JJK) - Complete Addon (all characters, moves, domains)
// =====================================================================
// Pick sorcerers with /jjk. Right-click moves. Full CE for Domain Expansions.
// Domain clashes, grades, natural curse spawning, Sukuna's fingers, cursed armory.
// =====================================================================

var jjkModName = "Jujutsu Bloxd",
  jjkCategory = "jjksorcerers",
  jjkAdmins = Array.isArray(WORLD_ADMINS) ? WORLD_ADMINS : ["Admin"],
  jjkBaseHealth = 100,
  jjkHpPerGrade = 15,
  jjkHpPerFinger = 5,
  jjkBaseCe = 100,
  jjkFingerCe = 10,
  jjkMaxFingers = 20,
  jjkRegenPerSec = 5,
  jjkBlackFlashChance = 0.04,
  jjkDomainSize = 18,
  jjkArmorPierce = !0,
  jjkPurpleErases = !0,
  jjkPurpleRestoreSec = 20,
  jjkCutscenes = !0,
  jjkCutsceneRadius = 35,
  jjkModels = !0,
  jjkPvP = !0,
  jjkCursesOn = !0,
  jjkCurseEverySec = 8,
  jjkCursesPerPlayer = 3,
  jjkCursesMax = 14,
  jjkCursesOnlyNearSorcerers = !0,
  jjkAutoTutorial = !0,
  jjkFingerItem = "Bone",
  jjkArmorSlotFrom = 36,
  jjkArmorSlotTo = 39,
  jjkPieces = ["Helmet", "Chestplate", "Leggings", "Boots"],
  jjkSets = {
    "Simple Domain": {
      base: "Iron",
      color: "#c7d2fe",
      price: 120,
      hp: 20,
      desc: "Reduces damage taken inside domains by 30%. Protects against sure-hit effects.",
    },
    "Falling Blossom": {
      base: "Gold",
      color: "#fbcfe8",
      price: 180,
      hp: 20,
      desc: "15% damage reduction. 35% chance to counter-attack when hit for 30 damage.",
      counter: 30,
    },
    "Heavenly Restriction": {
      base: "Diamond",
      color: "#fed7aa",
      price: 280,
      hp: 40,
      melee: 1.2,
      desc: "+20% melee damage, +40 Max Health, permanent Speed II, takes 15% less damage.",
    },
  },
  jjkGear = {
    spear: {
      item: "Moonstone Spear",
      price: 140,
      bonus: 15,
      cd: 8e3,
      desc: "Inverted Spear of Heaven.\n+15 melee damage. Hits cancel Infinity, dispel shikigami, and shatter active domains. Right-click to dash and nullify.",
    },
    cloud: {
      item: "Iron Sword",
      price: 110,
      bonus: 12,
      cd: 7e3,
      desc: "Playful Cloud.\nPure physical power (+12 melee damage, massive knockback). Right-click to spin and strike all nearby enemies.",
    },
    katana: {
      item: "Diamond Sword",
      price: 160,
      bonus: 0,
      cd: 8e3,
      desc: "Split Soul Katana.\nCuts through the soul: +30% melee damage and ignores armor. Hits cause lingering soul bleed. Right-click to slash through enemies.",
    },
  },
  jjkGrades = [
    { name: "Grade 4", pts: 0, color: "#9ca3af" },
    { name: "Grade 3", pts: 15, color: "#60a5fa" },
    { name: "Grade 2", pts: 45, color: "#4ade80" },
    { name: "Grade 1", pts: 100, color: "#facc15" },
    { name: "Special Grade", pts: 220, color: "#f87171" },
  ],
  jjkCurseTypes = {
    "Grade 4": {
      hp: 45,
      dmg: 10,
      pts: 1,
      coins: [1, 3],
      finger: 0,
      color: "#9ca3af",
      scale: 0.85,
      speed: 1,
    },
    "Grade 3": {
      hp: 90,
      dmg: 18,
      pts: 2,
      coins: [2, 6],
      finger: 0.08,
      color: "#60a5fa",
      scale: 1,
      speed: 1.1,
    },
    "Grade 2": {
      hp: 170,
      dmg: 28,
      pts: 4,
      coins: [5, 12],
      finger: 0.18,
      color: "#4ade80",
      scale: 1.25,
      speed: 1.15,
      minGrade: 1,
    },
    "Grade 1": {
      hp: 320,
      dmg: 42,
      pts: 8,
      coins: [12, 25],
      finger: 0.35,
      color: "#facc15",
      scale: 1.55,
      speed: 1.25,
      minGrade: 2,
      dash: !0,
    },
    "Special Grade": {
      hp: 700,
      dmg: 65,
      pts: 20,
      coins: [30, 60],
      finger: 1,
      color: "#f87171",
      scale: 2.4,
      speed: 1.1,
      minGrade: 3,
      boss: !0,
      erupt: 55,
    },
  },
  jjkTechniques = {
    Sukuna: {
      image: "Red Glazed Terracotta",
      title: "Ryomen Sukuna",
      sub: "King of Curses",
      color: "#ff3b3b",
      blurb:
        "High damage, slashing attacks, fire arrow, and Malevolent Shrine.",
      ceBonus: 20,
      moves: [
        "Dismantle",
        "Cleave",
        "Fuga",
        "Reverse Cursed Technique",
        "Malevolent Shrine",
      ],
    },
    Gojo: {
      image: "Light Blue Glazed Terracotta",
      title: "Satoru Gojo",
      sub: "The Strongest",
      color: "#7fc4ff",
      blurb: "Infinity defense, space manipulation, and Infinite Void.",
      moves: ["Blue", "Red", "Hollow Purple", "Infinity", "Infinite Void"],
    },
    Megumi: {
      image: "Purple Glazed Terracotta",
      title: "Megumi Fushiguro",
      sub: "Ten Shadows",
      color: "#b9a8ff",
      blurb: "Summon shikigami and trap enemies in Chimera Shadow Garden.",
      moves: [
        "Divine Dogs",
        "Nue",
        "Max Elephant",
        "Shadow Step",
        "Mahoraga",
        "Chimera Shadow Garden",
      ],
    },
    Yuji: {
      image: "Lime Glazed Terracotta",
      title: "Yuji Itadori",
      sub: "Tiger of West Junior High",
      color: "#ff8080",
      blurb: "Close combat, guaranteed Black Flash, high health.",
      tough: 0.85,
      blackFlash: 0.12,
      moves: [
        "Divergent Fist",
        "Manji Kick",
        "Black Flash",
        "Cursed Rush",
        "Earthquake Slam",
      ],
    },
    Todo: {
      image: "Orange Glazed Terracotta",
      title: "Aoi Todo",
      sub: "Boogie Woogie",
      color: "#ffb04f",
      blurb: "Swap places with enemies and unleash team combos.",
      melee: 1.15,
      moves: ["Boogie Woogie", "Brother's Fist", "Clap Barrage"],
    },
    Yuta: {
      image: "Pink Glazed Terracotta",
      title: "Yuta Okkotsu",
      sub: "Special Grade Sorcerer",
      color: "#f472b6",
      blurb: "Copy enemy techniques, summon Rika, and use Cursed Speech.",
      moves: [
        "Copy",
        "Cursed Speech",
        "Pure Love",
        "Summon Rika",
        "Authentic Mutual Love",
      ],
    },
    Hakari: {
      image: "Yellow Glazed Terracotta",
      title: "Kinji Hakari",
      sub: "Restless Gambler",
      color: "#ffe066",
      blurb: "Gambling domain expansion with infinite CE on Jackpot.",
      moves: [
        "Rough Energy",
        "Shutter Doors",
        "Lucky Rush",
        "Idle Death Gamble",
      ],
    },
  },
  jjkLooks = {
    Sukuna: {
      HeadMesh: [
        "Box",
        {
          width: 0.52,
          height: 0.08,
          depth: 0.52,
          diffuseColor: [255, 59, 59],
          emissiveColor: [200, 30, 30],
        },
        [0, 0.1, 0],
      ],
      TorsoNode: [
        "ParticleEmitter",
        {
          texture: "drift",
          minLifeTime: 0.8,
          maxLifeTime: 1.4,
          minEmitPower: 0.3,
          maxEmitPower: 0.8,
          minSize: 0.3,
          maxSize: 0.7,
          gravity: [0, 0, 0],
          velocityGradients: [
            { timeFraction: 0, factor: 1, factor2: 1 },
            { timeFraction: 1, factor: 0.3, factor2: 0.3 },
          ],
          colorGradients: [
            [255, 20, 20, 1],
            [180, 0, 0, 0.6],
            [0, 0, 0, 0],
          ],
          blendMode: 1,
          width: 0.8,
          height: 1.4,
          depth: 0.8,
          emitRate: 6,
          dir1: [-0.3, 0.6, -0.3],
          dir2: [0.3, 1, 0.3],
          hideDist: 100,
        },
        [0, 0, 0],
      ],
    },
    Gojo: {
      HeadMesh: [
        "Box",
        {
          width: 0.52,
          height: 0.1,
          depth: 0.52,
          diffuseColor: [240, 245, 255],
          emissiveColor: [180, 200, 255],
        },
        [0, 0.08, 0],
      ],
      TorsoNode: [
        "ParticleEmitter",
        {
          texture: "glint",
          minLifeTime: 0.4,
          maxLifeTime: 0.8,
          minEmitPower: 0.2,
          maxEmitPower: 0.6,
          minSize: 0.08,
          maxSize: 0.18,
          gravity: [0, 0, 0],
          velocityGradients: [
            { timeFraction: 0, factor: 1, factor2: 1 },
            { timeFraction: 1, factor: 0.3, factor2: 0.3 },
          ],
          colorGradients: [
            [127, 196, 255, 1],
            [70, 140, 255, 0.6],
            [0, 0, 0, 0],
          ],
          blendMode: 2,
          width: 0.8,
          height: 1.4,
          depth: 0.8,
          emitRate: 5,
          dir1: [-0.3, 0.6, -0.3],
          dir2: [0.3, 1, 0.3],
          hideDist: 100,
        },
        [0, 0, 0],
      ],
    },
    Megumi: {
      HeadMesh: [
        "Box",
        {
          width: 0.52,
          height: 0.08,
          depth: 0.52,
          diffuseColor: [185, 168, 255],
          emissiveColor: [120, 100, 200],
        },
        [0, 0.08, 0],
      ],
    },
    Yuji: {
      HeadMesh: [
        "Box",
        {
          width: 0.52,
          height: 0.08,
          depth: 0.52,
          diffuseColor: [255, 128, 128],
          emissiveColor: [200, 80, 80],
        },
        [0, 0.08, 0],
      ],
    },
    Todo: {
      HeadMesh: [
        "Box",
        {
          width: 0.52,
          height: 0.08,
          depth: 0.52,
          diffuseColor: [255, 176, 79],
          emissiveColor: [200, 120, 40],
        },
        [0, 0.08, 0],
      ],
    },
    Yuta: {
      HeadMesh: [
        "Box",
        {
          width: 0.52,
          height: 0.08,
          depth: 0.52,
          diffuseColor: [244, 114, 182],
          emissiveColor: [200, 80, 140],
        },
        [0, 0.08, 0],
      ],
    },
    Hakari: {
      HeadMesh: [
        "Box",
        {
          width: 0.52,
          height: 0.08,
          depth: 0.52,
          diffuseColor: [255, 224, 102],
          emissiveColor: [200, 170, 50],
        },
        [0, 0.08, 0],
      ],
    },
  },
  jjkMoves = {
    Dismantle: {
      item: "Red Terracotta",
      hud: "DISMANTLE",
      cost: 15,
      cd: 1200,
      dmg: 35,
      range: 22,
      desc: "Ranged slash attack that cuts through enemies.\nCan trigger Black Flash.",
    },
    Cleave: {
      item: "Red Glazed Terracotta",
      hud: "CLEAVE",
      cost: 30,
      cd: 2800,
      dmg: 75,
      range: 5.5,
      desc: "Devastating close-range slash adjusted to target's toughness.\nCan trigger Black Flash.",
    },
    Fuga: {
      item: "Fire Charge",
      hud: "FUGA",
      cost: 45,
      cd: 8e3,
      dmg: 120,
      range: 30,
      desc: "Opens the divine flame and fires a devastating fire arrow that incinerates everything in its path.",
    },
    "Reverse Cursed Technique": {
      item: "Gold Nugget",
      hud: "RCT",
      cost: 35,
      cd: 4500,
      heal: 45,
      desc: "Heals wounds using positive cursed energy.",
    },
    "Malevolent Shrine": {
      item: "Red Wool",
      hud: "DOMAIN",
      cost: 100,
      cd: 3e4,
      time: 18e3,
      burnout: 8e3,
      dmg: 28,
      hits: 4,
      domain: !0,
      wall: "Red Concrete",
      accent: "Black Concrete",
      title: "Domain Expansion: Malevolent Shrine",
      desc: "An open domain that relentlessly slashes everything within range with Cleave and Dismantle.",
    },
    Blue: {
      item: "Light Blue Terracotta",
      hud: "BLUE",
      cost: 20,
      cd: 2200,
      dmg: 10,
      burst: 40,
      desc: "Cursed Technique Lapse: Blue.\nCreates a vacuum that pulls in nearby enemies and explodes.",
    },
    Red: {
      item: "Red Concrete",
      hud: "RED",
      cost: 35,
      cd: 4200,
      dmg: 85,
      desc: "Cursed Technique Reversal: Red.\nUnleashes an explosive wave of divergent force, sending enemies flying.",
    },
    "Hollow Purple": {
      item: "Purple Glazed Terracotta",
      hud: "PURPLE",
      cost: 60,
      cd: 12e3,
      dmg: 170,
      desc: "Secret Art: Hollow Purple.\nCombines Red and Blue into a singularity of pure mass that erases everything in its path.",
    },
    Infinity: {
      item: "Glass",
      hud: "INFINITY",
      cost: 25,
      cd: 1e4,
      time: 6e3,
      desc: "Brings the concept of Infinity into reality. Prevents all incoming attacks from reaching you for 6 seconds.",
    },
    "Infinite Void": {
      item: "Light Blue Wool",
      hud: "DOMAIN",
      cost: 100,
      cd: 3e4,
      time: 16e3,
      burnout: 8e3,
      dmg: 14,
      hits: 2,
      stun: !0,
      domain: !0,
      wall: "Black Concrete",
      accent: "Light Blue Concrete",
      title: "Domain Expansion: Infinite Void",
      desc: "Traps all targets in the inner world of Limitless, flooding their minds with infinite information and paralyzing them.",
    },
    "Divine Dogs": {
      item: "Bone",
      hud: "DOGS",
      cost: 25,
      cd: 6e3,
      dmg: 22,
      time: 25e3,
      desc: "Summons two Divine Dogs that hunt down your enemies.",
    },
    Nue: {
      item: "Feather",
      hud: "NUE",
      cost: 30,
      cd: 3500,
      dmg: 45,
      desc: "Summons the winged shikigami Nue to dive-bomb and electrocute enemies from above.",
    },
    "Max Elephant": {
      item: "Water Bucket",
      hud: "ELEPHANT",
      cost: 40,
      cd: 6e3,
      dmg: 70,
      desc: "Drops Max Elephant from the sky, releasing a crushing torrent of pressurized water.",
    },
    "Shadow Step": {
      item: "Obsidian",
      hud: "SHADOW",
      cost: 15,
      cd: 2e3,
      desc: "Submerge into shadows and emerge at target location. Inside Chimera Shadow Garden, this has no cooldown.",
    },
    Mahoraga: {
      item: "Diamond Sword",
      hud: "MAHORAGA",
      cost: 70,
      cd: 2e4,
      time: 3e4,
      hp: 500,
      dmg: 65,
      desc: "With this treasure, I summon... Eight-Handled Sword Divergent Sila Divine General Mahoraga. Adapts to all attacks.",
    },
    "Chimera Shadow Garden": {
      item: "Purple Wool",
      hud: "DOMAIN",
      cost: 100,
      cd: 3e4,
      time: 18e3,
      burnout: 8e3,
      dmg: 18,
      hits: 3,
      domain: !0,
      wall: "Black Concrete",
      accent: "Purple Concrete",
      title: "Domain Expansion: Chimera Shadow Garden",
      desc: "Floods the area with fluid shadow, enhancing Ten Shadows and constantly striking trapped targets.",
    },
    "Divergent Fist": {
      item: "Lime Terracotta",
      hud: "DIVERGENT",
      cost: 15,
      cd: 1400,
      dmg: 30,
      dmg2: 35,
      desc: "A punch infused with cursed energy that hits twice, creating an unpredictable delayed impact.\nCan trigger Black Flash.",
    },
    "Manji Kick": {
      item: "Lime Glazed Terracotta",
      hud: "MANJI KICK",
      cost: 25,
      cd: 2600,
      dmg: 55,
      desc: "A fast acrobatic leaping kick that shatters armor.\nCan trigger Black Flash.",
    },
    "Black Flash": {
      item: "Obsidian",
      hud: "FOCUS",
      cost: 20,
      cd: 5e3,
      desc: "Enters extreme concentration. Your next melee attack within 6 seconds is GUARANTEED to be a Black Flash (x2.5 damage).",
    },
    "Cursed Rush": {
      item: "Red Glazed Terracotta",
      hud: "RUSH",
      cost: 35,
      cd: 3800,
      dmg: 18,
      final: 60,
      desc: "Rushes target with a rapid barrage of cursed-energy punches followed by a devastating finisher.\nCan trigger Black Flash.",
    },
    "Earthquake Slam": {
      item: "Brown Concrete",
      hud: "SLAM",
      cost: 40,
      cd: 5e3,
      dmg: 80,
      desc: "Leaps high into the air and slams down with raw physical power, causing a massive shockwave.",
    },
    "Boogie Woogie": {
      item: "Orange Terracotta",
      hud: "SWAP",
      cost: 10,
      cd: 1200,
      desc: "Clap your hands to instantly swap positions with your target. Disorients enemies.",
    },
    "Brother's Fist": {
      item: "Orange Glazed Terracotta",
      hud: "FIST",
      cost: 25,
      cd: 2400,
      dmg: 65,
      desc: "A crushing punch backed by 530,000 IQ mental calculations.\nCan trigger Black Flash.",
    },
    "Clap Barrage": {
      item: "Gold Block",
      hud: "BARRAGE",
      cost: 45,
      cd: 6e3,
      dmg: 25,
      final: 75,
      desc: "Repeatedly swaps and strikes target before finishing with an overhead smash.\nCan trigger Black Flash.",
    },
    Copy: {
      item: "Pink Terracotta",
      hud: "COPY",
      cost: 20,
      cd: 4e3,
      desc: "Copy any technique used near you within the last 30 seconds. Right-click again to cast the copied move.",
    },
    "Cursed Speech": {
      item: "Pink Glazed Terracotta",
      hud: "SPEECH",
      cost: 25,
      cd: 3200,
      dmg: 30,
      stun: 1400,
      range: 12,
      desc: "Speaks words infused with cursed energy: 'DON'T MOVE' - paralyzes and damages all enemies in front of you.",
    },
    "Pure Love": {
      item: "Magenta Glazed Terracotta",
      hud: "PURE LOVE",
      cost: 55,
      cd: 1e4,
      dmg: 140,
      range: 28,
      width: 2.2,
      desc: "Fires a devastating beam of pure concentrated cursed energy alongside Rika.",
    },
    "Summon Rika": {
      item: "Pink Ceramic",
      hud: "RIKA",
      cost: 50,
      cd: 15e3,
      time: 3e4,
      hp: 450,
      dmg: 50,
      desc: "Summons the Queen of Curses, Rika, to fight alongside you and pummel your foes.",
    },
    "Authentic Mutual Love": {
      item: "Pink Wool",
      hud: "DOMAIN",
      cost: 100,
      cd: 3e4,
      time: 18e3,
      burnout: 8e3,
      dmg: 24,
      hits: 3,
      domain: !0,
      wall: "Pink Concrete",
      accent: "Black Concrete",
      title: "Domain Expansion: Authentic Mutual Love",
      desc: "Traps targets inside a landscape of infinite katanas, unleashing non-stop sword strikes with infinite CE.",
    },
    "Rough Energy": {
      item: "Yellow Terracotta",
      hud: "ENERGY",
      cost: 15,
      cd: 1200,
      dmg: 20,
      shots: 3,
      desc: "Fires serrated rough cursed energy projectiles that cut and sting.",
    },
    "Shutter Doors": {
      item: "Iron Block",
      hud: "DOORS",
      cost: 25,
      cd: 3e3,
      dmg: 45,
      desc: "Summons train shutter doors that slam shut on target, trapping and crushing them.",
    },
    "Lucky Rush": {
      item: "Yellow Glazed Terracotta",
      hud: "RUSH",
      cost: 30,
      cd: 3400,
      dmg: 50,
      desc: "Gambles on a lucky strike. Rolls a number between 1 and 7 (rolls 5+ deal x1.5 damage, roll 7 deals x3 JACKPOT damage).",
    },
    "Idle Death Gamble": {
      item: "Yellow Wool",
      hud: "DOMAIN",
      cost: 100,
      cd: 3e4,
      time: 22e3,
      burnout: 1e4,
      domain: !0,
      luck: 0.2,
      jackpot: 25e3,
      wall: "Yellow Concrete",
      accent: "Black Concrete",
      title: "Domain Expansion: Idle Death Gamble",
      desc: "Opens a pachinko domain. Hits raise your odds. Match 3 numbers for a JACKPOT: 25s of immortality and infinite CE.",
    },
  },
  jjk = {},
  jjkSaves = {},
  jjkDomains = [],
  jjkDomainCells = {},
  jjkErased = [],
  jjkErasedCells = {},
  jjkSpirits = {},
  jjkShiki = {},
  jjkSpawning = !1,
  jjkNextSpawn = 0,
  jjkTickN = 0,
  jjkFingers = {},
  jjkFingerNext = 1,
  jjkFrozen = {},
  jjkLocked = {},
  jjkCams = {},
  jjkAbilityHit = !1,
  jj_0 = (j, e) => [j[0] + e[0], j[1] + e[1], j[2] + e[2]],
  jj_1 = (j, e) => [j[0] - e[0], j[1] - e[1], j[2] - e[2]],
  jj_2 = (j, e) => [j[0] * e, j[1] * e, j[2] * e],
  jj_3 = (j, e) => j[0] * e[0] + j[1] * e[1] + j[2] * e[2],
  jj_4 = (j) => Math.sqrt(j[0] * j[0] + j[1] * j[1] + j[2] * j[2]),
  jj_5 = (j) => {
    var e = jj_4(j);
    return 0 === e ? [0, 0, 0] : [j[0] / e, j[1] / e, j[2] / e];
  },
  jj_6 = (j, e) => [
    j[1] * e[2] - j[2] * e[1],
    j[2] * e[0] - j[0] * e[2],
    j[0] * e[1] - j[1] * e[0],
  ],
  jj_7 = (j, e) => j + Math.random() * (e - j),
  jj_8 = () => {
    var j = 2 * Math.PI * Math.random(),
      e = 2 * Math.random() - 1,
      t = Math.sqrt(1 - e * e);
    return [t * Math.cos(j), e, t * Math.sin(j)];
  },
  jj_9 = (j) => {
    var e = Math.abs(j[1]) > 0.9 ? [0, 0, 1] : [0, 1, 0],
      t = jj_5(jj_6(j, e));
    return { dir: j, right: t, up: jj_5(jj_6(t, j)) };
  },
  jj_a = (j, e) => {
    var t = Math.cos(e),
      r = Math.sin(e);
    return jj_0(jj_2(j.right, t), jj_2(j.up, r));
  },
  jj_b = (j, e, t) => [
    j[0] + (e[0] - j[0]) * t,
    j[1] + (e[1] - j[1]) * t,
    j[2] + (e[2] - j[2]) * t,
  ],
  jj_c = [
    [255, 255, 255, 1],
    [255, 255, 255, 0],
  ],
  jj_d = [
    [255, 80, 80, 1],
    [200, 20, 20, 0.8],
    [80, 0, 0, 0],
  ],
  jj_e = [
    [255, 40, 40, 1],
    [180, 0, 0, 0.8],
    [0, 0, 0, 0],
  ],
  jj_f = [
    [20, 20, 20, 1],
    [10, 10, 10, 0.8],
    [0, 0, 0, 0],
  ],
  jj_g = [
    [255, 220, 180, 1],
    [255, 120, 40, 0.8],
    [80, 20, 0, 0],
  ],
  jj_h = [
    [255, 160, 40, 1],
    [200, 60, 10, 0.8],
    [50, 0, 0, 0],
  ],
  jj_i = [
    [255, 200, 80, 1],
    [220, 110, 20, 0.8],
    [60, 20, 0, 0],
  ],
  jj_j = [
    [160, 150, 140, 0.8],
    [100, 95, 90, 0.4],
    [0, 0, 0, 0],
  ],
  jj_k = [
    [255, 224, 102, 1],
    [220, 170, 40, 0.8],
    [60, 40, 0, 0],
  ],
  jj_l = [
    [255, 40, 40, 1],
    [160, 10, 10, 0.6],
    [0, 0, 0, 0],
  ],
  jj_m = [
    [160, 80, 220, 0.9],
    [90, 30, 150, 0.5],
    [0, 0, 0, 0],
  ],
  jj_n = [
    [127, 196, 255, 1],
    [70, 140, 255, 0.8],
    [10, 30, 100, 0],
  ],
  jj_o = [
    [210, 140, 255, 1],
    [150, 60, 230, 0.8],
    [40, 10, 80, 0],
  ],
  jj_p = [
    [240, 245, 255, 1],
    [180, 210, 255, 0.8],
    [50, 80, 150, 0],
  ],
  jj_q = [
    [30, 20, 40, 1],
    [15, 10, 25, 0.8],
    [0, 0, 0, 0],
  ],
  jj_r = [
    [120, 180, 255, 1],
    [50, 100, 220, 0.6],
    [0, 0, 0, 0],
  ],
  jj_s = [
    [180, 160, 230, 1],
    [120, 90, 190, 0.8],
    [30, 10, 60, 0],
  ],
  jj_t = [
    [255, 240, 120, 1],
    [240, 180, 30, 0.8],
    [80, 40, 0, 0],
  ],
  jj_u = [
    [140, 210, 255, 1],
    [60, 140, 240, 0.8],
    [10, 30, 100, 0],
  ],
  jj_v = [
    [200, 230, 255, 1],
    [100, 160, 240, 0.8],
    [0, 0, 0, 0],
  ],
  jj_w = [
    [120, 255, 180, 1],
    [40, 190, 110, 0.8],
    [0, 50, 20, 0],
  ],
  jj_x = [
    [255, 140, 200, 1],
    [220, 60, 150, 0.8],
    [60, 10, 40, 0],
  ],
  jj_y = (j) => {
    var e = parseInt(j.slice(1, 3), 16),
      t = parseInt(j.slice(3, 5), 16),
      r = parseInt(j.slice(5, 7), 16);
    return [
      [e, t, r, 1],
      [Math.round(0.7 * e), Math.round(0.7 * t), Math.round(0.7 * r), 0.8],
      [0, 0, 0, 0],
    ];
  },
  jj_z = (j) => {
    try {
      api.spawnParticle(
        Object.assign(
          {
            pos1: j.p1,
            pos2: j.p2 || j.p1,
            dir1: j.d1 || [-0.5, 0.5, -0.5],
            dir2: j.d2 || [0.5, 1, 0.5],
            minEmitPower: j.pow[0],
            maxEmitPower: j.pow[1],
            minSize: j.size[0],
            maxSize: j.size[1],
            minLifeTime: j.life[0],
            maxLifeTime: j.life[1],
            gravity: j.grav || [0, 0, 0],
            velocityGradients: [
              { timeFraction: 0, factor: 1, factor2: 1 },
              {
                timeFraction: 1,
                factor: j.drag ? 1 - j.drag : 0.2,
                factor2: j.drag ? 1 - j.drag : 0.2,
              },
            ],
            colorGradients: j.cols,
            blendMode: void 0 === j.blend ? 2 : j.blend,
            hideDist: 120,
          },
          j.tex ? { texture: j.tex } : {},
        ),
        j.n,
      );
    } catch (j) {}
  },
  jj_10 = (j, e, t, r) => {
    var a = jj_9(e);
    for (let e = -1; e <= 1; e += 0.1) {
      var i = jj_0(
        j,
        jj_0(
          jj_2(a.right, e * t),
          jj_2(a.up, Math.sin((e + 1) * Math.PI) * r * 0.35),
        ),
      );
      (jj_z({
        tex: "generic_2",
        p1: i,
        pow: [0, 0.2],
        size: [0.18, 0.35],
        life: [0.12, 0.18],
        n: 2,
        cols: jj_c,
      }),
        jj_z({
          tex: "critical_hit",
          p1: i,
          pow: [0.5, 2],
          size: [0.05, 0.12],
          life: [0.25, 0.45],
          n: 2,
          cols: jj_d,
        }));
    }
  },
  jj_11 = (j, e, t, r, a) => {
    var i = Math.max(2, Math.ceil(2.5 * t));
    for (let o = 0; o <= i; o++) {
      var n = jj_0(j, jj_2(e, (t * o) / i));
      (jj_z({
        tex: "generic_2",
        p1: n,
        pow: [0, 0.2],
        size: [0.18 * (a || 1), 0.35 * (a || 1)],
        life: [0.12, 0.2],
        n: 2,
        cols: r,
      }),
        jj_z({
          tex: "critical_hit",
          p1: n,
          pow: [0.3, 1.2],
          size: [0.04, 0.08],
          life: [0.2, 0.4],
          n: 1,
          cols: r,
        }));
    }
  },
  jj_12 = (j, e, t, r, a, i) => {
    for (var o = (2 * Math.PI) / (r || 12), n = 0; n < (r || 12); n++) {
      var s = n * o,
        _ = [j[0] + e * Math.cos(s), j[1], j[2] + e * Math.sin(s)];
      jj_z({
        tex: a || "generic_2",
        p1: _,
        pow: [0, 0.2],
        size: i || [0.2, 0.4],
        life: [0.25, 0.4],
        n: 2,
        cols: t,
      });
    }
  },
  jj_13 = (j, e, t, r, a, i) => {
    jj_z({
      tex: "generic_2",
      p1: j,
      pow: r || [4, 10],
      size: i || [0.2, 0.45],
      life: [0.3, 0.6],
      n: t || 20,
      drag: 0.3,
      cols: e,
      blend: void 0 === a ? 2 : a,
    });
  },
  jj_14 = (j, e, t, r) => {
    try {
      api.playSoundAtPosition(
        j,
        e[0],
        e[1],
        e[2],
        void 0 === t ? 1 : t,
        void 0 === r ? 1 : r,
      );
    } catch (j) {}
  },
  jj_15 = (j) => (
    jjk[j] ||
      (jjk[j] = {
        ce: jjkBaseCe,
        maxCe: jjkBaseCe,
        tech: null,
        cd: {},
        gearCd: {},
        burnout: 0,
        copied: null,
        infUntil: 0,
        stunUntil: 0,
        fingers: 0,
        pts: 0,
        hudKey: "",
        jackpotUntil: 0,
        zoneUntil: 0,
        bfNext: !1,
        bfUntil: 0,
        armorSet: null,
        armorHp: 0,
        armorAt: 0,
        blossomAt: 0,
        moveUses: 0,
        tut: null,
        reviveAt: 0,
      }),
    jjk[j]
  ),
  jjkScheduledCallbacks = [],
  jj_16 = (j, e) => {
    jjkScheduledCallbacks.push({ t: jjkTickN + j, fn: e });
  },
  jj_17 = () => {
    const pending = [];
    for (const task of jjkScheduledCallbacks) {
      if (task.t <= jjkTickN) {
        try {
          task.fn();
        } catch (error) {
          try {
            api.log("JJK scheduled task error: " + error);
          } catch (_) {}
        }
      } else pending.push(task);
    }
    jjkScheduledCallbacks = pending;
  };
var jj_18 = (j) => {
    try {
      return api.isPlayer(j) && api.isAlive(j);
    } catch (j) {
      return !1;
    }
  },
  jj_19 = (j) => {
    var e = "";
    try {
      e = String(api.getEntityName(j)).toLowerCase();
    } catch (j) {}
    return jjkAdmins.some((j) => String(j).toLowerCase() === e);
  },
  jj_1a = (j) => {
    var e = api.getPosition(j);
    return [e[0], e[1] + 1.5, e[2]];
  },
  jj_1b = (j) => {
    var e = api.getPosition(j);
    return [e[0], e[1] + 0.9, e[2]];
  },
  jj_1c = (j, e) => {
    if (j === e) return !1;
    try {
      if (api.isPlayer(j)) return api.isAlive(j);
      var t = api.getHealth(j);
      return "number" == typeof t && t > 0;
    } catch (j) {
      return !1;
    }
  },
  jj_1d = (j, e, t) => {
    var r = [];
    try {
      for (var a of api.getEntitiesInRect(
        [e[0] - t, e[1] - t, e[2] - t],
        [e[0] + t, e[1] + t, e[2] + t],
      )) {
        if (!jj_1c(a, j)) continue;
        var i = jj_1b(a);
        jj_4(jj_1(i, e)) <= t && r.push({ id: a, c: i });
      }
    } catch (j) {}
    return r;
  },
  jj_1e = (j) => Math.round(j),
  jj_1f = (j) => {
    var e = jj_1g(jjk[j] ? jjk[j].pts : 0);
    return 1 + 0.05 * e;
  },
  jj_1g = (j) => {
    var e = 0;
    for (let t = 0; t < jjkGrades.length; t++) j >= jjkGrades[t].pts && (e = t);
    return e;
  },
  jj_1h = (j) =>
    Math.round(
      jjkBaseCe +
        jjkFingerCe * (j.fingers || 0) +
        ((j.tech && jjkTechniques[j.tech].ceBonus) || 0),
    ),
  jj_1i = (j) => {
    var e = jjk[j];
    return (1 + 0.02 * (e ? e.fingers || 0 : 0)) * jj_1f(j);
  },
  jj_1j = (j, e, t, r, a, i) => {
    if (jj_1c(e, j)) {
      if (jj_5e(e) && !i) return void jj_5f(e);
      var o = jj_15(j);
      ((o.lastTarget = e), (o.lastTargetAt = api.now()));
      var n = jj_15(e);
      ((n.lastHurtBy = j), (n.lastHurtAt = api.now()));
      var s = Math.max(1, Math.round(t * jj_1i(j)));
      ((s = jj_6t(e, j, s, !1)), (jjkAbilityHit = !0));
      try {
        api.applyHealthChange(e, -s, j, void 0 === a ? "Diamond Sword" : a);
      } catch (j) {}
      if (((jjkAbilityHit = !1), r))
        try {
          api.applyImpulse(e, r[0], r[1], r[2]);
        } catch (j) {}
      return s;
    }
  },
  jj_1k = (j, e, t) => {
    try {
      api.setClientOption(j, "middleTextBottom", [
        { str: e, style: { color: t || "#ffffff", fontWeight: "bold" } },
      ]);
    } catch (j) {}
  },
  jj_1l = (j) => {
    try {
      api.setClientOptionToDefault(j, "middleTextBottom");
    } catch (j) {}
  },
  jj_1m = (j, e, t) => {
    if (jj_18(j)) {
      try {
        api.setClientOption(j, "screenOverlayColor", e);
      } catch (j) {}
      jj_16(t || 4, () => {
        try {
          api.setClientOptionToDefault(j, "screenOverlayColor");
        } catch (j) {}
      });
    }
  },
  jj_1n = (j, e, t, r) => {
    if (jj_18(j)) {
      try {
        api.setClientOption(j, "middleTextCenter", [
          {
            str: e + "\n",
            style: { color: r || "#ffffff", fontWeight: "900" },
          },
          { str: t || "", style: { color: "#ffffff", fontWeight: "bold" } },
        ]);
      } catch (j) {}
      jj_16(40, () => {
        try {
          api.setClientOptionToDefault(j, "middleTextCenter");
        } catch (j) {}
      });
    }
  },
  jj_1o = (j, e, t, r) => {
    if (jj_18(j)) {
      var a = [];
      (Array.isArray(e)
        ? a.push.apply(a, e)
        : e &&
          a.push({
            str: e + "\n",
            style: { color: "#ffffff", fontWeight: "900" },
          }),
        Array.isArray(t)
          ? a.push.apply(a, t)
          : t &&
            a.push({
              str: t,
              style: { color: "#ffffff", fontWeight: "bold" },
            }));
      try {
        api.setClientOption(j, "middleTextCenter", a);
      } catch (j) {}
      jj_16(r || 40, () => {
        try {
          api.setClientOptionToDefault(j, "middleTextCenter");
        } catch (j) {}
      });
    }
  },
  jj_1p = (j, e, t) => {
    var r = api.getPlayerFacingInfo(j);
    if (!r || !r.dir || !r.camPos) return null;
    var a = jj_5(r.dir),
      i = jj_0(r.camPos, jj_2(a, 0.5)),
      o = null,
      n = null,
      s = e;
    try {
      n = api.raycastForBlock(r.camPos, jj_2(a, e));
    } catch (j) {}
    if (n && n.position) {
      var _ = jj_4(
        jj_1(
          [n.position[0] + 0.5, n.position[1] + 0.5, n.position[2] + 0.5],
          r.camPos,
        ),
      );
      _ < s &&
        ((s = _),
        (o = [n.position[0] + 0.5, n.position[1] + 0.5, n.position[2] + 0.5]));
    }
    for (var l = null, c = t || 1.2, p = 1; p <= s; p += 0.8) {
      var f = jj_0(r.camPos, jj_2(a, p)),
        d = jj_1d(j, f, c);
      if (d.length) {
        ((l = d[0].id), (s = p), (o = d[0].c));
        break;
      }
    }
    return (
      null === o && (o = jj_0(r.camPos, jj_2(a, s))),
      { from: i, dir: a, dist: s, end: o, target: l }
    );
  },
  jj_1q = (j) => {
    var e = jjkMoves.Dismantle,
      t = jj_1p(j, e.range, 1.3);
    if (t) {
      var r = t.end,
        a = jj_0(jj_1a(j), jj_2(t.dir, 0.8)),
        i = jj_9(t.dir),
        o = jj_a(i, Math.random() * Math.PI);
      (jj_11(a, t.dir, t.dist, jj_d, 1.2),
        jj_10(r, o, 2, 1.2),
        jj_14("rpgKnifeSlice1", r, 1, 1),
        jj_14("rpgDrawKnife1", a, 1, 1.1),
        jj_1w(r, 10, 0.3, 250));
      for (var n of jj_1d(j, r, 2.2)) {
        var s = jj_8t(j, n.id, e.dmg);
        jj_1j(j, n.id, s, jj_2(t.dir, 6), e.item);
      }
    }
  },
  jj_1r = (j) => {
    var e = jjkMoves.Cleave,
      t = jj_1p(j, e.range, 1.5);
    if (t && t.target) {
      var r = t.target,
        a = jj_1b(r),
        i = jj_8t(j, r, e.dmg);
      (jj_10(a, jj_8(), 2.4, 1.4),
        jj_16(2, () => jj_10(a, jj_8(), 2.4, 1.4)),
        jj_16(4, () => jj_10(a, jj_8(), 2.4, 1.4)),
        jj_5h(a, jj_d, 1.8),
        jj_14("rpgKnifeSlice2", a, 1, 0.8),
        jj_14("rpgDrawKnife2", a, 1, 0.9),
        jj_14("bassattack", a, 0.8, 1.2),
        jj_1w(a, 14, 0.5, 300),
        jj_1j(j, r, i, jj_2(t.dir, 10), e.item));
    } else jj_1k(j, "Cleave requires a target in close range!", "#ff9b9b");
  },
  jj_1s = (j, e, t) => {
    for (var r of (jj_z({
      tex: "generic_2",
      p1: e,
      pow: [0, 0],
      size: [4, 6],
      life: [0.08, 0.14],
      n: 3,
      cols: jj_g,
    }),
    jj_2l(e, 4, jj_h, 2),
    jj_z({
      tex: "generic_2",
      p1: e,
      pow: [10, 22],
      size: [0.6, 1.2],
      life: [0.4, 0.8],
      n: 50,
      drag: 0.3,
      cols: jj_h,
    }),
    jj_z({
      tex: "critical_hit",
      p1: e,
      pow: [8, 18],
      size: [0.08, 0.2],
      life: [0.6, 1],
      n: 40,
      drag: 0.3,
      grav: [0, -8, 0],
      cols: jj_i,
    }),
    jj_2k(e, 35, [8, 18]),
    jj_1x("redFirecrackerLarge", e),
    jj_2j(e, 3, ["Cracked Stone Bricks", "Magma"], !0),
    jj_1w(e, 22, 0.8, 600),
    jj_14("cannonFire2", e, 1, 0.7),
    jj_14("bassattack", e, 1, 0.6),
    jj_14("golemGrunt1", e, 1, 0.5),
    jj_1d(j, e, 4.5)))
      (jj_1j(j, r.id, jjkMoves.Fuga.dmg, null, jjkMoves.Fuga.item),
        jj_18(r.id) && jj_1m(r.id, [1, 0.4, 0.1, 0.4], 4));
  },
  jj_1t = (j) => {
    var e = api.getPlayerFacingInfo(j);
    if (e && e.dir) {
      var t = jj_5(e.dir),
        r = jj_2b(j),
        a = jj_2d(api.getPosition(j), 30);
      (jj_2t(j, 1500),
        jj_2f(j, 24, !1),
        jjkCutscenes &&
          (jj_6a(jj_1a(j), 1200, j),
          jj_25(j, 2600, !0),
          jj_28(j, 3.5, [0.15, 0.85 * Math.PI, 0], 0, 0, 0.4)),
        jj_1o(
          j,
          "",
          [
            {
              str: "「 Open: Fuga 」",
              style: { color: "#ff9233", fontWeight: "900" },
            },
          ],
          50,
        ),
        jj_2c(a, r, "Furnace... Open.", 24),
        jj_14("magicAccent4", jj_1a(j), 1, 0.6),
        jj_14("suspenseRiser", jj_1a(j), 1, 1.1));
      var i = jj_22(jj_1a(j), 0.3, [255, 140, 40], 40);
      for (let e = 0; e < 20; e += 2)
        jj_16(e, () => {
          var r = jj_0(jj_1a(j), jj_2(t, 1.2));
          (jj_1z(i, r),
            jj_23(i, 0.3 + 0.04 * e, [255, 140 + 4 * e, 40]),
            jj_z({
              tex: "generic_2",
              p1: r,
              pow: [0, 0.2],
              size: [0.6 + 0.05 * e, 0.9 + 0.08 * e],
              life: [0.1, 0.16],
              n: 2,
              cols: jj_h,
            }),
            jj_5i(r, jj_h, 1.8),
            10 === e &&
              jj_6d(
                j,
                10,
                3.5,
                6,
                0.15,
                0.25,
                0.85 * Math.PI,
                1.25 * Math.PI,
                0.4,
              ));
        });
      jj_16(20, () => {
        if ((jj_20(i), api.isAlive(j))) {
          jjkCutscenes && jj_28(j, 8, [0.2, Math.PI / 2, 0], 0, 300, 1);
          var e = jj_1p(j, 30, 1.4);
          if (e) {
            var r = jj_0(jj_1a(j), jj_2(e.dir, 1)),
              a = jj_1(e.end, r),
              o = Math.max(0.5, jj_4(a)),
              n = Math.max(1, Math.min(8, Math.ceil(o / 4)));
            (jj_14("cannonFire1", r, 1, 1), jj_1v(j, 0.4, 200));
            var s = jj_6f(r, jj_h, 1.2, 20);
            for (let j = 1; j <= n; j++)
              jj_16(j - 1, () => {
                var e = jj_0(r, jj_2(a, j / n));
                (jj_1z(s, e),
                  jj_z({
                    tex: "generic_2",
                    p1: e,
                    pow: [0, 0.2],
                    size: [1.2, 1.8],
                    life: [0.12, 0.18],
                    n: 2,
                    cols: jj_h,
                  }),
                  jj_11(e, jj_2(jj_5(a), -1), o / n, jj_h, 1.8),
                  jj_z({
                    tex: "critical_hit",
                    p1: e,
                    pow: [2, 6],
                    size: [0.08, 0.16],
                    life: [0.2, 0.4],
                    n: 6,
                    cols: jj_i,
                  }));
              });
            jj_16(n, () => {
              (jj_20(s), jj_1s(j, e.end, e.target));
            });
          }
        }
      });
    }
  },
  jj_1u = (j) => {
    var e = jjkMoves["Reverse Cursed Technique"],
      t = 100;
    try {
      t = api.getClientOption(j, "maxHealth") || 100;
    } catch (j) {}
    var r = 0;
    try {
      r = api.getHealth(j);
    } catch (j) {}
    var a = Math.min(t, r + e.heal);
    try {
      api.setHealth(j, a, null, !0);
    } catch (j) {}
    var i = jj_1b(j);
    (jj_z({
      tex: "glint",
      p1: i,
      pow: [1, 3],
      size: [0.15, 0.3],
      life: [0.5, 0.8],
      n: 24,
      drag: 0.3,
      cols: jj_i,
    }),
      jj_z({
        tex: "generic_2",
        p1: i,
        pow: [0, 0],
        size: [1.8, 2.4],
        life: [0.1, 0.16],
        n: 2,
        cols: jj_i,
      }),
      jj_12([i[0], i[1] - 0.6, i[2]], 2, jj_i, 10),
      jj_14("exp_collect", i, 1, 1),
      jj_14("magicAccent1", i, 1, 1.4),
      jj_1k(j, "Healed +" + e.heal + " HP!", "#ffe066"));
  },
  jj_1v = (j, e, t) => {
    try {
      api.setPlayerCameraShake(j, e, t);
    } catch (j) {}
  },
  jj_1w = (j, e, t, r) => {
    try {
      api.setCameraShakeForPlayersInRect(
        [j[0] - e, j[1] - e, j[2] - e],
        [j[0] + e, j[1] + e, j[2] + e],
        t,
        r,
      );
    } catch (j) {}
  },
  jj_1x = (j, e) => {
    try {
      api.spawnParticleEmitterPreset(j, e[0], e[1], e[2]);
    } catch (j) {}
  },
  jj_1y = (j, e, t, r) => {
    var a = null;
    try {
      a = api.createPlacedMesh(j, e, t[0], t[1], t[2]);
    } catch (j) {}
    return a
      ? (jjkPlacedMeshes.push({ id: a, until: api.now() + 1e3 * (r || 30) }), a)
      : null;
  },
  jj_1z = (j, e) => {
    try {
      api.updatePlacedMeshPosition(j, e[0], e[1], e[2]);
    } catch (j) {}
  },
  jj_20 = (j) => {
    try {
      api.destroyPlacedMesh(j);
    } catch (j) {}
  },
  jjkPlacedMeshes = [],
  jj_21 = (j, e) => {
    if (jjkPlacedMeshes.length && (e || jjkTickN % 20 == 0)) {
      var t = [];
      for (var r of jjkPlacedMeshes)
        !e && j < r.until ? t.push(r) : jj_20(r.id);
      jjkPlacedMeshes = t;
    }
  },
  jj_22 = (j, e, t, r) =>
    jj_1y(
      "PointLight",
      {
        intensity: e || 1,
        color: t || [255, 255, 255],
        radius: 10,
        hideDist: 120,
      },
      j,
      r || 30,
    ),
  jj_23 = (j, e, t) => {
    try {
      api.updatePlacedMeshAttributes(j, { intensity: e, color: t });
    } catch (j) {}
  },
  jj_24 = (j, e, t) => {
    var r = [];
    for (let a = 0; a < e; a++) {
      var i = a / (e - 1 || 1),
        o = jj_b(j, t, i);
      r.push(o);
    }
    return r;
  },
  jj_25 = (j, e, t) => {
    try {
      (api.setClientOption(j, "hideHotbar", !0),
        api.setClientOption(j, "hideHealthAndShield", !0),
        api.setClientOption(j, "hideCrosshair", !0),
        t && api.setClientOption(j, "hideRightInfoText", !0));
    } catch (j) {}
    jj_16(Math.ceil(e / 50), () => {
      try {
        (api.setClientOptionToDefault(j, "hideHotbar"),
          api.setClientOptionToDefault(j, "hideHealthAndShield"),
          api.setClientOptionToDefault(j, "hideCrosshair"),
          t && api.setClientOptionToDefault(j, "hideRightInfoText"));
      } catch (j) {}
    });
  },
  jj_26 = (j) => {
    var e = jjkCams[j];
    if (e) {
      delete jjkCams[j];
      try {
        (api.setClientOptionToDefault(j, "cameraPositionOverride"),
          api.setClientOptionToDefault(j, "cameraRotationOverride"),
          api.setClientOptionToDefault(j, "cameraSmoothSpeed"));
      } catch (j) {}
    }
  },
  jj_27 = (j) => {
    for (var e in jjkCams) {
      var t = jjkCams[e];
      t.until <= j && jj_26(e);
    }
  },
  jj_28 = (j, e, t, r, a, i) => {
    if (jj_18(j)) {
      var o = api.getPosition(j),
        n = [o[0], o[1] + 1.5, o[2]],
        s = [
          n[0] + e * Math.sin(t[1]) * Math.cos(t[0]),
          n[1] + e * Math.sin(t[0]),
          n[2] + e * Math.cos(t[1]) * Math.cos(t[0]),
        ],
        _ = jj_1(n, s),
        l = Math.atan2(_[0], _[2]),
        c = Math.atan2(_[1], Math.sqrt(_[0] * _[0] + _[2] * _[2]));
      try {
        (api.setClientOption(j, "cameraPositionOverride", s),
          api.setClientOption(j, "cameraRotationOverride", [c + r, l, 0]),
          api.setClientOption(j, "cameraSmoothSpeed", i || 0.35));
      } catch (j) {}
      jjkCams[j] = { until: api.now() + (a || 2500), full: !0 };
    }
  },
  jj_29 = (j, e, t, r) => {
    if (jj_18(j)) {
      var a = api.getPosition(j),
        i = [a[0], a[1] + 1.5, a[2]],
        o = jj_1(e, i),
        n = Math.atan2(o[0], o[2]),
        s = Math.atan2(o[1], Math.sqrt(o[0] * o[0] + o[2] * o[2]));
      try {
        (api.setClientOption(j, "cameraRotationOverride", [s, n, 0]),
          api.setClientOption(j, "cameraSmoothSpeed", 0.25));
      } catch (j) {}
      ((jjkCams[j] = { until: api.now() + (t || 1500), full: !1 }),
        r && jj_16(Math.ceil(r / 50), () => jj_26(j)));
    }
  },
  jj_2a = (j, e, t, r) => {
    if (jj_18(j)) {
      try {
        (api.setClientOption(j, "cameraRotationOverride", [0, 0, e]),
          api.setClientOption(j, "cameraSmoothSpeed", 0.4));
      } catch (j) {}
      (t &&
        jj_16(Math.ceil(t / 50), () => {
          try {
            api.setClientOption(j, "cameraRotationOverride", [0, 0, 0]);
          } catch (j) {}
        }),
        (jjkCams[j] = { until: api.now() + (r || 1200), full: !1 }));
    }
  },
  jj_2b = (j) => {
    var e = jjk[j];
    if (e && e.tech) {
      var t = jjkTechniques[e.tech];
      return { name: t.title.toUpperCase(), color: t.color };
    }
    var r = "SORCERER";
    try {
      r = String(api.getEntityName(j)).toUpperCase();
    } catch (j) {}
    return { name: r, color: "#ffd36b" };
  },
  jj_2c = (j, e, t, r) => {
    var a = [
      { str: e.name + ": ", style: { color: e.color, fontWeight: "900" } },
      { str: String(t), style: { color: "#ffffff", fontWeight: "bold" } },
    ];
    for (var i of j)
      if (jj_18(i)) {
        try {
          api.setClientOption(i, "middleTextTop", a);
        } catch (j) {}
        jj_16(r || 30, () => {
          try {
            api.setClientOptionToDefault(i, "middleTextTop");
          } catch (j) {}
        });
      }
  },
  jj_2d = (j, e) => {
    var t = [];
    for (var r of api.getPlayerIds())
      try {
        jj_4(jj_1(api.getPosition(r), j)) <= e && t.push(r);
      } catch (j) {}
    return t;
  },
  jj_2e = (j, e, t, r) => {
    jj_2c(jj_2d(api.getPosition(j), t || 24), jj_2b(j), e, r || 30);
  },
  jj_2f = (j, e, t) => {
    if (jj_18(j)) {
      var r = [
        [-0.8, 0.3, 0],
        [0.8, 0.3, 0],
        [0, 0, 0.8],
        [0, 0, -0.8],
        [0.6, 0.25, 0.6],
        [-0.6, 0.25, 0.6],
        [0.6, 0.25, -0.6],
        [-0.6, 0.25, -0.6],
      ];
      for (let a = 0; a < e; a += 2)
        jj_16(a, () => {
          if (jj_18(j)) {
            var e = api.getPosition(j);
            for (var i of r) {
              var o = [e[0] + i[0], e[1] + i[1], e[2] + i[2]];
              (jj_z({
                tex: "drift",
                p1: o,
                d1: [0, 1, 0],
                pow: [0.5, 1.5],
                size: [0.25, 0.5],
                life: [0.4, 0.7],
                n: 1,
                cols: jj_q,
                blend: 1,
              }),
                t &&
                  jj_z({
                    tex: "glint",
                    p1: o,
                    d1: [0, 1, 0],
                    pow: [0.5, 1.5],
                    size: [0.1, 0.2],
                    life: [0.3, 0.6],
                    n: 1,
                    cols: jj_k,
                  }));
            }
          }
        });
    }
  },
  jj_2g = {
    Sukuna: [
      "Malevolent Shrine",
      "RYOMEN SUKUNA",
      "#ff3b3b",
      "FUKUMA MIZUSHI",
      "malevolentShrine",
    ],
    Gojo: [
      "Infinite Void",
      "SATORU GOJO",
      "#7fc4ff",
      "MOURYOU NIKUSHO",
      "infiniteVoid",
    ],
    Megumi: [
      "Chimera Shadow Garden",
      "MEGUMI FUSHIGURO",
      "#b9a8ff",
      "KANGO AN'EITEI",
      "chimeraShadowGarden",
    ],
    Yuta: [
      "Authentic Mutual Love",
      "YUTA OKKOTSU",
      "#f472b6",
      "SHIN'AI SOUSHI",
      "authenticMutualLove",
    ],
    Hakari: [
      "Idle Death Gamble",
      "KINJI HAKARI",
      "#ffe066",
      "ZABON FUKUMA",
      "idleDeathGamble",
    ],
  },
  jj_2h = (j, e) => {
    var t = jj_2g[e];
    if (t && jj_18(j)) {
      var r = api.getPosition(j),
        a = [
          {
            str: "DOMAIN EXPANSION\n",
            style: { color: t[2], fontWeight: "900" },
          },
          {
            str: "「 " + t[0].toUpperCase() + " 」",
            style: { color: "#ffffff", fontWeight: "900" },
          },
        ],
        i = [
          { str: t[1] + "\n", style: { color: "#ffffff", fontWeight: "bold" } },
          { str: t[3], style: { color: t[2], fontWeight: "bold" } },
        ],
        o = jj_2d(r, 35);
      (jj_1m(j, [0, 0, 0, 0.92], 4),
        jj_16(4, () => jj_1m(j, [0.4, 0, 0, 0.35], 4)),
        jj_1o(j, a, i, 55));
      for (var n of o)
        n !== j &&
          jj_18(n) &&
          (jj_1m(n, [0, 0, 0, 0.7], 4),
          jj_1o(
            n,
            a,
            [
              {
                str: api.getEntityName(j),
                style: { color: t[2], fontWeight: "bold" },
              },
            ],
            50,
          ));
    }
  },
  jj_2i = (j, e) => {
    var t = jj_2g[e];
    if (t && jj_18(j)) {
      var r = api.getPosition(j),
        a = jj_2d(r, 35),
        i = { name: t[1], color: t[2] };
      (jj_2c(a, i, "Domain Expansion.", 24),
        jj_16(12, () => jj_2c(a, i, t[0] + ".", 30)));
    }
  },
  jj_2j = (j, e, t, r) => {
    for (
      var a = api.now(),
        i = Math.floor(j[0]),
        o = Math.floor(j[1]),
        n = Math.floor(j[2]),
        s = Math.ceil(e),
        _ = -s;
      _ <= s;
      _++
    )
      for (var l = -s; l <= s; l++) {
        var c = Math.sqrt(_ * _ + l * l);
        if (!(c > e)) {
          var p = i + _,
            f = n + l,
            d = jj_31(p, f, o);
          if (null !== d) {
            var h = p + "|" + d + "|" + f;
            if (void 0 === jjkDomainCells[h] && !jjkErasedCells[h])
              try {
                var u = api.getBlock(p, d, f);
                if ("Air" !== u && !jj_2r.test(u) && jj_35(p, d, f)) {
                  var g = t[Math.floor(Math.random() * t.length)];
                  (api.setBlock(p, d, f, g),
                    r &&
                      (jjkErased.push([
                        p,
                        d,
                        f,
                        u,
                        a + 1e3 * jjkPurpleRestoreSec,
                        g,
                      ]),
                      (jjkErasedCells[h] = 1)));
                }
              } catch (j) {}
          }
        }
      }
  },
  jj_2k = (j, e, t) => {
    for (var r = 0; r < (e || 25); r++) {
      var a = jj_8(),
        i = [a[0], Math.abs(a[1]) + 0.3, a[2]],
        o = jj_7(t[0] || 4, t[1] || 12),
        n = jj_0(j, jj_2(i, 0.5));
      jj_z({
        tex: "square_particle",
        p1: n,
        d1: i,
        d2: i,
        pow: [o, o + 2],
        size: [0.12, 0.28],
        life: [0.5, 0.9],
        n: 1,
        drag: 0.2,
        grav: [0, -14, 0],
        cols: jj_j,
        blend: 0,
      });
    }
  },
  jj_2l = (j, e, t, r) => {
    var a = (2 * Math.PI) / 16;
    for (let i = 0; i < 16; i++) {
      var o = i * a,
        n = [j[0] + e * Math.cos(o), j[1] + 0.15, j[2] + e * Math.sin(o)],
        s = jj_5([Math.cos(o), 0.25, Math.sin(o)]);
      jj_z({
        tex: "generic_2",
        p1: n,
        d1: s,
        d2: s,
        pow: [1.5 * (r || 1), 3 * (r || 1)],
        size: [0.3 * (r || 1), 0.6 * (r || 1)],
        life: [0.25, 0.45],
        n: 2,
        cols: t,
      });
    }
  },
  jj_2m = (j, e, t, r) => {
    for (var a = r || 4, i = j, o = 0; o < a; o++) {
      var n = (o + 1) / a,
        s = o === a - 1 ? e : jj_0(jj_b(j, e, n), jj_2(jj_8(), 0.4));
      (jj_11(i, jj_5(jj_1(s, i)), jj_4(jj_1(s, i)), t, 0.8), (i = s));
    }
  },
  jj_2n = ["Bedrock", "Barrier", "Spawn Protection", "Locked Chest"],
  jj_2o = new RegExp("^(" + jj_2n.join("|") + ")$", "i"),
  jj_2p = [
    "Air",
    "Tall Grass",
    "Short Grass",
    "Water",
    "Lava",
    "Fire",
    "Flower",
  ],
  jj_2q = new RegExp("^(" + jj_2p.join("|") + ")$", "i"),
  jj_2r =
    /Concrete|Wool|Terracotta|Planks|Glass|Obsidian|Stone|Bricks|Stairs|Slab|Door|Trapdoor|Chest|Furnace|Table|Torch|Lantern|Ladder|Bed|Sign|Fence|Wall|Portal/,
  jj_2s = (j, e, t) => {
    try {
      return api.isBlockInLoadedChunk(j, e, t);
    } catch (j) {
      return !0;
    }
  },
  jj_2t = (j, e) => {
    jjkFrozen[j] = { until: api.now() + e, v: 0 };
    try {
      api.setVelocity(j, 0, 0, 0);
    } catch (j) {}
  },
  jj_2u = (j, e) => {
    jjkFrozen[j] = { until: api.now() + e, v: 1 };
  },
  jj_2v = (j) => {
    delete jjkFrozen[j];
  },
  jj_2w = (j) => {
    for (var e in jjkFrozen) {
      var t = jjkFrozen[e];
      if (j > t.until) delete jjkFrozen[e];
      else if (0 === t.v)
        try {
          api.setVelocity(e, 0, 0, 0);
        } catch (j) {}
    }
  },
  jj_2x = (j, e) => {
    if (jj_18(j)) {
      var t = jj_15(j);
      ((t.stunUntil = api.now() + e), (t.hudKey = ""), jj_2t(j, e));
    }
  },
  jj_2y = (j) => {
    for (var e of jjkDomains)
      if (e.caster === j && "done" !== e.phase) return e;
    return null;
  },
  jj_2z = (j) => {
    var e = jj_2y(j);
    return !(!e || !e.clash);
  },
  jj_30 = (j, e, t) => {
    try {
      var r = api.getBlock(j, e, t);
      return !jj_2o.test(r);
    } catch (j) {
      return !1;
    }
  },
  jj_31 = (j, e, t) => {
    for (var r = t; r >= t - 8; r--)
      try {
        var a = api.getBlock(j, r, e);
        if ("Air" !== a && !jj_2q.test(a)) return r;
      } catch (j) {}
    return null;
  },
  jj_32 = (j, e, t) => {
    for (var r = e; r <= e + 16; r++)
      try {
        var a = api.getBlock(j, r, t);
        if ("Air" === a || jj_2q.test(a)) return r;
      } catch (j) {}
    return e + 2;
  },
  jj_33 = (j) => {
    try {
      return (
        !api.getBlockSolidity(j[0], j[1], j[2]) &&
        !api.getBlockSolidity(j[0], j[1] + 1, j[2])
      );
    } catch (j) {
      return !0;
    }
  },
  jj_34 = (j, e) => {
    var t = jjkMoves[e];
    if (!t || !t.domain) return null;
    if (jj_2y(j)) return "You already have an active domain";
    var r = null;
    try {
      r = api.getPosition(j);
    } catch (j) {
      return "Cannot determine position";
    }
    var a = Math.floor(r[0]),
      i = Math.floor(r[1]),
      o = Math.floor(r[2]),
      n = jj_31(a, o, i);
    if (null === n) return "You must be on solid ground to expand your domain";
    for (var s = -2; s <= 2; s++)
      for (var _ = -2; _ <= 2; _++) {
        var l = jj_31(a + s, o + _, i);
        if (null === l || Math.abs(l - n) > 3)
          return "Need flatter ground to anchor the domain barrier";
      }
    return null;
  },
  jj_35 = (j, e, t) => {
    if (!jj_2s(j, e, t)) return !1;
    try {
      var r = api.getBlock(j, e, t);
      return "Air" !== r && !jj_2o.test(r);
    } catch (j) {
      return !1;
    }
  },
  jj_36 = (j, e, t, r, a, i, o) => {
    var n = Math.floor(j[0]),
      s = Math.floor(j[1]),
      _ = Math.floor(j[2]),
      l = e * e,
      c = (e - 1) * (e - 1),
      p = e + 1,
      f = 0;
    for (var d = -e; d <= e; d++)
      for (var h = -p; h <= p; h++)
        for (var u = -e; u <= e; u++) {
          var g = d * d + h * h + u * u;
          if (g <= l) {
            var m = n + d,
              v = s + h,
              k = _ + u;
            if (jj_2s(m, v, k)) {
              var y = m + "|" + v + "|" + k;
              if (void 0 === jjkDomainCells[y]) {
                var b = null;
                try {
                  b = api.getBlock(m, v, k);
                } catch (j) {
                  continue;
                }
                if (!jj_2o.test(b)) {
                  var w = g >= c,
                    M = null;
                  (w && (M = (d + h + u) % 3 == 0 ? r : t),
                    r &&
                      t &&
                      M &&
                      f < o &&
                      (jj_16(Math.floor(f / i), () => {
                        try {
                          api.setBlock(m, v, k, M);
                        } catch (j) {}
                      }),
                      f++),
                    a.push([m, v, k, b]),
                    (jjkDomainCells[y] = b));
                }
              }
            }
          }
        }
  };
var jj_37 = (j, e, t) => {
    var r = e.radius + 1;
    for (var a of api.getPlayerIds()) {
      var i = null;
      try {
        i = api.getPosition(a);
      } catch (j) {
        continue;
      }
      if (jj_4(jj_1(i, e.center)) <= r) {
        var o = Math.floor(i[0]),
          n = Math.floor(i[2]),
          s = jj_32(o, Math.floor(e.center[1]), n);
        try {
          (api.setPosition(a, o + 0.5, s, n + 0.5),
            api.setVelocity(a, 0, 0, 0));
        } catch (j) {}
      }
    }
  },
  jj_38 = (j) => {
    for (var e = j.saved.length - 1; e >= 0; e--) {
      var t = j.saved[e];
      try {
        api.setBlock(t[0], t[1], t[2], t[3]);
      } catch (j) {}
      delete jjkDomainCells[t[0] + "|" + t[1] + "|" + t[2]];
    }
  },
  jj_39 = (j, e) => {
    var t = e.radius + 2,
      r = Math.floor(e.center[0]),
      a = Math.floor(e.center[1]),
      i = Math.floor(e.center[2]);
    for (var o of api.getPlayerIds())
      try {
        var n = api.getPosition(o);
        if (jj_4(jj_1(n, e.center)) <= t) {
          var s = Math.floor(n[0]),
            _ = Math.floor(n[2]),
            l = jj_31(s, _, a);
          if (null !== l && l > a - e.radius) {
            var c = [s + 0.5, l + 1, _ + 0.5];
            jj_33(c) && api.setPosition(o, c[0], c[1], c[2]);
          }
        }
      } catch (j) {}
  },
  jj_3a = (j, e) => {
    for (var t of (jj_2o.test(e.saved[0] && e.saved[0][3]) || jj_38(e),
    jj_39(j, e),
    jj_37(0, e, !1),
    api.getPlayerIds()))
      try {
        var r = api.getPosition(t);
        if (jj_4(jj_1(r, e.center)) <= e.radius + 3) {
          var a = jj_1b(t);
          (jj_z({
            tex: "generic_2",
            p1: a,
            pow: [1, 4],
            size: [0.3, 0.6],
            life: [0.4, 0.8],
            n: 20,
            drag: 0.2,
            cols: jj_o,
          }),
            jj_14("glass1", a, 1, 0.8));
        }
      } catch (j) {}
  },
  jj_3b = (j) => {
    var e = [];
    for (var t of api.getPlayerIds())
      try {
        if (
          api.isAlive(t) &&
          jj_4(jj_1(api.getPosition(t), j.center)) <= j.radius - 0.5
        ) {
          if (jj_6n(t, "Simple Domain")) {
            jj_6r(t);
            continue;
          }
          e.push(t);
        }
      } catch (j) {}
    return e;
  },
  jj_3c = (j, e) => {
    var t = jj_1b(e);
    (jj_10(t, jj_8(), 2, 1.2),
      jj_10(t, jj_8(), 2, 1.2),
      jj_13(t, jj_d, 14, [4, 8]),
      jj_14("rpgKnifeSlice1", t, 0.8, 1.2),
      jj_14("rpgDrawKnife1", t, 0.8, 1.3),
      jj_1j(j.caster, e, j.move.dmg, null, j.move.item));
  },
  jj_3d = (j, e) => {
    var t = jj_1b(e);
    (jj_z({
      tex: "glint",
      p1: t,
      pow: [1, 3],
      size: [0.15, 0.3],
      life: [0.4, 0.7],
      n: 8,
      cols: jj_p,
    }),
      jj_14("harp_pling", t, 0.5, 1.5),
      jj_2x(e, 1200),
      jj_18(e) &&
        (jj_1m(e, [0.1, 0.2, 0.4, 0.4], 3),
        jj_1o(
          e,
          "",
          [
            {
              str: "CANNOT THINK",
              style: { color: "#7fc4ff", fontWeight: "900" },
            },
          ],
          20,
        )),
      jj_1j(j.caster, e, j.move.dmg, null, j.move.item));
  },
  jj_3e = (j, e) => {
    var t = jj_1b(e);
    (jj_z({
      tex: "drift",
      p1: [t[0] - 0.5, t[1] - 0.5, t[2] - 0.5],
      p2: [t[0] + 0.5, t[1] + 0.5, t[2] + 0.5],
      d1: [0, 1, 0],
      pow: [1, 3],
      size: [0.4, 0.8],
      life: [0.5, 0.9],
      n: 8,
      cols: jj_q,
      blend: 1,
    }),
      jj_10(t, jj_8(), 1.6, 1),
      jj_14("dogGrowl1", t, 0.7, 1),
      jj_1j(j.caster, e, j.move.dmg, null, j.move.item));
  },
  jj_3f = (j, e) => {
    var t = jj_1b(e);
    (jj_z({
      tex: "generic_2",
      p1: t,
      pow: [0, 0],
      size: [1.6, 2.2],
      life: [0.08, 0.12],
      n: 2,
      cols: jj_x,
    }),
      jj_10(t, jj_8(), 2.2, 1.2),
      jj_13(t, jj_x, 16, [5, 10]),
      jj_14("rpgKnifeSlice2", t, 0.9, 1.1),
      jj_1j(j.caster, e, j.move.dmg, null, j.move.item));
  },
  jj_40 = (j, e) => {
    var t = jj_1b(e),
      r = [j.center[0], j.center[1] + 6, j.center[2]];
    (jj_2m(r, t, jj_k, 3),
      jj_z({
        tex: "glint",
        p1: t,
        pow: [1, 3],
        size: [0.15, 0.3],
        life: [0.3, 0.6],
        n: 8,
        cols: jj_k,
      }),
      jj_14("zapAccent1", t, 0.6, 1.4),
      jj_1j(j.caster, e, 15, null, j.move.item));
  },
  jj_41 = {
    Dismantle: jj_3c,
    Cleave: jj_3c,
    "Malevolent Shrine": jj_3c,
    "Infinite Void": jj_3d,
    "Chimera Shadow Garden": jj_3e,
    "Authentic Mutual Love": jj_3f,
    "Idle Death Gamble": jj_40,
  },
  jj_42 = () => 1 + Math.floor(7 * Math.random()),
  jj_43 = (j, e) => {
    var t = [jj_42(), jj_42(), jj_42()];
    Math.random() < j.luck &&
      ((t[1] = t[0]), Math.random() < j.luck && (t[2] = t[0]));
    var r = t[0] === t[1] && t[1] === t[2],
      a = t[0] === t[1] || t[1] === t[2] || t[0] === t[2],
      i = t.join(" - "),
      o = r ? "#ffe066" : a ? "#7dff9a" : "#ffffff";
    (jj_1o(
      e,
      "",
      [{ str: "[ " + i + " ]", style: { color: o, fontWeight: "900" } }],
      25,
    ),
      r
        ? (jj_8n(e), (j.jackpot = !0), (j.endAt = api.now() + 2e3))
        : a
          ? ((j.luck = Math.min(0.6, j.luck + 0.08)),
            jj_14("cashRegister", j.center, 0.8, 1.2),
            jj_14("magicAccent1", j.center, 0.8, 1.4))
          : jj_14("snare", j.center, 0.6, 1));
  },
  jj_44 = (j, e) => {
    var t = api.getPosition(e),
      r = jj_1(t, j.center),
      a = Math.sqrt(r[0] * r[0] + r[2] * r[2]),
      i = j.radius - 1.5;
    if (a > i && a > 0) {
      var o = i / a,
        n = [j.center[0] + r[0] * o, t[1], j.center[2] + r[2] * o];
      try {
        api.setPosition(e, n[0], n[1], n[2]);
        var s = jj_5([-r[0], 0, -r[2]]);
        api.setVelocity(e, 4 * s[0], 0, 4 * s[2]);
      } catch (j) {}
    }
  },
  jj_45 = (j) => {
    var e = api.now();
    if (j.clash) return void jj_4a(j, e);
    if (j.introAt && e < j.introAt) {
      var t = (e - (j.introAt - 3e3)) / 3e3;
      return void (
        jjkTickN % 4 == 0 &&
        jj_12(
          j.center,
          j.radius * Math.max(0.1, t),
          jj_y(j.tech.color),
          16,
          "glint",
          [0.2, 0.4],
        )
      );
    }
    if (
      ("intro" === j.phase &&
        ((j.phase = "active"),
        (j.endAt = e + j.move.time),
        jj_1o(
          j.caster,
          "",
          [
            {
              str: "「 DOMAIN EXPANSION 」",
              style: { color: j.tech.color, fontWeight: "900" },
            },
          ],
          30,
        ),
        jj_14("hauntedHorrorImpact", j.center, 1, 0.8),
        jj_1w(j.center, 25, 0.8, 600)),
      "active" === j.phase)
    ) {
      if (e >= j.endAt) return void jj_4e(j);
      var r = jj_3b(j);
      j.inside = r;
      for (var a of r) jj_44(j, a);
      if (
        ("Idle Death Gamble" === j.type &&
          !j.jackpot &&
          jjkTickN % 40 == 0 &&
          jj_43(j, j.caster),
        jjkTickN % 5 == 0)
      ) {
        var i = jj_41[j.type];
        if (i) for (var o of r) o !== j.caster && i(j, o);
      }
      if (jjkTickN % 8 == 0) {
        var n = j.center;
        jj_z({
          tex: "drift",
          p1: [n[0] - j.radius + 2, n[1] + 1, n[2] - j.radius + 2],
          p2: [n[0] + j.radius - 2, n[1] + 4, n[2] + j.radius - 2],
          pow: [0.5, 1.5],
          size: [0.6, 1.2],
          life: [0.8, 1.4],
          n: 6,
          cols: jj_q,
          blend: 1,
        });
      }
      if ("Malevolent Shrine" === j.type && jjkTickN % 4 == 0) {
        var s = jj_0(j.center, [
          jj_7(-j.radius + 3, j.radius - 3),
          jj_7(1, j.radius / 2),
          jj_7(-j.radius + 3, j.radius - 3),
        ]);
        jj_10(s, jj_8(), 3, 1.5);
      }
      if ("Infinite Void" === j.type && jjkTickN % 6 == 0) {
        var _ = jj_0(j.center, [
          jj_7(-j.radius + 3, j.radius - 3),
          jj_7(1, j.radius / 2),
          jj_7(-j.radius + 3, j.radius - 3),
        ]);
        jj_z({
          tex: "glint",
          p1: _,
          pow: [0, 1],
          size: [0.2, 0.4],
          life: [0.4, 0.8],
          n: 3,
          cols: jj_p,
        });
      }
      if ("Chimera Shadow Garden" === j.type && jjkTickN % 4 == 0) {
        var l = jj_0(j.center, [
          jj_7(-j.radius + 3, j.radius - 3),
          0.2,
          jj_7(-j.radius + 3, j.radius - 3),
        ]);
        jj_5t(l, 1.2);
      }
      if ("Authentic Mutual Love" === j.type && jjkTickN % 6 == 0) {
        var c = jj_0(j.center, [
          jj_7(-j.radius + 3, j.radius - 3),
          jj_7(1, 4),
          jj_7(-j.radius + 3, j.radius - 3),
        ]);
        jj_z({
          tex: "generic_2",
          p1: c,
          pow: [0, 0.2],
          size: [0.4, 0.8],
          life: [0.3, 0.6],
          n: 2,
          cols: jj_x,
        });
      }
    }
  },
  jj_46 = (j, e) => {
    for (var t of jjkDomains)
      if ("done" !== t.phase && jj_4(jj_1(t.center, e)) < t.radius + j.radius)
        return t;
    return null;
  },
  jj_47 = (j, e) => {
    var t = j.clash.by;
    (jj_1o(
      j.caster,
      [
        {
          str: "DOMAIN CLASH!",
          style: { color: "#ff3b3b", fontWeight: "900" },
        },
      ],
      [
        {
          str: "CLICK FAST TO OVERPOWER",
          style: { color: "#ffffff", fontWeight: "bold" },
        },
      ],
      60,
    ),
      jj_1o(
        t,
        [
          {
            str: "DOMAIN CLASH!",
            style: { color: "#ff3b3b", fontWeight: "900" },
          },
        ],
        [
          {
            str: "CLICK FAST TO OVERPOWER",
            style: { color: "#ffffff", fontWeight: "bold" },
          },
        ],
        60,
      ),
      jj_14("cannonFire3", j.center, 1, 0.5),
      jj_14("ominousBellHit", j.center, 1, 0.6),
      jj_1w(j.center, 30, 1, 1e3),
      jj_4m([
        {
          str: "DOMAIN CLASH! ",
          style: { color: "#ff3b3b", fontWeight: "bold" },
        },
        {
          str: api.getEntityName(j.caster),
          style: { color: j.tech.color, fontWeight: "bold" },
        },
        { str: " vs ", style: { color: "#ffffff" } },
        {
          str: api.getEntityName(t),
          style: { color: e.tech.color, fontWeight: "bold" },
        },
      ]));
  },
  jj_48 = (j, e) => {
    var t = j.clash;
    if (t) {
      e === j.caster ? t.p1++ : e === t.by && t.p2++;
      try {
        api.playSound(e, "hit3", 1, 1.2);
      } catch (j) {}
      jj_1v(e, 0.2, 80);
    }
  },
  jj_49 = (j, e) => {
    var t = j.clash.by,
      r = e ? j.caster : t,
      a = e ? t : j.caster,
      i = e ? j.tech : j.clash.tech;
    ((j.clash = null),
      (j.endAt = api.now() + j.move.time),
      (jj_15(a).burnout = api.now() + j.move.burnout),
      jj_1o(
        r,
        "",
        [
          {
            str: "DOMAIN WON!",
            style: { color: "#7dff9a", fontWeight: "900" },
          },
        ],
        40,
      ),
      jj_1o(
        a,
        "",
        [
          {
            str: "DOMAIN SHATTERED!",
            style: { color: "#ff3b3b", fontWeight: "900" },
          },
        ],
        40,
      ),
      jj_14("glass2", j.center, 1, 0.6),
      jj_14("bassattack", j.center, 1, 0.7),
      jj_1w(j.center, 25, 0.8, 600),
      jj_4m([
        {
          str: api.getEntityName(r),
          style: { color: i.color, fontWeight: "bold" },
        },
        {
          str: " won the Domain Clash!",
          style: { color: "#7dff9a", fontWeight: "bold" },
        },
      ]));
  },
  jj_4a = (j, e) => {
    var t = j.clash;
    if (t) {
      var r = Math.max(0, Math.ceil((t.until - e) / 1e3));
      if (jjkTickN % 10 == 0) {
        var a = t.p1 + " - " + t.p2 + "  (" + r + "s)";
        (jj_1k(j.caster, "CLASH: " + a, "#ff3b3b"),
          jj_1k(t.by, "CLASH: " + a, "#ff3b3b"),
          jj_12(j.center, j.radius * 0.8, jj_d, 12, "generic_2", [0.3, 0.6]));
      }
      e >= t.until && jj_49(j, t.p1 >= t.p2);
    }
  },
  jj_4b = (j) => {
    var e = jj_2y(j);
    if (e && e.clash) return (jj_48(e, j), !0);
    for (var t of jjkDomains)
      if (t.clash && t.clash.by === j) return (jj_48(t, j), !0);
    return !1;
  },
  jj_4c = (j, e) => {
    var t = jj_15(e.caster);
    ((j.clash = {
      by: e.caster,
      tech: e.tech,
      move: e.move,
      p1: 0,
      p2: 0,
      until: api.now() + 8e3,
    }),
      (t.ce = 0),
      (t.hudKey = ""),
      jj_47(j, e));
  },
  jj_4d = (j, e) => {
    j.clash && (jj_49(j, e), (j.clash = null));
  },
  jj_4e = (j) => {
    ((j.phase = "closing"), (j.closeAt = api.now() + 1500));
    var e = jj_15(j.caster);
    ((e.burnout = api.now() + j.move.burnout),
      (e.hudKey = ""),
      jj_3a(0, j),
      jj_1o(
        j.caster,
        "",
        [
          {
            str: "Domain Collapsed",
            style: { color: "#ff8a8a", fontWeight: "bold" },
          },
        ],
        30,
      ),
      jj_14("glass2", j.center, 1, 0.8));
  },
  jj_4f = (j) => {
    ((j.phase = "done"),
      jj_2y(j.caster) === j &&
        (jjk[j.caster].burnout = api.now() + j.move.burnout));
  },
  jj_4g = (j) => {
    (j.clash && jj_4d(j, !0), "done" !== j.phase && (jj_3a(0, j), jj_4f(j)));
  },
  jj_4h = (j) => {
    for (var e of jjkDomains)
      "done" !== e.phase && jj_4(jj_1(e.center, j)) <= e.radius && jj_4e(e);
  },
  jj_4i = (j) =>
    jjkTechniques[j.tech] &&
    jjkTechniques[j.tech].moves.some((j) => jjkMoves[j].domain),
  jj_4j = () => {
    for (var j of jjkDomains) "done" !== j.phase && jj_45(j);
    jjkDomains = jjkDomains.filter((j) => "done" !== j.phase);
  },
  jj_4k = (j, e, t, r) => {
    var a = jj_15(j),
      i = jjkTechniques[a.tech],
      o = jjkMoves[e],
      n = api.getPosition(j),
      s = [Math.floor(n[0]), Math.floor(n[1]), Math.floor(n[2])],
      _ = jjkDomainSize,
      l = [];
    jj_36(s, _, o.wall, o.accent, l, 4, 90);
    var c = {
      id: api.now() + "_" + j,
      caster: j,
      tech: i,
      move: o,
      type: e,
      center: s,
      radius: _,
      saved: l,
      phase: "intro",
      introAt: api.now() + 3e3,
      endAt: 0,
      inside: [],
      clash: null,
      luck: o.luck || 0,
      jackpot: !1,
    };
    var p = jj_46(c, s);
    if (p) jj_4c(p, c);
    else {
      (jjkDomains.push(c),
        jj_2h(j, a.tech),
        jj_2i(j, a.tech),
        jj_14("bass", s, 1, 0.4),
        jj_14("cannonFire3", s, 1, 0.6),
        jj_14("warperPhase1", s, 1, 0.5),
        jj_1w(s, 30, 1, 1e3));
      var f = jj_22(s, 1.5, [255, 200, 200], c.move.time / 1e3 + 4);
      ((c.light = f),
        jj_16(Math.ceil((c.move.time + 4e3) / 50), () => jj_20(f)));
    }
  },
  jj_4l = (j, e) => {
    var t = jj_15(j);
    if (t.tech) {
      var r = jjkTechniques[t.tech],
        a = jjkMoves[e];
      if (a && a.domain) {
        var i = api.now(),
          o = (t.burnout || 0) - i;
        if (o > 0)
          jj_1k(
            j,
            "BURNOUT! Domain ready in " + (o / 1e3).toFixed(1) + "s",
            "#ffa94d",
          );
        else if (t.ce < a.cost)
          jj_1k(
            j,
            "Domain requires FULL Cursed Energy (" + a.cost + " needed)",
            "#c77dff",
          );
        else {
          var n = jj_34(j, e);
          if (n) jj_1k(j, n, "#ff9b9b");
          else {
            ((t.ce = 0), (t.hudKey = ""), jj_2t(j, 1800), jj_2f(j, 28, !0));
            var s = api.getPosition(j);
            (jjkCutscenes &&
              (jj_6a(s, 1600, j),
              jj_25(j, 2600, !0),
              jj_28(j, 4, [0.2, Math.PI, 0], 0, 0, 0.35),
              jj_6d(j, 20, 4, 8, 0.2, 0.15, Math.PI, 0.5 * Math.PI, 0.3)),
              jj_4k(j, e, r, a));
          }
        }
      }
    }
  },
  jj_4m = (j) => {
    for (var e of api.getPlayerIds())
      try {
        api.sendMessage(e, j);
      } catch (j) {}
  },
  jj_4n = (j, e) => {
    var t = jjkGrades[e];
    (jj_14("levelup", api.getPosition(j), 1, 1),
      jj_14("magicAccent2", api.getPosition(j), 1, 1),
      jj_1k(j, "RANK UP: " + t.name + " Sorcerer!", t.color),
      jj_1o(
        j,
        [
          { str: "RANK UP!\n", style: { color: t.color, fontWeight: "900" } },
          {
            str: t.name.toUpperCase() + " SORCERER",
            style: { color: "#ffffff", fontWeight: "900" },
          },
        ],
        "",
        50,
      ),
      jj_4m([
        {
          str: api.getEntityName(j),
          style: { color: "#ffffff", fontWeight: "bold" },
        },
        { str: " ranked up to ", style: { color: "#cfcfcf" } },
        {
          str: t.name + " Sorcerer!",
          style: { color: t.color, fontWeight: "bold" },
        },
      ]));
  },
  jj_4o = (j, e) => {
    var t = jj_15(j),
      r = jj_1g(t.pts);
    t.pts = (t.pts || 0) + e;
    var a = jj_1g(t.pts);
    (a > r && jj_4n(j, a), jj_6p(j), jj_9c(j));
  },
  jj_4p = () => ({
    customDisplayName: "Sukuna's Finger",
    customDescription:
      "One of the twenty fingers of Ryomen Sukuna.\nHold and click to consume.\nGrants +" +
      jjkFingerCe +
      " max Cursed Energy, +2% technique power and +" +
      jjkHpPerFinger +
      " Max Health.",
    customAttributes: { jjkFinger: !0 },
  }),
  jj_4q = (j) =>
    !(!j || !j.attributes || !j.attributes.customAttributes) &&
    !0 === j.attributes.customAttributes.jjkFinger,
  jj_4r = (j) => {
    for (var e = 0; e < 46; e++) {
      var t = null;
      try {
        t = api.getItemSlot(j, e);
      } catch (j) {
        break;
      }
      if (jj_4q(t)) return !0;
    }
    return !1;
  },
  jj_4s = (j, e) => {
    var t = jj_15(j);
    if ((t.fingers || 0) >= jjkMaxFingers)
      jj_1k(
        j,
        "You have already consumed all " + jjkMaxFingers + " fingers!",
        "#ff9b9b",
      );
    else {
      ((t.fingers = (t.fingers || 0) + 1),
        (t.maxCe = jj_1h(t)),
        (t.ce = Math.min(t.maxCe, t.ce + jjkFingerCe)),
        (t.hudKey = ""),
        jj_6p(j),
        jj_9c(j));
      var r = jj_1b(j);
      (jj_z({
        tex: "generic_2",
        p1: r,
        pow: [0, 0],
        size: [2.4, 3.2],
        life: [0.1, 0.16],
        n: 2,
        cols: jj_e,
      }),
        jj_z({
          tex: "critical_hit",
          p1: r,
          pow: [3, 8],
          size: [0.08, 0.16],
          life: [0.5, 0.9],
          n: 30,
          drag: 0.3,
          cols: jj_d,
        }),
        jj_12([r[0], r[1] - 0.6, r[2]], 3, jj_d, 12),
        jj_14("bassattack", r, 1, 0.6),
        jj_14("magicAccent4", r, 1, 0.8),
        jj_14("rpgKnifeSlice1", r, 1, 0.6),
        jj_1m(j, [0.8, 0, 0, 0.35], 6),
        jj_1o(
          j,
          [
            {
              str: "SUKUNA'S FINGER CONSUMED\n",
              style: { color: "#ff3b3b", fontWeight: "900" },
            },
            {
              str: t.fingers + "/" + jjkMaxFingers + " FINGERS",
              style: { color: "#ffffff", fontWeight: "900" },
            },
          ],
          "",
          50,
        ),
        jj_1k(
          j,
          "Finger " +
            t.fingers +
            "/" +
            jjkMaxFingers +
            ": +" +
            jjkFingerCe +
            " Max CE, +2% Power, +" +
            jjkHpPerFinger +
            " Max Health!",
          "#ff3b3b",
        ),
        jj_4m([
          {
            str: api.getEntityName(j),
            style: { color: "#ffffff", fontWeight: "bold" },
          },
          {
            str:
              " consumed a Sukuna's Finger! (" +
              t.fingers +
              "/" +
              jjkMaxFingers +
              ")",
            style: { color: "#ff3b3b", fontWeight: "bold" },
          },
        ]));
    }
  },
  jj_4t = (j, e) => {
    var t = null;
    try {
      t = api.attemptSpawnDropItem(
        jjkFingerItem,
        j[0],
        j[1] + 0.5,
        j[2],
        1,
        jj_4p(),
      );
    } catch (j) {}
    if (null != t) {
      var r = jjkFingerNext++;
      jjkFingers[r] = { id: t, pos: j.slice(), at: api.now() };
      for (var a of api.getPlayerIds())
        jj_1k(a, "A Sukuna's Finger dropped!", "#ff3b3b");
      (jj_14("bell_chime", j, 1, 1), jj_14("magicAccent4", j, 1, 0.8));
    }
  },
  jj_4u = (j) => {
    for (var e in jjkFingers) {
      var t = jjkFingers[e];
      if (j - t.at > 12e4) delete jjkFingers[e];
      else if (jjkTickN % 10 == 0) {
        var r = t.pos;
        (jj_11([r[0], r[1] + 0.2, r[2]], [0, 1, 0], 6, jj_d, 1.2),
          jj_z({
            tex: "critical_hit",
            p1: [r[0] - 0.3, r[1], r[2] - 0.3],
            p2: [r[0] + 0.3, r[1] + 1, r[2] + 0.3],
            pow: [0.5, 2],
            size: [0.05, 0.12],
            life: [0.4, 0.8],
            n: 2,
            cols: jj_d,
          }));
      }
    }
  },
  jj_4v = (j) => {
    for (var e = 0; e < 46; e++) {
      var t = null;
      try {
        t = api.getItemSlot(j, e);
      } catch (j) {
        break;
      }
      if (jj_4q(t)) return e;
    }
    return null;
  },
  jj_4w = (j) => {
    var e = api.getHeldItem(j);
    if (jj_4q(e)) {
      var t = jj_15(j);
      if (!t.tech)
        return (
          jj_1k(
            j,
            "Only sorcerers can consume Sukuna's Fingers! Type /jjk to choose a technique.",
            "#ff9b9b",
          ),
          !0
        );
      var r = jj_4v(j);
      if (null !== r) {
        if ((t.fingers || 0) >= jjkMaxFingers) {
          jj_4s(j, r);
          return !0;
        }
        var removed = !1;
        try {
          api.setItemSlot(j, r, "Air");
          removed = !0;
        } catch (j) {}
        removed && jj_4s(j, r);
      }
      return !0;
    }
    return !1;
  },
  jj_4x = (j) => {
    var e = api.getPosition(j),
      t = jj_7(10, 20),
      r = 2 * Math.PI * Math.random(),
      a = Math.floor(e[0] + t * Math.cos(r)),
      i = Math.floor(e[2] + t * Math.sin(r)),
      o = jj_31(a, i, Math.floor(e[1]));
    return null === o ? null : [a + 0.5, o + 1, i + 0.5];
  },
  jj_4y = {
    "Grade 4": "Draugr Soldier",
    "Grade 3": "Draugr Archer",
    "Grade 2": "Draugr Knight",
    "Grade 1": "Spike Walker",
    "Special Grade": "Magma Golem",
  },
  jj_4z = (j) => {
    for (var e = Object.keys(jjkCurseTypes), t = [], r = 0; r < e.length; r++) {
      var a = e[r],
        i = jjkCurseTypes[a];
      (!i.minGrade || j >= i.minGrade) && t.push(a);
    }
    return t.length ? t[Math.floor(Math.random() * t.length)] : null;
  },
  jj_50 = (j, e) => {
    var t = jj_y(e.color),
      r = e.boss ? 2.4 : 1;
    (jj_z({
      tex: "generic_2",
      p1: j,
      pow: [0, 0],
      size: [2.5 * r, 3.5 * r],
      life: [0.1, 0.16],
      n: 2,
      cols: jj_g,
    }),
      jj_z({
        tex: "soul_0",
        p1: [j[0] - 0.8 * r, j[1], j[2] - 0.8 * r],
        p2: [j[0] + 0.8 * r, j[1] + 2 * r, j[2] + 0.8 * r],
        d1: [-0.2, 1, -0.2],
        d2: [0.2, 1, 0.2],
        pow: [3, 7],
        size: [0.4, 0.8],
        life: [0.6, 1.1],
        n: 30,
        drag: 0.2,
        cols: t,
      }),
      jj_z({
        tex: "drift",
        p1: [j[0] - r, j[1], j[2] - r],
        p2: [j[0] + r, j[1] + 2 * r, j[2] + r],
        pow: [1, 4],
        size: [0.6 * r, 1.2 * r],
        life: [0.6, 1.2],
        n: 20,
        cols: jj_m,
        blend: 1,
      }),
      jj_14("warperPhase2", j, 0.9, 0.6),
      jj_14("golemGrunt1", j, 0.8, 0.7));
  },
  jj_51 = (j, e, t) => {
    var r = jjkCurseTypes[j];
    if (!r) return null;
    var a = null;
    jjkSpawning = !0;
    try {
      a = api.attemptSpawnMob(jj_4y[j], e[0], e[1], e[2], {
        name: j + " Curse",
        playSoundOnSpawn: !1,
      });
    } catch (j) {}
    if (((jjkSpawning = !1), null == a)) return null;
    var i = (j, e) => {
      try {
        api.setMobSetting(a, j, e);
      } catch (j) {}
    };
    (i("name", j + " Curse"),
      i("maxHealth", r.hp),
      i("attackDamage", r.dmg),
      i("hostilityRadius", 24),
      i("walkingSpeedMultiplier", r.speed),
      i("runningSpeedMultiplier", r.speed),
      i("onDeathItemDrops", [
        {
          itemName: "Gold Coin",
          probabilityOfDrop: 1,
          dropMinAmount: r.coins[0],
          dropMaxAmount: r.coins[1],
        },
      ]));
    try {
      api.setHealth(a, r.hp, null, !0);
    } catch (j) {}
    if (r.scale)
      try {
        api.setLifeformScale(a, r.scale);
      } catch (j) {}
    var o = api.now();
    if (
      ((jjkSpirits[a] = {
        id: a,
        key: j,
        for: t,
        seen: o,
        last: e.slice(),
        hit: 0,
        hitBy: null,
        next: o + 3e3,
        hp: r.hp,
      }),
      jj_6k(a, r),
      jj_50(e, r),
      r.boss)
    ) {
      var n = jj_18(t) ? " near " + api.getEntityName(t) : "";
      jj_4m([
        {
          str: "A Special Grade Curse has appeared" + n + "!",
          style: { color: r.color, fontWeight: "bold" },
        },
      ]);
    }
    return a;
  },
  jj_52 = (j) => {
    delete jjkSpirits[j.id];
    var e = j.last;
    try {
      e = api.getPosition(j.id);
    } catch (j) {}
    jj_z({
      tex: "drift",
      p1: [e[0], e[1] + 1, e[2]],
      pow: [1, 3],
      size: [0.6, 1.2],
      life: [0.6, 1],
      n: 15,
      cols: jj_m,
      blend: 1,
    });
    try {
      api.despawnMob(j.id);
    } catch (j) {}
  },
  jj_53 = (j, e) => {
    var t = jjkSpirits[e];
    if (t) {
      delete jjkSpirits[e];
      var r = jjkCurseTypes[t.key];
      if (r) {
        var a = t.last;
        try {
          a = api.getPosition(e);
        } catch (j) {}
        var i = jj_y(r.color),
          o = r.boss ? 2 : 1,
          n = [a[0], a[1] + o, a[2]];
        (jj_z({
          tex: "generic_2",
          p1: n,
          pow: [0, 0],
          size: [1.5 * o, 2.2 * o],
          life: [0.1, 0.16],
          n: 2,
          cols: jj_g,
        }),
          jj_z({
            tex: "soul_0",
            p1: [a[0] - 0.5 * o, a[1], a[2] - 0.5 * o],
            p2: [a[0] + 0.5 * o, a[1] + 1.6 * o, a[2] + 0.5 * o],
            d1: [-0.2, 1, -0.2],
            d2: [0.2, 1, 0.2],
            pow: [2, 5],
            size: [0.3, 0.6],
            life: [0.6, 1.1],
            n: 25,
            drag: 0.3,
            cols: i,
          }),
          jj_z({
            tex: "drift",
            p1: n,
            pow: [2, 6],
            size: [0.6 * o, 1.2 * o],
            life: [0.6, 1],
            n: 18,
            drag: 0.2,
            cols: jj_m,
            blend: 1,
          }),
          jj_z({
            tex: "glint",
            p1: n,
            pow: [3, 8],
            size: [0.15, 0.3],
            life: [0.5, 0.9],
            n: 14,
            drag: 0.3,
            cols: i,
          }),
          jj_14("glass1", a, 0.8, 0.7),
          jj_14("exp_collect", a, 0.8, 0.8),
          jj_1x("mobDeathSoul", a, [a[0], a[1] + 1.5 * o, a[2]]),
          r.boss && jj_1w(a, 30, 0.7, 700),
          jj_18(j) &&
            (jj_1k(j, "+" + r.pts + "  " + t.key + " Curse exorcised", r.color),
            jj_4o(j, r.pts),
            Math.random() < r.finger && jj_4t(a, j),
            r.boss &&
              jj_4m([
                {
                  str: api.getEntityName(j),
                  style: { color: "#ffffff", fontWeight: "bold" },
                },
                {
                  str: " exorcised a Special Grade Curse!",
                  style: { color: r.color, fontWeight: "bold" },
                },
              ])));
      }
    }
  },
  jj_54 = (j, e, t) => {
    var r = e.boss ? 1.7 : 1,
      a = [t[0] - 0.5 * r, t[1], t[2] - 0.5 * r],
      i = [t[0] + 0.5 * r, t[1] + 1.8 * r, t[2] + 0.5 * r];
    (jj_z({
      tex: "drift",
      p1: a,
      p2: i,
      d1: [-0.2, 1, -0.2],
      d2: [0.2, 1, 0.2],
      pow: [0.3, 1],
      size: [0.4 * r, 0.8 * r],
      life: [0.8, 1.3],
      n: 4,
      cols: jj_m,
      blend: 1,
    }),
      jj_z({
        tex: "critical_hit",
        p1: a,
        p2: i,
        d1: [-0.3, 1, -0.3],
        d2: [0.3, 1, 0.3],
        pow: [0.3, 1.2],
        size: [0.05, 0.12],
        life: [0.5, 0.9],
        n: 3,
        cols: jj_y(e.color),
      }),
      Math.random() < 0.5 &&
        jj_z({
          tex: "scary_face",
          p1: [t[0], t[1] + 2.1 * r, t[2]],
          d1: [0, 1, 0],
          pow: [0.2, 0.5],
          size: [0.35 * r, 0.6 * r],
          life: [0.6, 1],
          n: 1,
          cols: jj_y(e.color),
        }),
      e.boss &&
        (jj_z({
          tex: "soul_0",
          p1: a,
          p2: i,
          d1: [-0.2, 1, -0.2],
          d2: [0.2, 1, 0.2],
          pow: [0.5, 2],
          size: [0.3, 0.7],
          life: [0.5, 0.9],
          n: 5,
          cols: jj_h,
        }),
        jj_z({
          tex: "critical_hit",
          p1: a,
          p2: i,
          pow: [1, 3],
          size: [0.06, 0.12],
          life: [0.6, 1.1],
          n: 4,
          grav: [0, -6, 0],
          cols: jj_i,
        })));
  },
  jj_55 = (j, e, t, r) => {
    var a = api.getPosition(r),
      i = jj_5([a[0] - t[0], 0, a[2] - t[2]]);
    if (0 !== jj_4(i)) {
      try {
        api.applyImpulse(j.id, 16 * i[0], 5, 16 * i[2]);
      } catch (j) {}
      var o = [t[0], t[1] + 1, t[2]];
      (jj_11(o, i, 6, jj_y(e.color), 1.3),
        jj_z({
          tex: "drift",
          p1: o,
          d1: jj_2(i, -1),
          pow: [1, 4],
          size: [0.6, 1.1],
          life: [0.5, 0.9],
          n: 10,
          drag: 0.3,
          cols: jj_m,
          blend: 1,
        }),
        jj_14("sweep6", t, 0.9, 0.6),
        jj_14("knightGrunt1", t, 0.8, 0.9));
    }
  },
  jj_56 = (j, e, t) => {
    var r = api.getPosition(t),
      a = [r[0], r[1] + 0.1, r[2]];
    for (let j = 0; j < 3; j++)
      jj_16(5 * j, () => {
        (jj_12(a, 2.5, jj_h, 10, "generic_2", [0.25, 0.45]),
          jj_z({
            tex: "critical_hit",
            p1: [a[0] - 2, a[1], a[2] - 2],
            p2: [a[0] + 2, a[1] + 0.2, a[2] + 2],
            d1: [-0.1, 1, -0.1],
            d2: [0.1, 1, 0.1],
            pow: [1, 3],
            size: [0.06, 0.14],
            life: [0.4, 0.8],
            n: 10,
            cols: jj_i,
          }));
      });
    (jj_14("bassattack", a, 0.9, 0.7),
      jj_14("golemGrunt2", j.last, 1, 0.5),
      jj_16(16, () => {
        if (jjkSpirits[j.id])
          for (var t of (jj_z({
            tex: "generic_2",
            p1: a,
            pow: [0, 0],
            size: [2.5, 3.5],
            life: [0.1, 0.16],
            n: 2,
            cols: jj_g,
          }),
          jj_z({
            tex: "soul_0",
            p1: [a[0] - 1, a[1], a[2] - 1],
            p2: [a[0] + 1, a[1] + 0.3, a[2] + 1],
            d1: [-0.15, 1, -0.15],
            d2: [0.15, 1, 0.15],
            pow: [8, 16],
            size: [0.6, 1.4],
            life: [0.5, 0.9],
            n: 40,
            drag: 0.3,
            cols: jj_h,
          }),
          jj_z({
            tex: "critical_hit",
            p1: a,
            pow: [8, 18],
            size: [0.08, 0.2],
            life: [0.8, 1.4],
            n: 35,
            drag: 0.4,
            grav: [0, -12, 0],
            cols: jj_i,
          }),
          jj_z({
            tex: "drift",
            p1: [a[0] - 1, a[1], a[2] - 1],
            p2: [a[0] + 1, a[1] + 1, a[2] + 1],
            d1: [-0.2, 1, -0.2],
            d2: [0.2, 1, 0.2],
            pow: [1, 3],
            size: [1.2, 2.2],
            life: [1.2, 2],
            n: 14,
            cols: jj_j,
            blend: 1,
          }),
          jj_14("cannonFire1", a, 1, 0.6),
          jj_1d(j.id, [a[0], a[1] + 0.8, a[2]], 2.6)))
            if (!jjkSpirits[t.id])
              if (jj_5e(t.id)) jj_5f(t.id);
              else {
                try {
                  api.applyHealthChange(t.id, -e.erupt, j.id, !0);
                } catch (j) {}
                try {
                  api.applyImpulse(t.id, 0, 12, 0);
                } catch (j) {}
                jj_18(t.id) && jj_1m(t.id, [1, 0.45, 0.1, 0.35], 4);
              }
      }));
  },
  jj_57 = (j) => {
    var e = 0;
    try {
      e = Math.ceil(api.getHealth(j.id));
    } catch (j) {}
    if (e !== j.hp) {
      j.hp = e;
      try {
        api.setMobSetting(j.id, "name", j.key + " Curse  " + e + " HP");
      } catch (j) {}
    }
  },
  jj_58 = (j, e, t) => {
    var r = jjkCurseTypes[j.key],
      a = !1;
    try {
      var i = api.getHealth(j.id);
      a = "number" == typeof i && i > 0;
    } catch (j) {}
    if (a && r) {
      var o = api.getPosition(j.id);
      j.last = o;
      var n = null,
        s = 1e9;
      for (var _ of t)
        try {
          if (!api.isAlive(_)) continue;
          var l = jj_4(jj_1(api.getPosition(_), o));
          l < s && ((s = l), (n = _));
        } catch (j) {}
      if ((s < 64 && (j.seen = e), e - j.seen > 3e4)) return jj_52(j);
      s > 48 ||
        (jjkTickN % 10 == 0 && jj_54(j, r, o),
        r.boss && jj_57(j),
        e < j.next ||
          null === n ||
          (r.dash && s > 3 && s < 14
            ? (jj_55(j, r, o, n), (j.next = e + 6e3))
            : r.erupt && s < 18 && (jj_56(j, r, n), (j.next = e + 5e3))));
    } else
      r && null !== j.hitBy && e - j.hit < 3e3
        ? jj_53(j.hitBy, j.id)
        : delete jjkSpirits[j.id];
  },
  jj_59 = (j) => {
    if (jjkCursesOn && !(j < jjkNextSpawn)) {
      jjkNextSpawn = j + 1e3 * jjkCurseEverySec;
      var e = Object.keys(jjkSpirits).length;
      for (var t of api.getPlayerIds()) {
        if (e >= jjkCursesMax) return;
        var r = jjk[t];
        if (!jjkCursesOnlyNearSorcerers || (r && r.tech)) {
          try {
            if (!api.isAlive(t)) continue;
          } catch (j) {
            continue;
          }
          var a = 0;
          for (var i in jjkSpirits) jjkSpirits[i].for === t && a++;
          if (!(a >= jjkCursesPerPlayer)) {
            var o = jj_4z(jj_1g(r ? r.pts : 0));
            if (o) {
              var n = null;
              try {
                n = jj_4x(t);
              } catch (j) {}
              n && null !== jj_51(o, n, t) && e++;
            }
          }
        }
      }
    }
  },
  jj_5a = () => {
    var j = api.now();
    if ((jj_59(j), jj_4u(j), jjkTickN % 5 == 0)) {
      var e = api.getPlayerIds();
      for (var t in jjkSpirits) {
        var r = jjkSpirits[t];
        try {
          jj_58(r, j, e);
        } catch (j) {
          api.log("JJK spirit error: " + j);
        }
      }
    }
  },
  jj_5b = (j, e) => {
    var t = jjkSpirits[e];
    t && ((t.hitBy = j), (t.hit = api.now()));
  },
  jj_5c = () => {
    var j = 0;
    for (var e in jjkSpirits) (jj_52(jjkSpirits[e]), j++);
    return j;
  },
  jj_5d = (j, e) => {
    var t = api.getPlayerFacingInfo(j),
      r = api.getPosition(j),
      a = t && t.dir ? jj_5([t.dir[0], 0, t.dir[2]]) : [1, 0, 0],
      i = Math.floor(r[0] + 5 * a[0]),
      o = Math.floor(r[2] + 5 * a[2]),
      n = jj_31(i, o, Math.floor(r[1])),
      s =
        null === n
          ? [r[0] + 5 * a[0], r[1], r[2] + 5 * a[2]]
          : [i + 0.5, n + 1, o + 0.5];
    return jj_51(e, s, j);
  },
  jj_5e = (j) => {
    var e = jjk[j];
    return !(!e || (e.infUntil || 0) <= api.now());
  },
  jj_5f = (j) => {
    var e = null;
    try {
      e = jj_1b(j);
    } catch (j) {
      return;
    }
    (jj_z({
      tex: "glint",
      p1: e,
      pow: [6, 7],
      size: [0.14, 0.28],
      life: [0.25, 0.3],
      n: 36,
      drag: 0,
      cols: jj_p,
    }),
      jj_z({
        tex: "generic_2",
        p1: e,
        pow: [0, 0],
        size: [2.2, 2.8],
        life: [0.08, 0.12],
        n: 1,
        cols: jj_p,
      }),
      jj_z({
        tex: "square_particle",
        p1: e,
        pow: [4, 5],
        size: [0.05, 0.1],
        life: [0.38, 0.42],
        n: 24,
        drag: 0,
        cols: jj_n,
      }),
      jj_14("glass3", e, 0.5, 1.8),
      jj_14("magicAccent1", e, 0.4, 1.6));
  },
  jj_5g = (j, e) => {
    var t = jj_1p(j, e, 1.3);
    return t
      ? ((t.fist = jj_0(jj_1a(j), jj_2(t.dir, 1.2))),
        jj_z({
          tex: "generic_2",
          p1: t.fist,
          d1: t.dir,
          pow: [3, 8],
          size: [0.2, 0.4],
          life: [0.15, 0.25],
          n: 8,
          drag: 0.2,
          cols: jj_c,
        }),
        jj_14("sweep6", t.fist, 0.8, 1.3),
        t)
      : null;
  },
  jj_5h = (j, e, t) => {
    (jj_z({
      tex: "generic_2",
      p1: j,
      pow: [0, 0],
      size: [1.2 * t, 1.8 * t],
      life: [0.07, 0.12],
      n: 2,
      cols: jj_g,
    }),
      jj_13(j, e, Math.round(20 * t), [6 * t, 14 * t]),
      jj_12(j, 2 * t, e, 10, "generic_2", [0.2, 0.4]));
  },
  jj_5i = (j, e, t) => {
    for (var r = 0; r < 4; r++) {
      var a = jj_8();
      jj_z({
        tex: r % 2 ? "glint" : "generic_2",
        p1: jj_0(j, jj_2(a, t)),
        d1: jj_2(a, -1),
        pow: [4.7 * t, 5 * t],
        size: [0.15, 0.35],
        life: [0.38, 0.42],
        n: 3,
        drag: 0,
        cols: e,
      });
    }
  },
  jj_5j = (j) => {
    var e = jjkMoves.Blue,
      t = jj_1p(j, 22, 1.4);
    if (t) {
      var r = t.target
          ? jj_1b(t.target)
          : jj_0(t.from, jj_2(t.dir, Math.max(1.5, t.dist - 1))),
        a = jj_0(jj_1a(j), jj_2(t.dir, 0.9));
      (jj_11(a, jj_5(jj_1(r, a)), Math.max(0.5, jj_4(jj_1(r, a))), jj_n, 1.5),
        jj_1o(
          j,
          "",
          [
            {
              str: "「 Lapse: Blue 」",
              style: { color: "#7fc4ff", fontWeight: "900" },
            },
          ],
          30,
        ),
        jj_2e(j, "Lapse: Blue.", 20, 30),
        jj_14("bass", r, 1, 1.6),
        jj_14("magicAccent3", r, 1, 0.7));
      var i = jj_22(r, 0.5, [70, 150, 255], 40),
        o = jj_1y(
          "ParticleEmitter",
          Object.assign(
            jj_6e(
              "glint",
              jj_n,
              40,
              [0.12, 0.28],
              5,
              0.4,
              [0.3, 0.5],
              [-4, -2],
            ),
            { emitterShape: "ring" },
          ),
          r,
          40,
        );
      for (let t = 1; t <= 30; t++)
        jj_16(t, () => {
          if (t % 2 == 0) {
            (jj_z({
              tex: "generic_2",
              p1: r,
              pow: [0, 0.2],
              size: [1.6, 2.4],
              life: [0.12, 0.2],
              n: 2,
              cols: jj_n,
            }),
              jj_5i(r, jj_n, 5),
              jj_z({
                tex: "square_particle",
                p1: jj_0(r, jj_2(jj_8(), 5)),
                pow: [0, 1],
                size: [0.15, 0.3],
                life: [0.3, 0.4],
                n: 3,
                cols: jj_v,
                blend: 1,
              }));
            for (var a = 0; a < 8; a++) {
              var n = 0.4 * t + (a * Math.PI) / 4;
              jj_z({
                tex: "glint",
                p1: [
                  r[0] + 2.2 * Math.cos(n),
                  r[1] + 0.4 * Math.sin(2 * n),
                  r[2] + 2.2 * Math.sin(n),
                ],
                pow: [0, 0.2],
                size: [0.15, 0.3],
                life: [0.15, 0.25],
                n: 1,
                cols: jj_n,
              });
            }
          }
          if (
            (t % 6 == 0 && jj_23(i, 0.5 + (t / 30) * 1.1, [70, 150, 255]),
            t % 3 == 0)
          )
            for (var s of jj_1d(j, r, 9)) {
              var _ = jj_1(r, s.c),
                l = jj_4(_);
              if (!(l < 0.6)) {
                try {
                  api.applyImpulse(
                    s.id,
                    (_[0] / l) * 5,
                    (_[1] / l) * 5 + 1.5,
                    (_[2] / l) * 5,
                  );
                } catch (j) {}
                jj_1v(s.id, 0.2, 150);
              }
            }
          if (t % 6 == 5) {
            for (var c of jj_1d(j, r, 3.2)) jj_1j(j, c.id, e.dmg, null, e.item);
            jj_14("hit2", r, 0.6, 0.7);
          }
          if (30 === t) {
            for (var p of (jj_20(i),
            jj_20(o),
            jj_5h(r, jj_n, 2),
            jj_2l(r, 4.5, jj_n, 2),
            jj_z({
              tex: "glint",
              p1: r,
              pow: [8, 18],
              size: [0.18, 0.35],
              life: [0.4, 0.8],
              n: 40,
              drag: 0.3,
              cols: jj_n,
            }),
            jj_1x("blueFirecrackerLarge", r),
            jj_1w(r, 18, 0.6, 500),
            jj_1d(j, r, 4.5)))
              jj_1j(j, p.id, e.burst, null, e.item);
            (jj_14("glass3", r, 1, 0.6), jj_14("bassattack", r, 1, 0.9));
          }
        });
    }
  },
  jj_5k = (j, e, t) => {
    var r = jjkMoves.Red;
    for (var a of (jj_z({
      tex: "generic_2",
      p1: e,
      pow: [0, 0],
      size: [4.5, 6.5],
      life: [0.08, 0.14],
      n: 3,
      cols: jj_g,
    }),
    jj_2l(e, 4.5, jj_d, 2),
    jj_z({
      tex: "generic_2",
      p1: e,
      pow: [30, 35],
      size: [0.5, 0.9],
      life: [0.38, 0.42],
      n: 60,
      drag: 0,
      cols: jj_d,
    }),
    jj_z({
      tex: "critical_hit",
      p1: e,
      pow: [12, 26],
      size: [0.12, 0.28],
      life: [0.5, 0.9],
      n: 50,
      drag: 0.3,
      cols: jj_d,
    }),
    jj_2k(e, 45, [10, 20]),
    jj_1x("redFirecrackerLarge", e),
    jj_2j(e, 3.5, ["Cracked Stone Bricks", "Gravel"], !0),
    jj_1w(e, 25, 0.8, 600),
    jj_14("cannonFire2", e, 1, 0.8),
    jj_14("bassattack", e, 1, 0.7),
    jj_14("zapAccent2", e, 1, 0.8),
    jj_1d(j, e, 5))) {
      var i = jj_5(jj_1(a.c, e));
      jj_1j(j, a.id, r.dmg, [30 * i[0], 12, 30 * i[2]], r.item);
    }
  },
  jj_5l = (j) => {
    (jj_1o(
      j,
      "",
      [
        {
          str: "「 Reversal: Red 」",
          style: { color: "#ff6b6b", fontWeight: "900" },
        },
      ],
      30,
    ),
      jj_2e(j, "Reversal: Red.", 20, 30),
      jj_14("bass", jj_1a(j), 1, 1.2),
      jj_14("magicAccent4", jj_1a(j), 1, 0.9));
    var e = jj_22(jj_1a(j), 0.25, [255, 50, 50], 40);
    for (let t = 0; t < 6; t++)
      jj_16(t, () => {
        var r = api.getPlayerFacingInfo(j);
        if (r && r.dir) {
          var a = jj_0(jj_1a(j), jj_2(jj_5(r.dir), 1));
          (jj_1z(e, a),
            jj_23(e, 0.25 + 0.08 * t, [255, 50, 50]),
            jj_z({
              tex: "generic_2",
              p1: a,
              pow: [0, 0.2],
              size: [0.6 + 0.1 * t, 0.9 + 0.12 * t],
              life: [0.1, 0.16],
              n: 2,
              cols: jj_d,
            }),
            jj_5i(a, jj_d, 1.8));
        }
      });
    jj_16(6, () => {
      if (!api.isAlive(j)) return jj_20(e);
      var t = jj_1p(j, 35, 1.4);
      if (!t) return jj_20(e);
      var r = jj_0(jj_1a(j), jj_2(t.dir, 1)),
        a = jj_1(t.end, r),
        i = Math.max(0.5, jj_4(a)),
        o = Math.max(1, Math.min(9, Math.ceil(i / 4)));
      (jj_14("cannonFire1", r, 1, 1.3), jj_1v(j, 0.45, 250));
      var n = jj_6f(r, jj_d, 1.2, 20);
      for (let j = 1; j <= o; j++)
        jj_16(j - 1, () => {
          var t = jj_0(r, jj_2(a, j / o));
          (jj_1z(e, t),
            jj_1z(n, t),
            jj_z({
              tex: "generic_2",
              p1: t,
              pow: [0, 0.2],
              size: [1.2, 1.7],
              life: [0.1, 0.15],
              n: 2,
              cols: jj_d,
            }),
            jj_11(t, jj_2(jj_5(a), -1), i / o, jj_d, 1.8),
            jj_z({
              tex: "critical_hit",
              p1: t,
              pow: [2, 6],
              size: [0.08, 0.16],
              life: [0.2, 0.4],
              n: 6,
              cols: jj_d,
            }));
        });
      jj_16(o, () => {
        (jj_20(e), jj_20(n), jj_5k(j, t.end, t.target));
      });
    });
  },
  jj_5m = (j, e) => {
    for (
      var t = api.now(),
        r = Math.floor(j[0]),
        a = Math.floor(j[1]),
        i = Math.floor(j[2]),
        o = -2;
      o <= 2;
      o++
    )
      for (var n = -2; n <= 2; n++)
        for (var s = -2; s <= 2; s++) {
          var _ = r + o,
            l = a + n,
            c = i + s,
            p = _ + 0.5 - j[0],
            f = l + 0.5 - j[1],
            d = c + 0.5 - j[2];
          if (!(p * p + f * f + d * d > e * e)) {
            var h = _ + "|" + l + "|" + c;
            if (void 0 === jjkDomainCells[h] && !jjkErasedCells[h])
              try {
                if (!api.isBlockInLoadedChunk(_, l, c)) continue;
                var u = api.getBlock(_, l, c);
                if ("Air" === u || jj_2r.test(u) || !jj_35(_, l, c)) continue;
                (api.setBlock(_, l, c, "Air"),
                  jjkErased.push([
                    _,
                    l,
                    c,
                    u,
                    t + 1e3 * jjkPurpleRestoreSec,
                    "Air",
                  ]),
                  (jjkErasedCells[h] = 1));
              } catch (j) {}
          }
        }
  },
  jj_5n = (j, e) => {
    if (jjkErased.length && (e || jjkTickN % 10 == 0)) {
      var t = [],
        r = 0;
      for (var a of jjkErased)
        if (!e && j < a[4]) t.push(a);
        else {
          delete jjkErasedCells[a[0] + "|" + a[1] + "|" + a[2]];
          try {
            api.getBlock(a[0], a[1], a[2]) === (a[5] || "Air") &&
              api.setBlock(a[0], a[1], a[2], a[3]);
          } catch (j) {}
          !e &&
            r < 6 &&
            Math.random() < 0.15 &&
            (r++,
            jj_z({
              tex: "glint",
              p1: [a[0] + 0.5, a[1] + 0.5, a[2] + 0.5],
              pow: [0.5, 1.5],
              size: [0.1, 0.2],
              life: [0.4, 0.7],
              n: 4,
              cols: jj_o,
            }));
        }
      jjkErased = t;
    }
  },
  jj_5o = (j) => {
    var e = jjkMoves["Hollow Purple"],
      t = api.getPlayerFacingInfo(j);
    if (t && t.dir) {
      var r = jj_5(t.dir),
        a = jj_9(r);
      (jj_2t(j, 1700),
        jj_2f(j, 30, !1),
        jjkCutscenes &&
          (jj_6a(jj_1a(j), 1400, j),
          jj_25(j, 3e3, !0),
          jj_28(j, 3.5, [0.1, Math.PI, 0], 0, 0, 0.3)),
        jj_1o(
          j,
          "",
          [
            {
              str: "「 Hollow Technique: Purple 」",
              style: { color: "#c77dff", fontWeight: "900" },
            },
          ],
          60,
        ),
        jj_2e(j, "Lapse: Blue.", 30, 12),
        jj_14("bass", jj_1a(j), 1, 0.6),
        jj_14("suspenseRiser", jj_1a(j), 1, 1.2));
      var i = jj_22(jj_1a(j), 0.45, [70, 150, 255], 50),
        o = jj_22(jj_1a(j), 0.45, [255, 50, 50], 50);
      for (let e = 0; e < 30; e += 2)
        jj_16(e, () => {
          var t = jj_0(jj_1a(j), jj_2(r, 1.3)),
            n = 1.4 * (1 - e / 30) + 0.15,
            s = 0.35 * e,
            _ = jj_0(
              jj_2(a.right, Math.cos(s) * n),
              jj_2(a.up, Math.sin(s) * n * 0.5),
            ),
            l = jj_0(t, _),
            c = jj_1(t, _);
          (jj_1z(i, l),
            jj_1z(o, c),
            jj_z({
              tex: "generic_2",
              p1: l,
              pow: [0, 0.2],
              size: [0.7, 1],
              life: [0.12, 0.18],
              n: 2,
              cols: jj_n,
            }),
            jj_z({
              tex: "generic_2",
              p1: c,
              pow: [0, 0.2],
              size: [0.7, 1],
              life: [0.12, 0.18],
              n: 2,
              cols: jj_d,
            }),
            jj_5i(l, jj_n, 1.6),
            jj_5i(c, jj_d, 1.6),
            10 === e &&
              (jj_2e(j, "Reversal: Red.", 30, 12),
              jjkCutscenes && jj_28(j, 4, [0.2, 0.75 * Math.PI, 0], 0, 0, 0.4)),
            20 === e &&
              (jj_2e(j, "Hollow Technique: Purple.", 30, 30),
              jjkCutscenes &&
                jj_28(j, 4.5, [0.15, 1.25 * Math.PI, 0], 0.15, 400, 0.4),
              jj_1w(t, 20, 0.35, 500)));
        });
      jj_16(30, () => {
        if ((jj_20(i), jj_20(o), api.isAlive(j))) {
          jjkCutscenes && jj_28(j, 9, [0.3, Math.PI / 2, 0], 0, 300, 1);
          var t = jj_0(jj_1a(j), jj_2(r, 1.5)),
            n = jj_22(t, 4, [190, 90, 255], 40),
            s = jj_6f(t, jj_o, 2.5, 40);
          for (var _ of (jj_z({
            tex: "generic_2",
            p1: t,
            pow: [0, 0],
            size: [5, 7],
            life: [0.1, 0.16],
            n: 3,
            cols: jj_g,
          }),
          jj_z({
            tex: "glint",
            p1: t,
            pow: [6, 14],
            size: [0.2, 0.4],
            life: [0.4, 0.7],
            n: 50,
            drag: 0.3,
            cols: jj_o,
          }),
          jj_2l(t, 3, jj_o, 1),
          jj_14("glass2", t, 1, 0.4),
          jj_14("cannonFire3", t, 1, 0.5),
          jj_14("bassattack", t, 1, 0.4),
          jj_14("hauntedHorrorImpact", t, 1, 0.7),
          jj_1w(t, 45, 0.9, 1200),
          jj_2d(t, 40)))
            jj_1m(_, [0.8, 0.6, 1, 0.45], 3);
          var l = {};
          for (let i = 1; i <= 15; i++)
            jj_16(i, () => {
              var o = jj_0(t, jj_2(r, 3 * i));
              (jj_1z(n, o),
                jj_1z(s, o),
                jj_z({
                  tex: "generic_2",
                  p1: o,
                  pow: [0, 0.3],
                  size: [3.4, 4.4],
                  life: [0.12, 0.2],
                  n: 3,
                  cols: jj_o,
                }),
                jj_z({
                  tex: "generic_2",
                  p1: o,
                  pow: [0, 0.2],
                  size: [1.6, 2.2],
                  life: [0.1, 0.16],
                  n: 2,
                  cols: jj_g,
                }));
              for (var _ = 0; _ < 8; _++) {
                var c = 0.7 * i + (_ * Math.PI) / 4,
                  p = jj_0(
                    jj_2(a.right, 2.4 * Math.cos(c)),
                    jj_2(a.up, 2.4 * Math.sin(c)),
                  );
                jj_z({
                  tex: "glint",
                  p1: jj_0(o, p),
                  d1: jj_2(r, -1),
                  pow: [1, 4],
                  size: [0.18, 0.35],
                  life: [0.3, 0.5],
                  n: 2,
                  drag: 0.3,
                  cols: jj_o,
                });
              }
              for (var f of (jj_z({
                tex: "drift",
                p1: o,
                d1: jj_2(r, -1),
                pow: [1, 4],
                size: [1.2, 2.2],
                life: [0.6, 1],
                n: 8,
                drag: 0.3,
                cols: jj_f,
                blend: 1,
              }),
              jj_11(o, jj_2(r, -1), 3, jj_o, 3),
              jj_2k(o, 10, [4, 10]),
              i % 3 == 0 && jj_14("bassattack", o, 0.8, 1.4),
              jjkPurpleErases && jj_5m(o, 2.1),
              jj_1d(j, o, 3.4)))
                l[f.id] ||
                  ((l[f.id] = !0),
                  jj_1j(j, f.id, e.dmg, [14 * r[0], 6, 14 * r[2]], e.item),
                  jj_13(f.c, jj_o, 30, [6, 16]));
              15 === i &&
                (jj_20(n),
                jj_20(s),
                jj_2l(o, 5, jj_o, 2),
                jj_1x("purpleFirecrackerLarge", o),
                jj_14("glass1", o, 1, 0.5));
            });
        }
      });
    }
  },
  jj_5p = (j) => {
    var e = jjkMoves[1 / 0],
      t = jj_15(j);
    ((t.infUntil = api.now() + e.time), (t.hudKey = ""));
    var r = jj_1b(j);
    (jj_z({
      tex: "glint",
      p1: r,
      pow: [7, 8],
      size: [0.18, 0.35],
      life: [0.3, 0.35],
      n: 70,
      drag: 0,
      cols: jj_p,
    }),
      jj_z({
        tex: "generic_2",
        p1: r,
        pow: [0, 0],
        size: [3, 4],
        life: [0.1, 0.16],
        n: 2,
        cols: jj_p,
      }),
      jj_12([r[0], r[1] - 0.8, r[2]], 3.5, jj_p, 14, "glint", [0.18, 0.35]),
      jj_14("harp_pling", r, 1, 1.4),
      jj_14("magicAccent2", r, 1, 1.2),
      jj_1k(
        j,
        "Infinity: nothing can touch you for " + e.time / 1e3 + "s",
        "#bfe9ff",
      ));
  },
  jj_5q = (j) => {
    var e = jjkMoves["Divergent Fist"],
      t = jj_5g(j, 4.5);
    if (t && t.target) {
      var r = t.target,
        a = jj_1b(r),
        i = jj_8t(j, r, e.dmg);
      (jj_5h(a, jj_i, 1),
        jj_14("hit3", a, 1, 1.1),
        jj_1w(a, 8, 0.3, 200),
        jj_1j(j, r, i, jj_2(t.dir, 6), e.item),
        jj_16(6, () => {
          if (jj_1c(r, j)) {
            var a = jj_1b(r);
            (jj_5h(a, jj_n, 1.5),
              jj_2l(a, 2.5, jj_n, 1),
              jj_z({
                tex: "generic_2",
                p1: a,
                pow: [6, 12],
                size: [0.35, 0.7],
                life: [0.3, 0.5],
                n: 40,
                drag: 0.3,
                cols: jj_n,
              }),
              jj_1x("blueFirecrackerSmall", a),
              jj_14("bassattack", a, 0.9, 1.2),
              jj_1w(a, 10, 0.45, 300),
              jj_1j(j, r, e.dmg2, [14 * t.dir[0], 5, 14 * t.dir[2]], e.item));
          }
        }));
    }
  },
  jj_5r = (j) => {
    var e = jjkMoves["Manji Kick"],
      t = api.getPlayerFacingInfo(j);
    if (t && t.dir) {
      var r = jj_5([t.dir[0], 0, t.dir[2]]);
      if (0 !== jj_4(r)) {
        try {
          api.applyImpulse(j, 20 * r[0], 6, 20 * r[2]);
        } catch (j) {}
        var a = api.getPosition(j);
        (jj_z({
          tex: "drift",
          p1: [a[0] - 0.5, a[1], a[2] - 0.5],
          p2: [a[0] + 0.5, a[1] + 0.2, a[2] + 0.5],
          pow: [1, 3],
          size: [0.6, 1.2],
          life: [0.5, 0.8],
          n: 18,
          cols: jj_j,
          blend: 1,
        }),
          jj_1x("stomp", a),
          jj_14("sweep6", a, 1, 0.8),
          jj_14("bigDrumSwish1", a, 1, 1));
        var i = !1;
        for (let t = 1; t <= 8; t++)
          jj_16(t, () => {
            if (!i && jj_18(j)) {
              var t = jj_1b(j);
              jj_z({
                tex: "generic_2",
                p1: t,
                d1: jj_2(r, -1),
                pow: [2, 5],
                size: [0.4, 0.7],
                life: [0.2, 0.3],
                n: 7,
                drag: 0.3,
                cols: jj_i,
              });
              var a = jj_1d(j, jj_0(t, jj_2(r, 0.8)), 2.2);
              if (a.length) {
                i = !0;
                var o = a[0],
                  n = jj_8t(j, o.id, e.dmg);
                (jj_5h(o.c, jj_i, 1.5), jj_2l(o.c, 2.5, jj_i, 1));
                try {
                  jj_2j(
                    api.getPosition(o.id),
                    1.8,
                    ["Cracked Stone Bricks"],
                    !1,
                  );
                } catch (j) {}
                (jj_1w(o.c, 12, 0.6, 350),
                  jj_14("hit3", o.c, 1, 0.8),
                  jj_14("bassattack", o.c, 0.8, 1),
                  jj_1j(j, o.id, n, [24 * r[0], 10, 24 * r[2]], e.item));
              }
            }
          });
      }
    }
  },
  jj_5s = (j) => {
    var e = jj_15(j);
    ((e.bfNext = !0), (e.bfUntil = api.now() + 6e3), (e.hudKey = ""));
    var t = jj_1b(j),
      r = api.getPosition(j);
    (jj_13(t, jj_f, 30, [3, 8], 1, [0.14, 0.28]),
      jj_13(t, jj_d, 30, [3, 8]),
      jj_z({
        tex: "drift",
        p1: [r[0] - 0.5, r[1], r[2] - 0.5],
        p2: [r[0] + 0.5, r[1] + 0.2, r[2] + 0.5],
        d1: [-0.1, 1, -0.1],
        d2: [0.1, 1, 0.1],
        pow: [6, 12],
        size: [0.5, 1],
        life: [0.5, 0.9],
        n: 30,
        drag: 0.3,
        cols: jj_f,
        blend: 1,
      }));
    for (var a = 0; a < 4; a++) jj_2m(t, jj_0(t, jj_2(jj_8(), 1.8)), jj_d, 3);
    (jj_z({
      tex: "generic_2",
      p1: t,
      pow: [0, 0],
      size: [1.8, 2.4],
      life: [0.08, 0.12],
      n: 2,
      cols: jj_d,
    }),
      jj_1o(
        j,
        "",
        [
          {
            str: "「 Focus 」",
            style: { color: "#ff3b3b", fontWeight: "900" },
          },
        ],
        30,
      ),
      jj_2e(j, "Focus...", 16, 25),
      jj_14("bassattack", t, 0.9, 1.4),
      jj_14("suspenseRiser", t, 0.8, 1.6),
      jj_1k(j, "Your next hit is a BLACK FLASH", "#ff3b3b"));
  },
  jj_5t = (j, e) => {
    (jj_z({
      tex: "drift",
      p1: [j[0] - 1.1 * e, j[1] + 0.05, j[2] - 1.1 * e],
      p2: [j[0] + 1.1 * e, j[1] + 0.1, j[2] + 1.1 * e],
      pow: [0, 0.3],
      size: [0.6 * e, 1.2 * e],
      life: [0.8, 1.2],
      n: 18,
      cols: jj_q,
      blend: 1,
    }),
      jj_z({
        tex: "critical_hit",
        p1: [j[0] - e, j[1], j[2] - e],
        p2: [j[0] + e, j[1] + 0.2, j[2] + e],
        d1: [-0.1, 1, -0.1],
        d2: [0.1, 1, 0.1],
        pow: [1, 3],
        size: [0.05, 0.12],
        life: [0.5, 0.9],
        n: 8,
        cols: jj_s,
      }));
  },
  jj_5u = (j) => {
    delete jjkShiki[j.id];
    try {
      jj_5t(api.getPosition(j.id), 0.7);
    } catch (j) {}
    try {
      api.despawnMob(j.id);
    } catch (j) {}
  },
  jj_5v = (j) => {
    var e = jjkMoves["Divine Dogs"];
    for (var t in jjkShiki)
      jjkShiki[t].owner !== j || jjkShiki[t].atk || jj_5u(jjkShiki[t]);
    var r = api.getPosition(j),
      a = api.getPlayerFacingInfo(j),
      i = a && a.dir ? jj_5([a.dir[0], 0, a.dir[2]]) : [1, 0, 0];
    0 === jj_4(i) && (i = [1, 0, 0]);
    var o = api.now(),
      n = null;
    try {
      n = api.getPlayerDbId(j);
    } catch (j) {}
    for (var s = -1; s <= 1; s += 2) {
      var _ = [
        r[0] + 1.5 * i[0] - i[2] * s * 1.2,
        r[1],
        r[2] + 1.5 * i[2] + i[0] * s * 1.2,
      ];
      jj_5t(_, 0.8);
      var l = s < 0 ? "Divine Dog: White" : "Divine Dog: Black",
        c = null;
      jjkSpawning = !0;
      try {
        c = api.attemptSpawnMob("Wolf", _[0], _[1], _[2], {
          name: l,
          playSoundOnSpawn: !1,
          variation: s < 0 ? "white" : "grey",
        });
      } catch (j) {}
      if (((jjkSpawning = !1), null != c)) {
        var p = (j, e) => {
          try {
            api.setMobSetting(c, j, e);
          } catch (j) {}
        };
        (p("name", l),
          p("maxHealth", 60),
          p("hostilityRadius", 0),
          p("onDeathItemDrops", []),
          n && p("ownerDbId", n));
        try {
          api.setHealth(c, 60, null, !0);
        } catch (j) {}
        jjkShiki[c] = { id: c, owner: j, until: o + e.time, biteAt: 0, far: 0 };
      }
    }
    (jj_1o(
      j,
      "",
      [
        {
          str: "「 Divine Dogs 」",
          style: { color: "#b9a8ff", fontWeight: "900" },
        },
      ],
      30,
    ),
      jj_2e(j, "Divine Dogs.", 20, 25),
      jj_14("dogBark1", r, 1, 0.9),
      jj_16(6, () => jj_14("dogBark2", r, 1, 0.8)),
      jj_14("warperPhase1", r, 1, 0.6),
      jj_14("bass", r, 0.8, 0.7));
  },
  jj_5w = (j, e) => {
    var t = jjk[j.owner],
      r = api.now(),
      a = (e) => null != e && jj_1c(e, j.owner) && !jjkShiki[e],
      i = jj_2y(j.owner);
    if (i && "Chimera Shadow Garden" === i.type && "active" === i.phase) {
      var o = null,
        n = 30;
      for (var s of i.inside || [])
        if (a(s))
          try {
            var _ = jj_4(jj_1(api.getPosition(s), e));
            _ < n && ((n = _), (o = s));
          } catch (j) {}
      if (null !== o) return o;
    }
    if (t && r - (t.lastTargetAt || 0) < 6e3 && a(t.lastTarget))
      return t.lastTarget;
    if (t && r - (t.lastHurtAt || 0) < 6e3 && a(t.lastHurtBy))
      return t.lastHurtBy;
    var l = null,
      c = 12;
    for (var p in jjkSpirits)
      try {
        var f = jj_4(jj_1(api.getPosition(jjkSpirits[p].id), e));
        f < c && ((c = f), (l = jjkSpirits[p].id));
      } catch (j) {}
    return l;
  },
  jj_5x = (j) => {
    if (jjkTickN % 5 == 0)
      for (var e in jjkShiki) {
        var t = jjkShiki[e],
          r = !1;
        try {
          var a = api.getHealth(t.id);
          r = "number" == typeof a && a > 0;
        } catch (j) {}
        if (r)
          if (j > t.until || !jj_18(t.owner)) jj_5u(t);
          else
            try {
              var i = api.getPosition(t.id);
              jjkTickN % 10 == 0 &&
                jj_z({
                  tex: "drift",
                  p1: [i[0] - 0.4, i[1], i[2] - 0.4],
                  p2: [i[0] + 0.4, i[1] + 0.8, i[2] + 0.4],
                  d1: [-0.1, 1, -0.1],
                  d2: [0.1, 1, 0.1],
                  pow: [0.3, 0.8],
                  size: [0.3, 0.6],
                  life: [0.6, 1],
                  n: 2,
                  cols: jj_q,
                  blend: 1,
                });
              var o = jj_5w(t, i);
              if (null === o) continue;
              var n = api.getPosition(o),
                s = jj_1(n, i),
                _ = jj_4(s);
              if (t.atk && _ <= t.atk.range) {
                var l = t.atk;
                if (((t.far = 0), j < t.biteAt)) continue;
                t.biteAt = j + l.cd;
                var c = jj_1b(o),
                  p = jj_5([s[0], 0, s[2]]);
                (jj_10(
                  c,
                  jj_a(jj_9(jj_5([s[0], 0.3, s[2]])), Math.random() * Math.PI),
                  2.4,
                  1.4,
                ),
                  jj_5h(c, l.cols, 1.4),
                  jj_2l([n[0], n[1] + 0.3, n[2]], 3, l.cols, 1),
                  jj_1w(c, 12, 0.6, 350),
                  jj_14(l.snd, c, 1, l.pitch || 0.6),
                  jj_14("lowDrum2", c, 1, 0.8),
                  jj_1j(
                    t.owner,
                    o,
                    jjkMoves[l.move].dmg,
                    [p[0] * l.kb, 6, p[2] * l.kb],
                    l.item,
                  ));
                continue;
              }
              if (_ <= 2.4) {
                if (((t.far = 0), j < t.biteAt)) continue;
                t.biteAt = j + 900;
                var f = jj_1b(o);
                (jj_10(f, jj_5([s[0], 0.6, s[2]]), 0.8, 0.7),
                  jj_13(f, jj_e, 10, [4, 9]),
                  jj_14(
                    "dogGrowl" + (1 + Math.floor(3 * Math.random())),
                    f,
                    0.8,
                    1,
                  ),
                  jj_1j(
                    t.owner,
                    o,
                    jjkMoves["Divine Dogs"].dmg,
                    jj_2(jj_5([s[0], 0, s[2]]), 5),
                    jjkMoves["Divine Dogs"].item,
                  ));
              } else if (_ > 9) {
                if ((t.far++, t.far >= 4)) {
                  t.far = 0;
                  var d = jj_5([s[0], 0, s[2]]),
                    h = [n[0] - 1.5 * d[0], n[1], n[2] - 1.5 * d[2]];
                  (jj_5t(i, 0.6),
                    api.setPosition(t.id, h[0], h[1], h[2]),
                    jj_5t(h, 0.6));
                }
              } else {
                var u = jj_5([s[0], 0, s[2]]),
                  g = t.atk ? t.atk.speed || 12 : 7;
                api.applyImpulse(t.id, u[0] * g, 3, u[2] * g);
              }
            } catch (j) {}
        else delete jjkShiki[e];
      }
  },
  jj_5y = (j, e) => {
    var t = jj_1p(j, e, 1.5);
    return t
      ? ((t.spot = t.target
          ? api.getPosition(t.target)
          : jj_0(t.from, jj_2(t.dir, Math.max(1, t.dist - 0.3)))),
        t)
      : null;
  },
  jj_5z = (j) => {
    var e = jjkMoves.Nue,
      t = jj_5y(j, 30);
    if (t) {
      var r = t.spot;
      (jj_1o(
        j,
        "",
        [{ str: "「 Nue 」", style: { color: "#ffe066", fontWeight: "900" } }],
        30,
      ),
        jj_2e(j, "Nue.", 20, 20),
        jj_5t(api.getPosition(j), 0.9),
        jj_14("warperPhase1", r, 1, 0.8),
        jj_14("zapAccent1", r, 1, 0.8));
      for (let j = 0; j < 10; j++)
        jj_16(j, () => {
          var e = [r[0], r[1] + 1 + 11 * (1 - j / 10), r[2]];
          (jj_z({
            tex: "drift",
            p1: e,
            d1: [-1, 0.5, 0],
            d2: [-1, 0.6, 0],
            pow: [0, 10],
            size: [0.6, 1.1],
            life: [0.38, 0.42],
            n: 10,
            drag: 0,
            cols: jj_q,
            blend: 1,
          }),
            jj_z({
              tex: "drift",
              p1: e,
              d1: [1, 0.5, 0],
              d2: [1, 0.6, 0],
              pow: [0, 10],
              size: [0.6, 1.1],
              life: [0.38, 0.42],
              n: 10,
              drag: 0,
              cols: jj_q,
              blend: 1,
            }),
            jj_13(e, jj_t, 8, [2, 6]),
            j % 3 == 0 &&
              jj_2m(
                e,
                jj_0(e, [jj_7(-2, 2), jj_7(-1.5, 0), jj_7(-2, 2)]),
                jj_t,
                3,
              ));
        });
      jj_16(10, () => {
        for (var t = [r[0], r[1] + 10, r[2]], a = 0; a < 6; a++)
          jj_2m(
            [t[0] + jj_7(-2, 2), t[1], t[2] + jj_7(-2, 2)],
            [r[0] + jj_7(-1, 1), r[1] + 0.2, r[2] + jj_7(-1, 1)],
            jj_t,
            7,
          );
        for (var i of (jj_5h([r[0], r[1] + 0.5, r[2]], jj_t, 2),
        jj_2l([r[0], r[1] + 0.6, r[2]], 3.5, jj_t, 1),
        jj_1x("yellowFirecrackerLarge", [r[0], r[1] + 1, r[2]]),
        jj_2j(r, 2.5, ["Black Concrete", "Yellow Concrete"], !1),
        jj_1w(r, 18, 0.7, 450),
        jj_14("cannonFire2", r, 1, 1.5),
        jj_14("zapAccent2", r, 1, 1),
        jj_14("glass1", r, 1, 1.5),
        jj_14("bassattack", r, 0.9, 1.2),
        jj_1d(j, [r[0], r[1] + 0.8, r[2]], 3.5)))
          (jj_1j(j, i.id, e.dmg, [0, 4, 0], e.item),
            jj_2x(i.id, 1e3),
            jj_18(i.id) && jj_1m(i.id, [1, 0.95, 0.5, 0.5], 3));
      });
    }
  },
  jj_60 = (j) => {
    var e = jjkMoves["Max Elephant"],
      t = jj_5y(j, 25);
    if (t) {
      var r = t.spot;
      (jj_1o(
        j,
        "",
        [
          {
            str: "「 Max Elephant 」",
            style: { color: "#7fd8ff", fontWeight: "900" },
          },
        ],
        35,
      ),
        jj_2e(j, "Max Elephant.", 24, 30),
        jj_5t(r, 2.2),
        jj_14("trumpetFlare", r, 1, 0.5),
        jj_14("bearRoar1", r, 1, 0.5),
        jjkCutscenes && jj_29(j, [r[0], r[1] + 9, r[2]], 900, 350));
      var a = jj_1y(
        "BloxdBlock",
        { blockName: "Water", size: [5, 4, 5], hideDist: 150 },
        [r[0], r[1] + 16, r[2]],
        30,
      );
      for (let e = 1; e <= 16; e++)
        jj_16(e, () => {
          (e <= 12 && jj_1z(a, [r[0], r[1] + 16 - (14 * e) / 12, r[2]]),
            e >= 6 &&
              (jj_z({
                tex: "bubble",
                p1: [r[0] - 2.2, r[1] + 10, r[2] - 2.2],
                p2: [r[0] + 2.2, r[1] + 10.5, r[2] + 2.2],
                d1: [0, -1, 0],
                pow: [14, 18],
                size: [0.5, 1.1],
                life: [0.5, 0.7],
                n: 26,
                cols: jj_u,
              }),
              jj_z({
                tex: "generic_2",
                p1: [r[0] - 1.8, r[1] + 9, r[2] - 1.8],
                p2: [r[0] + 1.8, r[1] + 10, r[2] + 1.8],
                d1: [0, -1, 0],
                pow: [14, 18],
                size: [0.8, 1.4],
                life: [0.5, 0.65],
                n: 10,
                cols: jj_u,
              })),
            10 === e && jjkCutscenes && jj_29(j, r, 600, 250));
        });
      jj_16(12, () => {
        jj_20(a);
        var t = [r[0], r[1] + 0.3, r[2]];
        for (var i of (jj_z({
          tex: "bubble",
          p1: t,
          d1: [-1, 0.2, -1],
          d2: [1, 0.9, 1],
          pow: [8, 18],
          size: [0.35, 0.8],
          life: [0.5, 0.9],
          n: 90,
          drag: 0.3,
          grav: [0, -10, 0],
          cols: jj_u,
        }),
        jj_z({
          tex: "generic_2",
          p1: t,
          d1: [-0.3, 1, -0.3],
          d2: [0.3, 1, 0.3],
          pow: [10, 20],
          size: [0.6, 1.2],
          life: [0.4, 0.8],
          n: 40,
          drag: 0.3,
          grav: [0, -12, 0],
          cols: jj_u,
        }),
        jj_12(t, 5, jj_u, 18, "bubble", [0.35, 0.7]),
        jj_2l([t[0], t[1] + 0.4, t[2]], 4.5, jj_u, 1),
        jj_1w(t, 22, 0.85, 700),
        jj_14("splash1", t, 1, 0.6),
        jj_14("splash1", t, 1, 0.45),
        jj_14("bucketEmpty2", t, 1, 0.5),
        jj_14("bassattack", t, 1, 0.6),
        jj_14("lowDrum1", t, 1, 0.8),
        jj_1d(j, [r[0], r[1] + 0.8, r[2]], 4.8))) {
          var o = jj_5([i.c[0] - r[0], 0, i.c[2] - r[2]]);
          (jj_1j(j, i.id, e.dmg, [14 * o[0], -4, 14 * o[2]], e.item),
            jj_2t(i.id, 900),
            jj_18(i.id) && jj_1m(i.id, [0.3, 0.6, 1, 0.45], 4));
        }
      });
      for (let j = 1; j <= 3; j++)
        jj_16(12 + 10 * j, () =>
          jj_z({
            tex: "bubble",
            p1: [r[0] - 3, r[1] + 0.1, r[2] - 3],
            p2: [r[0] + 3, r[1] + 0.3, r[2] + 3],
            pow: [0.5, 1.5],
            size: [0.2, 0.45],
            life: [0.4, 0.8],
            n: 16,
            cols: jj_u,
          }),
        );
    }
  },
  jj_61 = (j) => {
    var e = api.getPlayerFacingInfo(j);
    if (!e || !e.dir || !e.camPos) return null;
    var t = jj_5(e.dir),
      r = null;
    try {
      r = api.raycastForBlock(e.camPos, jj_2(t, 24));
    } catch (j) {}
    var a = [];
    if (r && r.position) {
      var i = r.position;
      a.push([i[0], i[1] + 1, i[2]]);
      var o = jj_0(
        e.camPos,
        jj_2(
          t,
          Math.max(
            1,
            jj_4(jj_1([i[0] + 0.5, i[1] + 0.5, i[2] + 0.5], e.camPos)) - 1,
          ),
        ),
      );
      a.push(o.map(Math.floor));
    } else a.push(jj_0(e.camPos, jj_2(t, 20)).map(Math.floor));
    for (var n of a) {
      var s = jj_31(n[0], n[2], n[1]);
      if (
        null !== s &&
        !api.getBlockSolidity(n[0], s + 1, n[2]) &&
        !api.getBlockSolidity(n[0], s + 2, n[2])
      )
        return [n[0] + 0.5, s + 1, n[2] + 0.5];
    }
    return null;
  },
  jj_62 = (j) => {
    var e = jj_61(j),
      t = api.getPosition(j);
    if (e) {
      var r = (j, e) => {
        (jj_5t(j, 1.1),
          jj_z({
            tex: "drift",
            p1: [j[0] - 0.5, j[1], j[2] - 0.5],
            p2: [j[0] + 0.5, j[1] + 0.3, j[2] + 0.5],
            d1: [0, e ? 1 : 0.4, 0],
            pow: [3, 8],
            size: [0.6, 1.1],
            life: [0.4, 0.7],
            n: 22,
            cols: jj_q,
            blend: 1,
          }),
          jj_z({
            tex: "critical_hit",
            p1: [j[0] - 0.6, j[1], j[2] - 0.6],
            p2: [j[0] + 0.6, j[1] + 2, j[2] + 0.6],
            pow: [0.5, 2],
            size: [0.05, 0.12],
            life: [0.4, 0.8],
            n: 12,
            cols: jj_s,
          }));
      };
      (r(t, !1), api.setPosition(j, e[0], e[1], e[2]));
      try {
        api.setVelocity(j, 0, 0, 0);
      } catch (j) {}
      (r(e, !0),
        jj_14("warperPhase1", t, 1, 1),
        jj_14("warperPhase2", e, 1, 1),
        jj_14("warperPhase1", e, 1, 0.7));
    } else jj_1k(j, "No shadow to step into there", "#b9a8ff");
  },
  jj_63 = (j) => {
    var e = jj_0(jj_1a(j), [0, -0.4, 0]);
    (jj_z({
      tex: "generic_2",
      p1: e,
      pow: [0, 0],
      size: [1.2, 1.8],
      life: [0.06, 0.1],
      n: 2,
      cols: jj_g,
    }),
      jj_12(e, 2.5, jj_w, 14, "generic_2", [0.2, 0.4]),
      jj_z({
        tex: "square_particle",
        p1: e,
        pow: [9, 10],
        size: [0.06, 0.12],
        life: [0.38, 0.42],
        n: 30,
        drag: 0,
        cols: jj_w,
      }),
      jj_14("snare", e, 1, 1),
      jj_14("hit1", e, 0.8, 0.55),
      jj_1w(e, 8, 0.25, 150));
  },
  jj_64 = (j) => {
    (jj_z({
      tex: "glint",
      p1: [j[0] - 0.5, j[1], j[2] - 0.5],
      p2: [j[0] + 0.5, j[1] + 1.8, j[2] + 0.5],
      pow: [0.5, 2],
      size: [0.15, 0.3],
      life: [0.4, 0.7],
      n: 14,
      cols: jj_w,
    }),
      jj_z({
        tex: "generic_2",
        p1: [j[0], j[1] + 0.9, j[2]],
        pow: [0, 0],
        size: [1.2, 1.6],
        life: [0.08, 0.12],
        n: 1,
        cols: jj_g,
      }),
      jj_14("exp_collect", j, 0.7, 1.5));
  },
  jj_65 = (j, e) => {
    var t = api.getPosition(j),
      r = api.getPosition(e);
    (api.setPosition(j, r[0], r[1], r[2]),
      api.setPosition(e, t[0], t[1], t[2]));
    try {
      api.setVelocity(j, 0, 0, 0);
    } catch (j) {}
    try {
      api.setVelocity(e, 0, 0, 0);
    } catch (j) {}
    (jj_64(t), jj_64(r), jj_14("warperPhase2", r, 0.8, 1.3));
  },
  jj_66 = (j) => {
    jj_63(j);
    var e = jj_1p(j, 30, 1.6);
    e && e.target
      ? (jj_65(j, e.target),
        jj_18(e.target) && jj_1m(e.target, [0.6, 0.3, 1, 0.3], 3))
      : jj_1k(j, "*clap* (nobody to swap with)", "#9cffc9");
  },
  jj_67 = (j) => {
    var e = jjkMoves["Brother's Fist"],
      t = jj_5g(j, 4.5);
    if (t && t.target) {
      var r = t.target,
        a = jj_1b(r),
        i = jj_8t(j, r, e.dmg);
      (jj_5h(a, jj_w, 2),
        jj_2l(a, 3, jj_w, 1),
        jj_z({
          tex: "drift",
          p1: a,
          pow: [4, 9],
          size: [0.8, 1.4],
          life: [0.4, 0.7],
          n: 20,
          drag: 0.3,
          cols: jj_j,
          blend: 1,
        }));
      try {
        (jj_1x("stomp", api.getPosition(r)),
          jj_2j(api.getPosition(r), 2.2, ["Cracked Stone Bricks"], !0));
      } catch (j) {}
      (jj_2k(a, 30, [8, 15]),
        jj_1w(a, 14, 0.7, 400),
        jj_14("bassattack", a, 1, 0.9),
        jj_14("hit3", a, 1, 0.7),
        jj_14("lowDrum2", a, 1, 1),
        jj_1j(j, r, i, [22 * t.dir[0], 8, 22 * t.dir[2]], e.item));
    }
  },
  jj_68 = (j) => {
    var e = jj_1p(j, 20, 1.6);
    return e && e.target ? null : "Aim at someone to start the barrage";
  },
  jj_69 = (j) => {
    var e = jjkMoves["Clap Barrage"],
      t = jj_1p(j, 20, 1.6);
    if (t && t.target) {
      var r = t.target;
      jj_2e(j, "Boogie Woogie!", 24, 30);
      for (let t = 0; t < 3; t++)
        jj_16(8 * t, () => {
          jj_1c(r, j) &&
            jj_18(j) &&
            (jj_63(j),
            jj_65(j, r),
            jj_1j(j, r, e.dmg, null, e.item),
            jj_2x(r, 300),
            jj_2a(j, t % 2 ? 0.3 : -0.3, 0, 500),
            jj_2a(r, t % 2 ? -0.4 : 0.4, 0, 500),
            jj_16(3, () => {
              (jj_2a(j, 0, 200, 300), jj_2a(r, 0, 200, 300));
            }),
            jj_18(r) && jj_1m(r, [0.6, 0.3, 1, 0.35], 3));
        });
      jj_16(24, () => {
        if (jj_1c(r, j) && jj_18(j)) {
          var t = api.getPosition(r),
            a = api.getPosition(j),
            i = jj_5([t[0] - a[0], 0, t[2] - a[2]]);
          (0 === jj_4(i) && (i = [1, 0, 0]),
            jj_63(j),
            api.setPosition(j, t[0] - 1.3 * i[0], t[1], t[2] - 1.3 * i[2]),
            jj_64(a),
            jj_2t(j, 400),
            jj_2t(r, 400),
            jjkCutscenes &&
              (jj_25(j, 1300, !0),
              jj_28(j, 4, [0.1, 0.85 * Math.PI, 0], 0.15, 200, 0.3)),
            jj_2e(j, "Brother!", 24, 25));
          var o = jj_1b(r),
            n = jj_8t(j, r, e.final);
          (jj_5h(o, jj_w, 2.2), jj_2l(o, 3.5, jj_w, 2));
          try {
            (jj_1x("stomp", t), jj_2j(t, 2.5, ["Cracked Stone Bricks"], !0));
          } catch (j) {}
          (jj_1w(o, 16, 1, 500),
            jj_14("bassattack", o, 1, 0.8),
            jj_14("lowDrum3", o, 1, 0.9),
            jj_1j(j, r, n, [20 * i[0], 8, 20 * i[2]], e.item));
        }
      });
    }
  },
  jj_6a = (j, e, t) => {
    var r = api.now() + e,
      a = jjkCutsceneRadius,
      i = [];
    try {
      i = api.getEntitiesInRect(
        [j[0] - a, j[1] - a, j[2] - a],
        [j[0] + a, j[1] + a, j[2] + a],
      );
    } catch (o) {}
    for (var o of (void 0 !== t && i.indexOf(t) < 0 && i.push(t), i)) {
      try {
        if ("number" != typeof api.getHealth(o)) continue;
        if (o !== t && jj_4(jj_1(api.getPosition(o), j)) > a) continue;
      } catch (j) {
        continue;
      }
      ((jjkLocked[o] = Math.max(jjkLocked[o] || 0, r)), o !== t && jj_2t(o, e));
    }
  },
  jj_6b = (j) => (jjkLocked[j] || 0) > api.now(),
  jj_6c = (j) => {
    for (var e in jjkLocked) jjkLocked[e] <= j && delete jjkLocked[e];
  },
  jj_6d = (j, e, t, r, a, i, o, n, s) => {
    if (jjkCutscenes)
      for (let _ = 0; _ <= e; _++)
        jj_16(_, () => {
          if (jjkCams[j] && jjkCams[j].full) {
            var l = _ / e,
              c = l * l * (3 - 2 * l);
            jj_28(
              j,
              t + (r - t) * c,
              [a + (i - a) * c, o + (n - o) * c, 0],
              0,
              0,
              s,
            );
          }
        });
  },
  jj_6e = (j, e, t, r, a, i, o, n, s, _) => ({
    texture: j,
    minLifeTime: o[0],
    maxLifeTime: o[1],
    minEmitPower: n[0],
    maxEmitPower: n[1],
    minSize: r[0],
    maxSize: r[1],
    gravity: _ || [0, 0, 0],
    velocityGradients: [
      { timeFraction: 0, factor: 1, factor2: 1 },
      { timeFraction: 1, factor: 0.3, factor2: 0.3 },
    ],
    colorGradients: e,
    blendMode: void 0 === s ? 2 : s,
    width: a,
    height: i,
    depth: a,
    emitRate: t,
    dir1: [-0.3, 0.6, -0.3],
    dir2: [0.3, 1, 0.3],
    hideDist: 100,
  }),
  jj_6f = (j, e, t, r) =>
    jj_1y(
      "ParticleEmitter",
      jj_6e(
        "generic_2",
        e,
        60,
        [0.4 * t, t],
        0.6 * t,
        0.6 * t,
        [0.25, 0.5],
        [0.2, 1],
      ),
      j,
      r,
    ),
  jj_6g = [
    "HeadMesh",
    "TorsoNode",
    "ArmRightMesh",
    "ArmLeftMesh",
    "LegLeftMesh",
    "LegRightMesh",
  ],
  jj_6h = (j, e, t) => {
    try {
      t
        ? api.updateEntityNodeMeshAttachment(
            j,
            e,
            t[0],
            t[1],
            t[2] || [0, 0, 0],
            t[3] || [0, 0, 0],
          )
        : api.updateEntityNodeMeshAttachment(j, e, null);
    } catch (j) {}
  },
  jj_6i = (j) => {
    for (var e of jj_6g) jj_6h(j, e, null);
  },
  jj_6j = (j) => {
    var e = jjk[j];
    if ((jj_6i(j), e && e.tech && jjkModels)) {
      var t = jjkTechniques[e.tech],
        r = jjkLooks[e.tech] || {};
      for (var a in r) jj_6h(j, a, r[a]);
      r.TorsoNode ||
        jj_6h(j, "TorsoNode", [
          "ParticleEmitter",
          jj_6e(
            "critical_hit",
            jj_8u(t),
            5,
            [0.04, 0.09],
            0.7,
            1.2,
            [0.5, 0.9],
            [0.3, 0.8],
          ),
          [0, 0, 0],
        ]);
    }
  },
  jj_6k = (j, e) => {
    if (jjkModels) {
      var t = [
        parseInt(e.color.slice(1, 3), 16),
        parseInt(e.color.slice(3, 5), 16),
        parseInt(e.color.slice(5, 7), 16),
      ];
      if (
        (jj_6h(j, "TorsoNode", [
          "ParticleEmitter",
          jj_6e(
            "drift",
            jj_m,
            6,
            [0.3, 0.6],
            0.8,
            1.4,
            [0.8, 1.3],
            [0.2, 0.6],
            1,
          ),
          [0, 0, 0],
        ]),
        e.boss)
      )
        return (
          jj_6h(j, "HeadMesh", [
            "ParticleEmitter",
            jj_6e(
              "soul_0",
              jj_h,
              18,
              [0.25, 0.5],
              0.6,
              0.3,
              [0.4, 0.7],
              [1, 2.5],
            ),
            [0, 0.45, 0],
          ]),
          jj_6h(j, "ArmRightMesh", [
            "Box",
            {
              width: 0.32,
              height: 0.6,
              depth: 0.32,
              texture: "Lava",
              animateTexture: !0,
            },
            [0, -0.2, 0],
          ]),
          void jj_6h(j, "ArmLeftMesh", [
            "Box",
            {
              width: 0.32,
              height: 0.6,
              depth: 0.32,
              texture: "Lava",
              animateTexture: !0,
            },
            [0, -0.2, 0],
          ])
        );
      (jj_6h(j, "HeadMesh", [
        "Box",
        {
          width: 0.52,
          height: 0.06,
          depth: 0.52,
          diffuseColor: t,
          emissiveColor: t,
        },
        [0, 0.06, 0],
      ]),
        e.dash &&
          (jj_6h(j, "ArmRightMesh", [
            "BloxdBlock",
            { blockName: "Bone Block", size: [0.18, 0.4, 0.18] },
            [0, -0.45, 0],
          ]),
          jj_6h(j, "ArmLeftMesh", [
            "BloxdBlock",
            { blockName: "Bone Block", size: [0.18, 0.4, 0.18] },
            [0, -0.45, 0],
          ])));
    }
  },
  jj_6l = (j) =>
    j &&
    j.attributes &&
    j.attributes.customAttributes &&
    j.attributes.customAttributes.jjkSet
      ? j.attributes.customAttributes.jjkSet
      : null,
  jj_6m = (j) => {
    var e = jj_15(j),
      t = api.now();
    if (t - (e.armorAt || 0) < 1e3) return e.armorSet || null;
    e.armorAt = t;
    for (var r = {}, a = jjkArmorSlotFrom; a <= jjkArmorSlotTo; a++) {
      var i = null;
      try {
        i = api.getItemSlot(j, a);
      } catch (j) {
        continue;
      }
      var o = jj_6l(i);
      o && (r[o] = (r[o] || 0) + 1);
    }
    var n = null,
      s = 0;
    for (var _ in r)
      jjkSets[_] &&
        (r[_] >= 4 && (n = _),
        (s += ((jjkSets[_].hp || 0) * Math.min(4, r[_])) / 4));
    if (
      ((e.armorHp = Math.round(s)),
      n !== (e.armorSet || null) && ((e.armorSet = n), (e.hudKey = ""), n))
    ) {
      var l = jj_1b(j);
      (jj_1k(
        j,
        n +
          " Set active!" +
          (jjkSets[n].hp ? "  +" + jjkSets[n].hp + " Max Health" : ""),
        jjkSets[n].color,
      ),
        jj_z({
          tex: "glint",
          p1: l,
          pow: [3, 6],
          size: [0.15, 0.3],
          life: [0.5, 0.8],
          n: 30,
          drag: 0.3,
          cols: jj_y(jjkSets[n].color),
        }),
        jj_14("equip_leather1", l, 1, 0.8),
        jj_14("magicAccent2", l, 0.8, 1));
    }
    return n;
  },
  jj_6n = (j, e) => jj_18(j) && jj_6m(j) === e,
  jj_6o = (j) => {
    var e = jj_15(j);
    return (
      jj_6m(j),
      Math.round(
        jjkBaseHealth +
          jjkHpPerGrade * jj_1g(e.pts) +
          jjkHpPerFinger * (e.fingers || 0) +
          (e.armorHp || 0),
      )
    );
  },
  jj_6p = (j) => {
    if (jj_18(j)) {
      var e = jj_6o(j),
        t = 100;
      try {
        t = api.getClientOption(j, "maxHealth") || 100;
      } catch (j) {}
      if (t !== e) {
        try {
          api.setClientOption(j, "maxHealth", e);
        } catch (j) {}
        jj_15(j).hudKey = "";
        var r = null;
        try {
          r = api.getHealth(j);
        } catch (j) {}
        if (!("number" != typeof r || r <= 0)) {
          var a = e > t ? Math.min(e, r + (e - t)) : Math.min(r, e);
          if (a !== r)
            try {
              api.setHealth(j, a, null, !0);
            } catch (j) {}
        }
      }
    }
  },
  jj_6q = (j) => {
    var e = jj_18(j) ? jj_6m(j) : null;
    return e && jjkSets[e] && jjkSets[e].melee ? jjkSets[e].melee : 1;
  },
  jj_6r = (j) => {
    try {
      var e = api.getPosition(j);
      (jj_12([e[0], e[1] + 0.1, e[2]], 1.6, jj_p, 10, "glint", [0.15, 0.3]),
        jj_z({
          tex: "generic_2",
          p1: [e[0] - 1, e[1] + 0.05, e[2] - 1],
          p2: [e[0] + 1, e[1] + 0.1, e[2] + 1],
          pow: [0, 0.2],
          size: [0.2, 0.4],
          life: [0.3, 0.5],
          n: 10,
          cols: jj_n,
        }));
    } catch (j) {}
  },
  jj_6s = (j) => {
    try {
      var e = jj_1b(j);
      (jj_z({
        tex: "generic_2",
        p1: e,
        pow: [4, 9],
        size: [0.2, 0.4],
        life: [0.6, 1],
        n: 40,
        drag: 0.4,
        grav: [0, -2, 0],
        cols: jj_x,
      }),
        jj_12([e[0], e[1] - 0.5, e[2]], 2.5, jj_x, 12),
        jj_14("rpgDrawKnife1", e, 1, 1.2),
        jj_14("magicAccent1", e, 0.8, 1.3));
    } catch (j) {}
  },
  jj_6t = (j, e, t, r) => {
    if (!jj_18(j)) return t;
    var a = jj_15(j),
      i = api.now(),
      o = jj_6m(j);
    if (
      "Falling Blossom" === o &&
      i >= (a.blossomAt || 0) &&
      Math.random() < 0.35
    ) {
      if (
        ((a.blossomAt = i + 2500),
        jj_6s(j),
        jj_1k(j, "Falling Blossom!", "#ff9ecb"),
        null != e && e !== j)
      )
        try {
          if (jj_4(jj_1(api.getPosition(e), api.getPosition(j))) < 12) {
            var n = jj_5(jj_1(api.getPosition(e), api.getPosition(j)));
            jj_16(2, () => {
              (jj_10(jj_1b(e), jj_8(), 1.8, 1.2),
                jj_1j(
                  j,
                  e,
                  jjkSets["Falling Blossom"].counter || 30,
                  [12 * n[0], 5, 12 * n[2]],
                  "Gold Chestplate",
                ));
            });
          }
        } catch (j) {}
      return 0;
    }
    var s = 1;
    ("Simple Domain" === o && r && (s *= 0.7),
      "Heavenly Restriction" === o && r && (s *= 0.85),
      "Falling Blossom" === o && (s *= 0.85));
    var _ = a.tech ? jjkTechniques[a.tech] : null;
    return (_ && _.tough && (s *= _.tough), Math.max(1, Math.round(t * s)));
  },
  jj_6u = (j) => {
    if (!j || !j.attributes || !j.attributes.customDisplayName) return null;
    var e = jjkGear[j.attributes.customDisplayName];
    return e && e.item === j.name ? e : null;
  },
  jj_6v = (j) => ({
    customDisplayName: j,
    customDescription: jjkGear[j].desc,
    customAttributes: { jjkGear: jjkGear[j].id },
  }),
  jj_6w = (j, e) => ({
    customDisplayName: j + " " + e,
    customDescription:
      "Cursed armour. " + jjkSets[j].desc + "\nWear all 4 pieces.",
    customAttributes: { jjkSet: j },
  }),
  jj_6x = (j, e) => {
    var t = jjkGear[e];
    return !(!t || !(api.giveItem(j, t.item, 1, jj_6v(e)) > 0));
  },
  jj_6y = (j, e) => {
    var t = jjkSets[e];
    if (!t) return !1;
    var r = [];
    try {
      for (var a = 0; a < 46; a++) r.push(api.getItemSlot(j, a) || null);
    } catch (a) {
      return !1;
    }
    var i = !0;
    for (var o of jjkPieces)
      try {
        if (!(api.giveItem(j, t.base + " " + o, 1, jj_6w(e, o)) > 0)) {
          i = !1;
          break;
        }
      } catch (a) {
        i = !1;
        break;
      }
    if (i) return !0;
    for (var n = 0; n < r.length; n++)
      try {
        var s = api.getItemSlot(j, n) || null,
          _ = r[n];
        if (
          s && _
            ? s.name === _.name &&
              (s.amount || 1) === (_.amount || 1) &&
              JSON.stringify(s.attributes || {}) ===
                JSON.stringify(_.attributes || {})
            : s === _
        )
          continue;
        _
          ? api.setItemSlot(j, n, _.name, _.amount || 1, _.attributes || {})
          : api.setItemSlot(j, n, "Air");
      } catch (a) {
        try {
          api.log("JJK armour rollback error: " + a);
        } catch (a) {}
      }
    return !1;
  },
  jj_6z = (j, e) => {
    var t = jjk[e],
      r = null;
    try {
      r = jj_1b(e);
    } catch (j) {
      return;
    }
    var a = !1;
    (t &&
      (t.infUntil || 0) > api.now() &&
      ((t.infUntil = 0),
      (t.hudKey = ""),
      (a = !0),
      jj_1k(e, "Your Infinity was nullified!", "#c77dff")),
      jjkShiki[e] && (jj_5u(jjkShiki[e]), (a = !0)));
    var i = jj_2y(e);
    (i &&
      "active" === i.phase &&
      (jj_4m([
        {
          str: "The Inverted Spear of Heaven shattered a domain!",
          style: { color: "#c77dff", fontWeight: "bold" },
        },
      ]),
      jj_4e(i),
      (a = !0)),
      a &&
        (jj_z({
          tex: "square_particle",
          p1: r,
          pow: [6, 14],
          size: [0.1, 0.25],
          life: [0.5, 0.9],
          n: 40,
          drag: 0.4,
          cols: jj_o,
        }),
        jj_14("glass2", r, 1, 1.2),
        jj_14("zapAccent1", r, 1, 0.7)));
  },
  jj_70 = (j, e, t) => {
    var r = null;
    try {
      r = api.getHeldItem(j);
    } catch (j) {}
    var a = jj_6u(r),
      i = t,
      o = null;
    try {
      o = jj_1b(e);
    } catch (j) {}
    if (a && o)
      if ("spear" === a.id)
        ((i += a.bonus), jj_6z(j, e), jj_13(o, jj_o, 14, [4, 9]));
      else if ("cloud" === a.id) {
        i += a.bonus;
        try {
          var n = jj_5(jj_1(api.getPosition(e), api.getPosition(j)));
          api.applyImpulse(e, 18 * n[0], 7, 18 * n[2]);
        } catch (j) {}
        (jj_5h(o, jj_i, 1.2), jj_1v(e, 0.5, 250), jj_14("lowDrum2", o, 1, 1.2));
      } else if ("katana" === a.id) {
        ((i = Math.round(1.3 * i)),
          jj_z({
            tex: "soul_0",
            p1: o,
            pow: [2, 5],
            size: [0.25, 0.5],
            life: [0.5, 0.8],
            n: 16,
            drag: 0.3,
            cols: jj_p,
          }),
          jj_10(o, jj_8(), 1.2, 0.8));
        for (let t = 1; t <= 3; t++)
          jj_16(10 * t, () => {
            jj_1c(e, j) &&
              (jj_13(jj_1b(e), jj_e, 8, [2, 5]),
              jj_1j(j, e, 6, null, a.item, !0));
          });
      }
    i = Math.round(i * jj_6q(j));
    var s = jjk[j],
      _ = s && s.tech ? jjkTechniques[s.tech] : null;
    return (_ && _.melee && (i = Math.round(i * _.melee)), i);
  },
  jj_71 = (j, e) => {
    var t = jj_15(j),
      r = api.now();
    t.gearCd = t.gearCd || {};
    var a = (t.gearCd[e.id] || 0) - r;
    if (a > 0) jj_1k(j, "Ready in " + (a / 1e3).toFixed(1) + "s", "#ff9b9b");
    else if (!((t.stunUntil || 0) > r || jj_6b(j))) {
      t.gearCd[e.id] = r + e.cd;
      try {
        api.initiateMiddleScreenBar(j, e.cd);
      } catch (j) {}
      var i = jj_6q(j),
        o = api.getPlayerFacingInfo(j);
      if (o && o.dir) {
        var n = jj_5([o.dir[0], 0, o.dir[2]]);
        0 === jj_4(n) && (n = [1, 0, 0]);
        var s = api.getPosition(j);
        if ("spear" === e.id) {
          try {
            api.applyImpulse(j, 24 * n[0], 4, 24 * n[2]);
          } catch (j) {}
          (jj_14("rpgDrawKnife2", s, 1, 0.8), jj_14("sweep6", s, 1, 0.7));
          var _ = !1;
          for (let t = 1; t <= 8; t++)
            jj_16(t, () => {
              if (!_ && jj_18(j)) {
                var t = jj_1b(j);
                jj_11(t, jj_2(n, -1), 2.5, jj_o, 1.2);
                var r = jj_1d(j, jj_0(t, jj_2(n, 1)), 2.3);
                if (r.length) {
                  _ = !0;
                  var a = r[0];
                  (jj_6z(j, a.id),
                    jj_5h(a.c, jj_o, 1.6),
                    jj_2l(a.c, 2.5, jj_o, 1),
                    jj_1w(a.c, 12, 0.6, 350),
                    jj_1j(
                      j,
                      a.id,
                      Math.round(45 * i),
                      [16 * n[0], 6, 16 * n[2]],
                      e.item,
                      !0,
                    ),
                    jj_2x(a.id, 1e3));
                }
              }
            });
        } else if ("cloud" === e.id) {
          (jj_14("bigDrumSwish3", s, 1, 0.8),
            jj_14("sweep6", s, 1, 0.6),
            jj_1x("stomp", s));
          for (let e = 0; e < 6; e++)
            jj_16(e, () => {
              for (var t = jj_1b(j), r = 0; r < 3; r++) {
                var a = 1.1 * e + 2.094 * r,
                  i = [Math.cos(a), 0, Math.sin(a)];
                jj_z({
                  tex: "generic_2",
                  p1: jj_0(t, jj_2(i, 2.5)),
                  d1: [-i[2], 0, i[0]],
                  pow: [6, 10],
                  size: [0.4, 0.7],
                  life: [0.2, 0.3],
                  n: 8,
                  drag: 0.2,
                  cols: jj_i,
                });
              }
            });
          var l = jj_1b(j);
          for (var c of (jj_2l(l, 4.5, jj_i, 1),
          jj_1w(l, 14, 0.6, 400),
          jj_1d(j, l, 4.5))) {
            var p = jj_5([c.c[0] - l[0], 0, c.c[2] - l[2]]);
            (jj_1j(
              j,
              c.id,
              Math.round(40 * i),
              [24 * p[0], 10, 24 * p[2]],
              e.item,
            ),
              jj_5h(c.c, jj_i, 1));
          }
        } else if ("katana" === e.id) {
          jj_1p(j, 9, 1.4);
          var f = 8,
            d = null;
          try {
            d = api.raycastForBlock(o.camPos, jj_2(n, 9));
          } catch (j) {}
          d &&
            d.position &&
            (f = Math.max(
              1,
              jj_4(jj_1([d.position[0] + 0.5, s[1], d.position[2] + 0.5], s)) -
                1.2,
            ));
          var h = [s[0] + n[0] * f, s[1], s[2] + n[2] * f],
            u = jj_0(s, jj_2(n, f / 2));
          (jj_11([s[0], s[1] + 1, s[2]], n, f, jj_p, 2),
            jj_z({
              tex: "soul_0",
              p1: [s[0], s[1] + 0.5, s[2]],
              p2: [h[0], h[1] + 1.5, h[2]],
              pow: [0.5, 2],
              size: [0.3, 0.6],
              life: [0.5, 0.9],
              n: 30,
              cols: jj_p,
            }),
            api.setPosition(j, h[0], h[1], h[2]));
          try {
            api.setVelocity(j, 0, 0, 0);
          } catch (j) {}
          (jj_14("rpgKnifeSlice2", h, 1, 0.8),
            jj_14("warperPhase1", s, 0.8, 1.4));
          var g = jj_1d(j, [u[0], u[1] + 1, u[2]], f / 2 + 1.5);
          jj_16(3, () => {
            for (var t of g)
              if (jj_1c(t.id, j)) {
                var r = jj_1b(t.id);
                (jj_10(r, jj_a(jj_9(n), Math.random() * Math.PI), 2.2, 1.3),
                  jj_z({
                    tex: "generic_2",
                    p1: r,
                    pow: [0, 0],
                    size: [2, 2.6],
                    life: [0.06, 0.1],
                    n: 2,
                    cols: jj_g,
                  }),
                  jj_1j(j, t.id, Math.round(45 * i), null, e.item, !0));
              }
            jj_1w(u, 12, 0.5, 300);
          });
        }
      }
    }
  },
  jj_72 = (j) => {
    var e = jj_1p(j, 14, 1.6);
    return e && e.target ? null : "Aim at someone to rush them";
  },
  jj_73 = (j) => {
    var e = jjkMoves["Cursed Rush"],
      t = jj_1p(j, 14, 1.6);
    if (t && t.target) {
      var r = t.target,
        a = api.getPosition(r),
        i = api.getPosition(j),
        o = jj_5([a[0] - i[0], 0, a[2] - i[2]]);
      0 === jj_4(o) && (o = [1, 0, 0]);
      var n = [a[0] - 1.4 * o[0], a[1], a[2] - 1.4 * o[2]];
      (jj_11(
        [i[0], i[1] + 1, i[2]],
        o,
        Math.max(0.5, jj_4(jj_1(n, i))),
        jj_i,
        2,
      ),
        api.setPosition(j, n[0], n[1], n[2]));
      try {
        api.setVelocity(j, 0, 0, 0);
      } catch (j) {}
      (jj_2e(j, "Here I come!", 20, 25),
        jj_14("bigDrumSwish1", n, 1, 1.2),
        jj_2t(r, 1e3));
      for (let t = 0; t < 5; t++)
        jj_16(2 + 3 * t, () => {
          if (jj_1c(r, j) && jj_18(j)) {
            var a = jj_1b(r),
              i = jj_8t(j, r, e.dmg);
            (jj_5h(a, t % 2 ? jj_n : jj_i, 1),
              jj_14(t % 2 ? "hit1" : "hit3", a, 1, jj_7(0.9, 1.3)),
              jj_2a(j, t % 2 ? 0.15 : -0.15, 0, 300),
              jj_1j(j, r, i, [2 * o[0], 1, 2 * o[2]], e.item));
          }
        });
      jj_16(18, () => {
        if ((jj_2a(j, 0, 250, 300), jj_1c(r, j) && jj_18(j))) {
          var t = jj_1b(r),
            a = jj_8t(j, r, e.final);
          (jj_5h(t, jj_n, 2),
            jj_2l(t, 3, jj_n, 1),
            jj_z({
              tex: "generic_2",
              p1: t,
              d1: [-0.2, 1, -0.2],
              d2: [0.2, 1, 0.2],
              pow: [10, 20],
              size: [0.4, 0.8],
              life: [0.4, 0.7],
              n: 40,
              drag: 0.3,
              cols: jj_n,
            }),
            jj_1x("stomp", api.getPosition(r)),
            jj_1w(t, 14, 0.8, 400),
            jj_14("bassattack", t, 1, 1),
            jj_14("lowDrum1", t, 1, 1),
            jj_1j(j, r, a, [4 * o[0], 20, 4 * o[2]], e.item));
        }
      });
    }
  },
  jj_74 = (j) => {
    var e = jjkMoves["Earthquake Slam"],
      t = api.getPosition(j);
    try {
      api.applyImpulse(j, 0, 20, 0);
    } catch (j) {}
    try {
      api.preventFallDamageNextGrounding(j);
    } catch (j) {}
    (jj_z({
      tex: "drift",
      p1: [t[0] - 0.8, t[1], t[2] - 0.8],
      p2: [t[0] + 0.8, t[1] + 0.2, t[2] + 0.8],
      pow: [2, 5],
      size: [0.8, 1.4],
      life: [0.5, 0.8],
      n: 20,
      cols: jj_j,
      blend: 1,
    }),
      jj_14("bigDrumSwish2", t, 1, 0.8),
      jj_2e(j, "Brace yourself!", 24, 25));
    for (let e = 2; e <= 12; e += 2)
      jj_16(e, () => {
        if (jj_18(j)) {
          var e = jj_1b(j);
          jj_z({
            tex: "generic_2",
            p1: e,
            d1: [-0.2, 1, -0.2],
            d2: [0.2, 1, 0.2],
            pow: [2, 4],
            size: [0.4, 0.7],
            life: [0.2, 0.3],
            n: 6,
            cols: jj_w,
          });
        }
      });
    (jj_16(9, () => {
      try {
        api.applyImpulse(j, 0, -45, 0);
      } catch (j) {}
    }),
      jj_16(13, () => {
        if (jj_18(j)) {
          var t = api.getPosition(j),
            r = [t[0], t[1] + 0.5, t[2]];
          for (var a of (jj_z({
            tex: "generic_2",
            p1: r,
            pow: [0, 0],
            size: [5, 7],
            life: [0.08, 0.14],
            n: 2,
            cols: jj_g,
          }),
          jj_2l(r, 6, jj_w, 2),
          jj_2l(r, 4, jj_i, 1),
          jj_2k(r, 70, [10, 22]),
          jj_1x("stomp", t),
          jj_2j(t, 4.5, ["Cracked Stone Bricks", "Gravel"], !0),
          jj_1w(r, 30, 1, 800),
          jj_14("cannonFire3", r, 1, 0.7),
          jj_14("bassattack", r, 1, 0.5),
          jj_14("lowDrum3", r, 1, 0.7),
          jj_1d(j, [t[0], t[1] + 0.8, t[2]], 6))) {
            var i = jj_5([a.c[0] - t[0], 0, a.c[2] - t[2]]);
            (jj_1j(j, a.id, e.dmg, [16 * i[0], 14, 16 * i[2]], e.item),
              jj_2x(a.id, 800));
          }
        }
      }));
  },
  jj_75 = (j, e) => {
    var t = jjk[j];
    if (t && t.tech)
      for (var r of jjkTechniques[t.tech].moves)
        if (jjkMoves[r].item === e) return r;
    for (var a in jjkGear) if (jjkGear[a].item === e) return a;
    return e || "that attack";
  },
  jj_76 = (j, e, t) => {
    var r = jjkShiki[j];
    if (!r || !r.maho) return 1;
    ((r.adapt = r.adapt || {}), (r.pending = r.pending || {}));
    var a = r.adapt[e] || 0;
    return (
      a < 3 &&
        !r.pending[e] &&
        ((r.pending[e] = !0),
        jj_16(24, () => {
          if (jjkShiki[j]) {
            ((r.pending[e] = !1), (r.adapt[e] = (r.adapt[e] || 0) + 1));
            var a = null;
            try {
              a = jj_1b(j);
            } catch (j) {
              return;
            }
            var i = [a[0], a[1] + 2.6, a[2]];
            for (var o of (jj_12(i, 1.8, jj_k, 12, "glint", [0.2, 0.4]),
            jj_z({
              tex: "generic_2",
              p1: i,
              pow: [0, 0],
              size: [2.5, 3.2],
              life: [0.1, 0.16],
              n: 2,
              cols: jj_k,
            }),
            jj_14("rpgMetalLatch", i, 1, 0.6),
            jj_14("bassattack", i, 0.8, 0.8),
            jj_2d(a, 30)))
              jj_1k(
                o,
                "Mahoraga adapted to " + t + " (" + r.adapt[e] + "/3)",
                "#ffd36b",
              );
          }
        })),
      Math.pow(0.55, a)
    );
  },
  jj_77 = (j) => {
    var e = jjkMoves.Mahoraga,
      t = api.getPlayerFacingInfo(j),
      r = t && t.dir ? jj_5([t.dir[0], 0, t.dir[2]]) : [1, 0, 0];
    0 === jj_4(r) && (r = [1, 0, 0]);
    var a = api.getPosition(j),
      i = Math.floor(a[0] + 5 * r[0]),
      o = Math.floor(a[2] + 5 * r[2]),
      n = jj_31(i, o, Math.floor(a[1])),
      s =
        null === n
          ? [a[0] + 5 * r[0], a[1], a[2] + 5 * r[2]]
          : [i + 0.5, n + 1, o + 0.5],
      _ = jj_2b(j),
      l = jj_2d(s, 30);
    for (var c of (jj_2t(j, 3200),
    jj_6a(s, 3e3, j),
    jj_2f(j, 60, !0),
    jjkCutscenes &&
      (jj_25(j, 3600, !0), jj_28(j, 3.5, [0.1, Math.PI, 0], 0, 0, 0.3)),
    jj_2c(l, _, "With this treasure, I summon...", 30),
    jj_14("horrorMaleDrone", s, 1, 0.9),
    jj_14("suspenseRiser", s, 1, 0.8),
    l))
      c !== j && jj_29(c, [s[0], s[1] + 2, s[2]], 3e3, 700);
    var p = jj_1y(
      "Box",
      {
        width: 2.4,
        height: 0.14,
        depth: 2.4,
        diffuseColor: [255, 210, 90],
        emissiveColor: [255, 200, 70],
        autoRotate: !0,
        hideDist: 150,
      },
      [s[0], s[1] + 15, s[2]],
      70,
    );
    for (let e = 0; e <= 40; e += 2)
      jj_16(e, () => {
        (jj_1z(p, [s[0], s[1] + 15 - (e / 40) * 11, s[2]]),
          jj_5t(s, 1 + e / 16),
          e % 4 == 0 &&
            jj_z({
              tex: "drift",
              p1: [s[0] - 1, s[1], s[2] - 1],
              p2: [s[0] + 1, s[1] + 0.3, s[2] + 1],
              d1: [0, 1, 0],
              pow: [4, 10],
              size: [0.6, 1.2],
              life: [0.5, 0.9],
              n: 16,
              cols: jj_q,
              blend: 1,
            }),
          10 === e &&
            jj_6d(j, 26, 4, 9, 0.15, 0.05, Math.PI, 0.6 * Math.PI, 0.2),
          26 === e &&
            (jj_2c(
              l,
              _,
              "Eight-Handled Sword Divergent Sila Divine General Mahoraga!",
              40,
            ),
            jj_1w(s, 25, 0.5, 600),
            jj_14("ominousBellHit", s, 1, 0.7)));
      });
    jj_16(40, () => {
      if ((jj_20(p), jj_18(j))) {
        for (var t in jjkShiki)
          jjkShiki[t].owner === j && jjkShiki[t].maho && jj_5u(jjkShiki[t]);
        var r = null;
        jjkSpawning = !0;
        try {
          r = api.attemptSpawnMob("Draugr Knight", s[0], s[1], s[2], {
            name: "Divine General Mahoraga",
            playSoundOnSpawn: !1,
          });
        } catch (j) {}
        if (
          ((jjkSpawning = !1),
          jj_z({
            tex: "generic_2",
            p1: [s[0], s[1] + 2, s[2]],
            pow: [0, 0],
            size: [6, 8],
            life: [0.1, 0.18],
            n: 3,
            cols: jj_g,
          }),
          jj_2l([s[0], s[1] + 1, s[2]], 7, jj_k, 2),
          jj_z({
            tex: "drift",
            p1: [s[0] - 1.5, s[1], s[2] - 1.5],
            p2: [s[0] + 1.5, s[1] + 1, s[2] + 1.5],
            d1: [0, 1, 0],
            pow: [8, 16],
            size: [1, 2],
            life: [0.6, 1.1],
            n: 40,
            cols: jj_q,
            blend: 1,
          }),
          jj_2j(s, 4, ["Obsidian", "Black Concrete"], !1),
          jj_1w(s, 35, 1, 900),
          jj_14("bearRoar2", s, 1, 0.5),
          jj_14("cannonFire3", s, 1, 0.5),
          jj_14("ominousBellHit", s, 1, 0.5),
          null != r)
        ) {
          var a = null;
          try {
            a = api.getPlayerDbId(j);
          } catch (j) {}
          var i = (j, e) => {
            try {
              api.setMobSetting(r, j, e);
            } catch (j) {}
          };
          (i("name", "Divine General Mahoraga"),
            i("maxHealth", e.hp),
            i("hostilityRadius", 0),
            i("onDeathItemDrops", []),
            i("heldItemName", "Diamond Sword"),
            i("walkingSpeedMultiplier", 1.3),
            i("runningSpeedMultiplier", 1.3),
            a && i("ownerDbId", a));
          try {
            api.setHealth(r, e.hp, null, !0);
          } catch (j) {}
          try {
            api.setLifeformScale(r, 2.3);
          } catch (j) {}
          for (var o of (jjkModels &&
            (jj_6h(r, "HeadMesh", [
              "Box",
              {
                width: 1.4,
                height: 0.08,
                depth: 1.4,
                diffuseColor: [255, 210, 90],
                emissiveColor: [255, 200, 70],
                autoRotate: !0,
              },
              [0, 0.7, 0],
            ]),
            jj_6h(r, "TorsoNode", [
              "ParticleEmitter",
              jj_6e(
                "glint",
                jj_k,
                6,
                [0.08, 0.16],
                0.8,
                1.4,
                [0.6, 1],
                [0.3, 0.8],
              ),
              [0, 0, 0],
            ])),
          (jjkShiki[r] = {
            id: r,
            owner: j,
            until: api.now() + e.time,
            biteAt: 0,
            far: 0,
            maho: !0,
            adapt: {},
            pending: {},
            atk: {
              move: "Mahoraga",
              range: 3.6,
              cd: 1400,
              item: "Diamond Sword",
              cols: jj_k,
              snd: "rpgKnifeSlice2",
              pitch: 0.6,
              kb: 14,
              speed: 12,
            },
          }),
          jj_4m([
            {
              str: api.getEntityName(j),
              style: { color: "#ffffff", fontWeight: "bold" },
            },
            {
              str: " summoned Divine General Mahoraga!",
              style: { color: "#ffd36b", fontWeight: "bold" },
            },
          ]),
          l))
            jj_29(o, [s[0], s[1] + 3, s[2]], 1e3, 400);
        }
      }
    });
  },
  jj_78 = "jjkadmin",
  jj_79 = "jjkarmory",
  jj_7a = (j) => {
    var e = "";
    try {
      e = String(api.getEntityName(j)).toLowerCase();
    } catch (j) {}
    return jjkAdmins.some((j) => String(j).toLowerCase() === e);
  },
  jj_7b = { type: "player", excludedPlayers: [] },
  jj_7c = () => {
    var j = [
      [
        "curses",
        "Bone Block",
        "Curse Spawning",
        "Turn natural curse spawning on or off",
        { type: "dropdown", dropdownOptions: ["ON", "OFF"], autoSubmit: !0 },
      ],
      [
        "curserate",
        "Orange Ceramic",
        "Curse Spawn Speed",
        "How often a new wave of curses appears",
        {
          type: "dropdown",
          dropdownOptions: [
            "Slow (every 15s)",
            "Normal (every 8s)",
            "Fast (every 4s)",
            "Insane (every 2s)",
          ],
        },
      ],
      [
        "curselimit",
        "Purple Ceramic",
        "Curse Limits",
        "How many curses can exist",
        {
          type: "dropdown",
          dropdownOptions: [
            "Few (2 each, 8 total)",
            "Normal (3 each, 14 total)",
            "Many (5 each, 25 total)",
            "Horde (8 each, 40 total)",
          ],
        },
      ],
      [
        "cursenear",
        "Cyan Ceramic",
        "Curses Hunt",
        "Who curses spawn around",
        { type: "dropdown", dropdownOptions: ["Sorcerers only", "Everyone"] },
      ],
      [
        "spawn",
        "Magma Golem Spawn Orb",
        "Spawn Curse",
        "Spawn a curse in front of you",
        { type: "dropdown", dropdownOptions: Object.keys(jjkCurseTypes) },
      ],
      [
        "horde",
        "Bone",
        "Spawn Curse Horde",
        "Spawn a ring of curses around you",
        {
          type: "dropdown",
          dropdownOptions: [
            "5x Grade 4",
            "5x Grade 3",
            "4x Grade 2",
            "3x Grade 1",
            "2x Special Grade",
          ],
        },
      ],
      [
        "clearcurses",
        "Milk Potion",
        "Remove All Curses",
        "Instantly removes every curse",
        null,
      ],
      [
        "fullce",
        "Light Blue Ceramic",
        "Full Cursed Energy",
        "Everyone gets full CE and no cooldowns",
        null,
      ],
      [
        "healall",
        "Green Ceramic",
        "Heal Everyone",
        "Everyone back to full health",
        null,
      ],
      [
        "cleardomains",
        "Black Ceramic",
        "Clear Domains",
        "Ends every domain and puts all blocks back",
        null,
      ],
    ];
    for (var e in (jjkGrades.forEach((e, t) =>
      j.push([
        "grade" + t,
        [
          "Gray Ceramic",
          "Light Blue Ceramic",
          "Lime Ceramic",
          "Yellow Ceramic",
          "Red Ceramic",
        ][t],
        "Make " + e.name,
        "Set a player to " + e.name + " (" + e.pts + " points)",
        jj_7b,
      ]),
    ),
    j.push([
      "maxpower",
      "Red Ceramic",
      "Max Power",
      "20 fingers + Special Grade",
      jj_7b,
    ]),
    j.push([
      "give_finger",
      "Bone",
      "Give Sukuna's Finger",
      "Gives 1 finger",
      jj_7b,
    ]),
    j.push([
      "give_coins",
      "Gold Coin",
      "Give 500 Gold Coins",
      "For the Cursed Armory",
      jj_7b,
    ]),
    jjkGear))
      j.push([
        "gear:" + e,
        jjkGear[e].item,
        "Give " + e,
        jjkGear[e].desc,
        jj_7b,
      ]);
    for (var t in jjkSets)
      j.push([
        "set:" + t,
        jjkSets[t].base + " Chestplate",
        "Give " + t + " Set",
        jjkSets[t].desc,
        jj_7b,
      ]);
    return j;
  },
  jj_7d = (j, e) => {
    if (jj_7a(j)) {
      try {
        api.configureShopCategoryForPlayer(j, jj_78, {
          customTitle: "Admin Panel",
          description: "JJK mod controls",
          sortPriority: 300,
        });
      } catch (r) {}
      var t = 500;
      for (var r of jj_7c()) {
        var a = {
          image: r[1],
          customTitle: r[2],
          description: r[3],
          buyButtonText: r[4] && "player" === r[4].type ? "Choose" : "Do it",
          sortPriority: t--,
        };
        r[4] && (a.userInput = r[4]);
        try {
          api.createShopItemForPlayer(j, jj_78, r[0], a);
        } catch (j) {}
      }
      (jj_7v(j), e || jj_1k(j, "Admin Panel ready: type /admin", "#ffd36b"));
    }
  },
  jj_7e = (j) => {
    var e = String(null == j ? "" : j);
    for (var t of api.getPlayerIds()) {
      var r = "";
      try {
        r = String(api.getEntityName(t));
      } catch (j) {}
      if (String(t) === e || r === e || r.toLowerCase() === e.toLowerCase())
        return t;
    }
    return null;
  },
  jj_7f = (j, e) => {
    var t = jj_15(j),
      r = jj_1g(t.pts);
    if (((t.pts = jjkGrades[e].pts), e > r))
      try {
        jj_4n(j, e);
      } catch (j) {}
    else t.tech && jj_97(j, jjkTechniques[t.tech]);
    (jj_6p(j), jj_9c(j));
  },
  jj_7g = (j, e, t) => {
    for (var r = api.getPosition(j), a = 0, i = 0; i < t; i++) {
      var o = (2 * Math.PI * i) / t,
        n = Math.floor(r[0] + 8 * Math.cos(o)),
        s = Math.floor(r[2] + 8 * Math.sin(o)),
        _ = jj_31(n, s, Math.floor(r[1])),
        l =
          null === _
            ? [r[0] + 8 * Math.cos(o), r[1], r[2] + 8 * Math.sin(o)]
            : [n + 0.5, _ + 1, s + 0.5];
      null !== jj_51(e, l, j) && a++;
    }
    return a;
  },
  jj_7h = (j, e, t) => {
    if (!jj_7a(j)) return api.sendOverShopInfo(j, "Admins only");
    var r = "Done",
      a = String(null == t ? "" : t);
    if ("curses" === e)
      ((jjkCursesOn = "OFF" !== a),
        jjkCursesOn || jj_5c(),
        (r = "Curse spawning " + (jjkCursesOn ? "ON" : "OFF")));
    else if ("curserate" === e)
      ((jjkCurseEverySec =
        0 === a.indexOf("Slow")
          ? 15
          : 0 === a.indexOf("Fast")
            ? 4
            : 0 === a.indexOf("Insane")
              ? 2
              : 8),
        (jjkNextSpawn = 0),
        (r = "Curses every " + jjkCurseEverySec + "s"));
    else if ("curselimit" === e) {
      var i =
        0 === a.indexOf("Few")
          ? [2, 8]
          : 0 === a.indexOf("Many")
            ? [5, 25]
            : 0 === a.indexOf("Horde")
              ? [8, 40]
              : [3, 14];
      ((jjkCursesPerPlayer = i[0]),
        (jjkCursesMax = i[1]),
        (r = "Curse limits: " + i[0] + " each, " + i[1] + " total"));
    } else
      "cursenear" === e &&
        ((jjkCursesOnlyNearSorcerers = "Everyone" !== a),
        (r =
          "Curses spawn near " +
          (jjkCursesOnlyNearSorcerers ? "sorcerers only" : "everyone")));
    if (
      "curses" === e ||
      "curserate" === e ||
      "curselimit" === e ||
      "cursenear" === e
    )
      jj_7u();
    else if ("spawn" === e)
      r =
        jjkCurseTypes[a] && null !== jj_5d(j, a)
          ? "Spawned a " + a + " Curse"
          : "Could not spawn here";
    else if ("horde" === e) {
      var o = a.split("x "),
        n = parseInt(o[0], 10) || 3,
        s = o[1] && jjkCurseTypes[o[1]] ? o[1] : "Grade 4";
      r = "Spawned " + jj_7g(j, s, n) + " curses";
    } else if ("clearcurses" === e) r = "Removed " + jj_5c() + " curses";
    else if ("fullce" === e) {
      for (var _ of api.getPlayerIds()) {
        var l = jjk[_];
        l &&
          ((l.ce = l.maxCe),
          (l.cd = {}),
          (l.burnout = 0),
          (l.gearCd = {}),
          (l.hudKey = ""));
      }
      r = "Everyone has full Cursed Energy";
    } else if ("healall" === e) {
      for (var c of api.getPlayerIds())
        try {
          api.setHealth(c, 100);
        } catch (j) {}
      r = "Everyone healed";
    } else if ("cleardomains" === e)
      (jj_9m(j, "jjkclear"), (r = "Domains cleared"));
    else {
      var p = jj_7e(a);
      if (null === p) return api.sendOverShopInfo(j, "Pick a player first");
      var f = api.getEntityName(p);
      if (0 === e.indexOf("grade")) {
        var d = parseInt(e.slice(5), 10);
        (jj_7f(p, d), (r = f + " is now " + jjkGrades[d].name));
      } else if ("maxpower" === e) {
        var h = jj_15(p);
        ((h.fingers = jjkMaxFingers),
          (h.maxCe = jj_1h(h)),
          (h.ce = h.maxCe),
          jj_7f(p, jjkGrades.length - 1),
          (r = f + " has max power"));
      } else
        "give_finger" === e
          ? (api.giveItem(p, jjkFingerItem, 1, jj_4p()),
            (r = "Gave " + f + " a finger"))
          : "give_coins" === e
            ? (api.giveItem(p, "Gold Coin", 500),
              (r = "Gave " + f + " 500 Gold Coins"))
            : 0 === e.indexOf("gear:")
              ? (r = jj_6x(p, e.slice(5))
                  ? "Gave " + f + " " + e.slice(5)
                  : f + "'s inventory is full")
              : 0 === e.indexOf("set:") &&
                (r = jj_6y(p, e.slice(4))
                  ? "Gave " + f + " the " + e.slice(4) + " Set"
                  : f + "'s inventory is too full");
      p !== j && jj_1k(p, "An admin gave you something!", "#ffd36b");
    }
    api.sendOverShopInfo(j, r);
    try {
      api.playSound(j, "magicAccent1", 0.6, 1.2);
    } catch (j) {}
  },
  jj_7i = () => {
    try {
      api.configureShopCategory(jj_79, {
        customTitle: "Cursed Armory",
        description: "Cursed tools and armour. Pay with Gold Coins from curses",
        sortPriority: 150,
      });
    } catch (j) {}
    var j = 100;
    for (var e in jjkGear)
      try {
        api.createShopItem(jj_79, "gear:" + e, {
          image: jjkGear[e].item,
          customTitle: [
            { str: e, style: { color: "#c77dff", fontWeight: "900" } },
          ],
          description: jjkGear[e].desc,
          buyButtonText: [
            { str: "Buy " + jjkGear[e].price + " " },
            { icon: "Gold Coin" },
          ],
          sortPriority: j--,
        });
      } catch (j) {}
    for (var t in jjkSets)
      try {
        api.createShopItem(jj_79, "set:" + t, {
          image: jjkSets[t].base + " Chestplate",
          customTitle: [
            {
              str: t + " Set",
              style: { color: jjkSets[t].color, fontWeight: "900" },
            },
          ],
          description: jjkSets[t].desc + "\n4 armour pieces",
          buyButtonText: [
            { str: "Buy " + jjkSets[t].price + " " },
            { icon: "Gold Coin" },
          ],
          sortPriority: j--,
        });
      } catch (j) {}
  },
  jj_7j = (j, e) => {
    var t = 0 === e.indexOf("set:"),
      r = e.slice(t ? 4 : 5),
      a = t ? jjkSets[r] : jjkGear[r];
    if (a) {
      var i = api.getInventoryItemAmount(j, "Gold Coin");
      if (i < a.price)
        return api.sendOverShopInfo(
          j,
          "You need " +
            a.price +
            " Gold Coins (you have " +
            i +
            "). Exorcise curses to earn more!",
        );
      if (api.getInventoryFreeSlotCount(j) < (t ? 4 : 1))
        return api.sendOverShopInfo(
          j,
          "Free up " + (t ? 4 : 1) + " inventory slots first",
        );
      if (!(t ? jj_6y(j, r) : jj_6x(j, r)))
        return api.sendOverShopInfo(j, "Your inventory is full!");
      (api.removeItemName(j, "Gold Coin", a.price),
        api.sendOverShopInfo(j, "Bought " + r + (t ? " Set" : "") + "!"));
      try {
        api.playSound(j, "cashRegister", 0.6, 1);
      } catch (j) {}
    }
  },
  jj_7k = "guide",
  jj_7l = (j, e) => ({
    str: "\n" + j + "\n",
    style: { color: e || "#ffd36b", fontWeight: "900" },
  }),
  jj_7m = (j, e) => ({ str: j + "\n", style: { color: e || "#e6e6e6" } }),
  jj_7n = (j, e, t) => [
    { str: j + "  ", style: { color: t || "#ffffff", fontWeight: "bold" } },
    { str: e + "\n", style: { color: "#cfcfcf" } },
  ],
  jj_7o = (j) => Math.round(100 * j) + "%",
  jj_7p = () => {
    var j = [],
      e = (e, t, r, a, i) => {
        var o = [].concat.apply([], i);
        (o.length &&
          o[0].str &&
          "\n" === o[0].str[0] &&
          (o[0] = { str: o[0].str.slice(1), style: o[0].style }),
          j.push({ key: e, image: t, title: r, color: a, body: o }));
      },
      t = Object.keys(jjkTechniques),
      r = jjkGrades.length - 1;
    for (var a of (e("start", "Book", "Getting Started", "#ffd36b", [
      {
        str: "Welcome to " + jjkModName + "!\n",
        style: { color: "#ffd36b", fontWeight: "900" },
      },
      jj_7m("1. Type /jjk and pick a sorcerer in the Sorcerers tab."),
      jj_7m(
        "2. Your moves appear in your hotbar as coloured blocks. Hold one and RIGHT-CLICK to use it.",
      ),
      jj_7m("3. Every move costs Cursed Energy (CE). It refills by itself."),
      jj_7m(
        "4. Exorcise Cursed Spirits to earn points, Gold Coins and Sukuna's Fingers.",
      ),
      jj_7m(
        "5. Earn points to rank up from " +
          jjkGrades[0].name +
          " to " +
          jjkGrades[r].name +
          ".",
      ),
      jj_7m(
        "6. Spend Gold Coins in the Cursed Armory (/armory) on cursed weapons and armour.",
      ),
      jj_7m(
        "Your stats and cooldowns are always on the right side of your screen.",
      ),
      jj_7l(
        "New? Click Start Tutorial at the top of this page, or type /tutorial",
        "#7dff9a",
      ),
      jj_7m(
        "World owner? Put your Bloxd name in WORLD_ADMINS on the very first line of the World Code to get the Admin Panel.",
      ),
      jj_7l(
        "This addon is updated frequently with new sorcerers, moves and features. Check back often!",
        "#ffd36b",
      ),
    ]),
    e("commands", "Name Tag", "Commands", "#ffffff", [
      jj_7l("For everyone", "#7dff9a"),
      jj_7n("/jjk", "Choose or change your sorcerer"),
      jj_7n("/guide", "Open this guide"),
      jj_7n(
        "/tutorial",
        "Start the step-by-step tutorial (/tutorial stop to end it)",
      ),
      jj_7n("/grade", "See your grade, points, fingers and Max Health"),
      jj_7n("/armory", "Buy cursed weapons and armour with Gold Coins"),
      jj_7l("World owner and admins", "#ffd36b"),
      jj_7n("/admin", "Open the Admin Panel"),
      jj_7n("/curses on  /curses off", "Turn curse spawning on or off"),
      jj_7n("/summon 4, 3, 2, 1 or special", "Summon a curse in front of you"),
      jj_7n("/finger", "Get a Sukuna's Finger"),
      jj_7n("/jjkfull", "Full Cursed Energy and no cooldowns"),
      jj_7n("/jjkclear", "Remove every domain and put all blocks back"),
      jj_7n("/blackflash", "Your next close hit is a Black Flash"),
      jj_7n("/slots", "Show which inventory slots have items"),
    ]),
    t)) {
      var i = jjkTechniques[a],
        o = [
          jj_7o(void 0 !== i.blackFlash ? i.blackFlash : jjkBlackFlashChance) +
            " Black Flash chance",
        ];
      (i.ceBonus && o.push("+" + i.ceBonus + " max Cursed Energy"),
        i.melee && o.push("+" + jj_7o(i.melee - 1) + " melee damage"),
        i.tough && o.push("takes " + jj_7o(1 - i.tough) + " less damage"));
      var n = [
        {
          str: i.title + "  ·  " + i.sub + "\n",
          style: { color: i.color, fontWeight: "900" },
        },
        jj_7m("Passive: " + o.join(", "), "#bfe9ff"),
      ];
      for (var s of i.moves) {
        var _ = jjkMoves[s];
        (n.push({
          str: "\n" + (_.title || s) + "\n",
          style: { color: i.color, fontWeight: "900" },
        }),
          n.push(jj_7m(_.desc)),
          n.push(jj_7m(jj_8z(s).replace(/\n/g, "  ·  "), "#a9a9a9")));
      }
      e("tech:" + a, i.image, i.title, i.color, n);
    }
    e("ce", "Moonstone", "Cursed Energy & Cooldowns", "#c77dff", [
      jj_7l("Cursed Energy (CE)", "#c77dff"),
      jj_7m(
        "You start with " +
          jj_1h({ fingers: 0 }) +
          " CE. Every Sukuna's Finger adds " +
          jjkFingerCe +
          " more.",
      ),
      jj_7m(
        "CE refills " +
          jjkRegenPerSec +
          " per second, plus 0.5 per second for every grade you have.",
      ),
      jj_7l("Cooldowns"),
      jj_7m(
        "After using a move you must wait before using it again. The right side of your screen shows every move:",
      ),
      jj_7n("READY", "you can use it", "#7dff9a"),
      jj_7n("5s", "seconds until it is ready", "#ffffff"),
      jj_7n("LOW CE", "not enough Cursed Energy", "#c77dff"),
      jj_7n("BURNT", "your technique is burnt out", "#ffa94d"),
      jj_7l("Burnout"),
      jj_7m(
        "After a Domain Expansion your technique burns out for a few seconds. You can't use any moves until it is back.",
      ),
      jj_7l("Stuns"),
      jj_7m(
        "Some attacks stun you. While stunned you can't move, attack or use moves.",
      ),
    ]);
    var l = [
      jj_7l("Grades", "#fbbf24"),
      jj_7m(
        "Exorcise Cursed Spirits to earn points. Enough points ranks you up:",
      ),
    ];
    for (var c in (jjkGrades.forEach((j, e) =>
      l.push(
        jj_7n(
          j.name,
          j.pts +
            " points  ·  +" +
            5 * e +
            "% damage, +" +
            0.5 * e +
            " CE/s, +" +
            e * jjkHpPerGrade +
            " Max Health",
          j.color,
        ),
      ),
    ),
    l.push(jj_7l("Points per curse")),
    jjkCurseTypes))
      l.push(
        jj_7n(
          c + " Curse",
          "+" +
            jjkCurseTypes[c].pts +
            (1 === jjkCurseTypes[c].pts ? " point" : " points"),
          jjkCurseTypes[c].color,
        ),
      );
    (l.push(
      jj_7m(
        "\nHigher grades meet stronger curses. Your grade shows on your name tag and in the Tab leaderboard. Type /grade to check it.",
      ),
    ),
      e("grades", "Gold Bar", "Grades & Ranking", "#fbbf24", l));
    var p = [
      jj_7l("Max Health", "#ff8fa3"),
      jj_7m(
        "Everyone starts with " +
          jjkBaseHealth +
          " Max Health. It goes up from:",
      ),
    ];
    (p.push(
      jj_7n(
        "Grades",
        "+" +
          jjkHpPerGrade +
          " for every grade (" +
          jjkGrades[r].name +
          ": +" +
          jjkHpPerGrade * r +
          ")",
        "#fbbf24",
      ),
    ),
      p.push(
        jj_7n(
          "Sukuna's Fingers",
          "+" +
            jjkHpPerFinger +
            " each (all " +
            jjkMaxFingers +
            ": +" +
            jjkHpPerFinger * jjkMaxFingers +
            ")",
          "#ff3b3b",
        ),
      ));
    var f = 0;
    for (var d in jjkSets)
      (p.push(
        jj_7n(
          d + " armour",
          "+" +
            (jjkSets[d].hp || 0) / 4 +
            " per piece, +" +
            (jjkSets[d].hp || 0) +
            " for the full set",
          jjkSets[d].color,
        ),
      ),
        (f = Math.max(f, jjkSets[d].hp || 0)));
    (p.push(
      jj_7m(
        "\nWhen your Max Health goes up you are healed by the extra amount. The most you can reach is " +
          (jjkBaseHealth +
            jjkHpPerGrade * r +
            jjkHpPerFinger * jjkMaxFingers +
            f) +
          ".",
      ),
    ),
      e("health", "Apple", "Max Health", "#ff8fa3", p));
    var h = [
      jj_7l("Sukuna's Fingers", "#ff3b3b"),
      jj_7m(
        "Cursed Spirits can drop Sukuna's Fingers. A red beam of light shows where one fell. Drop chance:",
      ),
    ];
    for (var u in jjkCurseTypes)
      jjkCurseTypes[u].finger > 0 &&
        h.push(
          jj_7n(
            u + " Curse",
            jj_7o(jjkCurseTypes[u].finger),
            jjkCurseTypes[u].color,
          ),
        );
    (h.push(jj_7l("Eating a finger")),
      h.push(
        jj_7m(
          "Hold the finger and click (or right-click) to eat it. Only sorcerers can eat fingers.",
        ),
      ),
      h.push(
        jj_7m(
          "Each finger: +" +
            jjkFingerCe +
            " max Cursed Energy, +2% power and +" +
            jjkHpPerFinger +
            " Max Health.",
        ),
      ),
      h.push(
        jj_7m(
          "You can eat up to " +
            jjkMaxFingers +
            ". Your fingers stay with you, even after you leave.",
        ),
      ),
      e("fingers", jjkFingerItem, "Sukuna's Fingers", "#ff3b3b", h));
    var g = [jj_7l("Cursed Spirits", "#c084fc")];
    for (var m in (g.push(
      jj_7m(
        jjkCursesOn
          ? "Curses appear 10-20 blocks around " +
              (jjkCursesOnlyNearSorcerers ? "sorcerers" : "players") +
              " every " +
              jjkCurseEverySec +
              " seconds (up to " +
              jjkCursesPerPlayer +
              " each, " +
              jjkCursesMax +
              " in total)."
          : "Curse spawning is OFF right now.",
      ),
    ),
    jjkCurseTypes)) {
      var v = jjkCurseTypes[m];
      g.push(
        jj_7n(
          m,
          v.hp +
            " HP, hits for " +
            v.dmg +
            "  ·  +" +
            v.pts +
            (1 === v.pts ? " point, " : " points, ") +
            v.coins[0] +
            "-" +
            v.coins[1] +
            " Gold Coins" +
            (v.minGrade ? "  ·  from " + jjkGrades[v.minGrade].name : ""),
          v.color,
        ),
      );
    }
    (g.push(
      jj_7m(
        "\nGrade 1 Curses dash at you. Special Grade Curses are giant bosses: a warning ring appears under you before Disaster Flames erupt, so move away fast!",
      ),
    ),
      g.push(jj_7m("Curses vanish if nobody is near them for 30 seconds.")),
      e("curses", "Bone Block", "Cursed Spirits", "#c084fc", g));
    var k = [jj_7l("Domain Expansion", "#ff3b3b")],
      y = t.filter((j) =>
        jjkTechniques[j].moves.some((j) => jjkMoves[j].domain),
      );
    for (var b of (k.push(
      jj_7m(
        "Sorcerers with a domain: " +
          y.map((j) => jjkTechniques[j].title).join(", ") +
          ".",
      ),
    ),
    k.push(
      jj_7m(
        "It needs FULL Cursed Energy and you must stand on the ground. A giant dome is built around you. Nobody can break it, and every block is put back when it ends.",
      ),
    ),
    y))
      for (var w of jjkTechniques[b].moves)
        jjkMoves[w].domain &&
          k.push(
            jj_7n(
              jjkMoves[w].title || w,
              jjkMoves[w].info || jjkMoves[w].desc,
              jjkTechniques[b].color,
            ),
          );
    (k.push(jj_7l("Domain Clash")),
      k.push(
        jj_7m(
          "Open your domain inside an enemy's domain to start a DOMAIN CLASH. Both casters click as fast as they can. The winner keeps their domain and the loser burns out.",
        ),
      ),
      k.push(
        jj_7m(
          "Wearing the full Simple Domain armour set makes you immune to domain sure-hits.",
        ),
      ),
      e("domains", "Black Ceramic", "Domain Expansion", "#ff3b3b", k));
    var M = [
      jj_7l("Black Flash", "#ff3b3b"),
      jj_7m(
        "A close hit can randomly become a BLACK FLASH: x2.5 damage with black lightning. Normal hits and moves that say 'Can Black Flash' can trigger it. Chance:",
      ),
    ];
    for (var x of t)
      M.push(
        jj_7n(
          jjkTechniques[x].title,
          jj_7o(
            void 0 !== jjkTechniques[x].blackFlash
              ? jjkTechniques[x].blackFlash
              : jjkBlackFlashChance,
          ),
          jjkTechniques[x].color,
        ),
      );
    (M.push(jj_7n("No technique", jj_7o(jjkBlackFlashChance))),
      M.push(jj_7m("\nOnly close hits count (about 5 blocks).")),
      M.push(
        jj_7m(
          "After a Black Flash you get +25 Cursed Energy and enter THE ZONE for 10s: +20% damage and double Black Flash chance.",
        ),
      ),
      M.push(
        jj_7m(
          "Yuji's Black Flash move makes his next hit a guaranteed Black Flash.",
        ),
      ),
      e("blackflash", "Obsidian", "Black Flash", "#ff3b3b", M),
      e("cutscenes", "Purple Ceramic", "Cutscenes", "#bfe9ff", [
        jj_7l("Cutscenes", "#bfe9ff"),
        jj_7m(
          "Domain Expansions, Hollow Purple, Fuga and Mahoraga play a cinematic cutscene with camera shots and voice lines.",
        ),
        jj_7m(
          "During a cutscene everyone and every mob within " +
            jjkCutsceneRadius +
            " blocks is FROZEN and nobody there can be hurt. Nobody can attack you while your cutscene plays.",
        ),
        jj_7m(
          "Frozen players can't use moves, but they CAN open their own Domain Expansion to start a Domain Clash.",
        ),
      ]));
    var C = [
      jj_7l("Cursed Tools", "#c77dff"),
      jj_7m(
        "Special weapons that anyone can use, even without a technique. Hold one and RIGHT-CLICK for its ability.",
      ),
    ];
    for (var S in jjkGear)
      (C.push({
        str: "\n" + S + "  (" + jjkGear[S].price + " Gold Coins)\n",
        style: { color: "#c77dff", fontWeight: "900" },
      }),
        C.push(jj_7m(jjkGear[S].desc.replace(/\n/g, " "))));
    (C.push(
      jj_7m(
        "\nAbilities have a cooldown. Cursed armour sets make weapons hit harder. Buy tools at /armory.",
      ),
    ),
      e("tools", "Moonstone Spear", "Cursed Tools", "#c77dff", C));
    var z = [
      jj_7l("Cursed Armour Sets", "#7fd8ff"),
      jj_7m(
        "Wear all 4 pieces (helmet, chestplate, leggings and boots) to turn on a set's powers. You will see 'Set active!'. Every piece also adds Max Health.",
      ),
    ];
    for (var P in jjkSets)
      (z.push({
        str: "\n" + P + "  (" + jjkSets[P].price + " Gold Coins)\n",
        style: { color: "jjkSets[P].color", fontWeight: "900" },
      }),
        z.push(jj_7m(jjkSets[P].desc)));
    (z.push(jj_7m("\nBuy sets at /armory.")),
      e("armour", "Diamond Chestplate", "Cursed Armour Sets", "#7fd8ff", z));
    var I = [
      jj_7l("Gold Coins & the Cursed Armory", "#ffd36b"),
      jj_7m(
        "Every Cursed Spirit drops Gold Coins when you exorcise it. Stronger curses drop more.",
      ),
      jj_7m("Type /armory to spend them:"),
    ];
    for (var D in jjkGear)
      I.push(jj_7n(D, jjkGear[D].price + " Gold Coins", "#c77dff"));
    for (var T in jjkSets)
      I.push(
        jj_7n(T + " Set", jjkSets[T].price + " Gold Coins", jjkSets[T].color),
      );
    return (
      I.push(
        jj_7m(
          "\nYou need free inventory slots: 1 for a weapon, 4 for an armour set.",
        ),
      ),
      e("armory", "Gold Coin", "Gold Coins & Armory", "#ffd36b", I),
      e("tips", "Torch", "Tips & Tricks", "#7dff9a", [
        jj_7l("Tips & Tricks", "#7dff9a"),
        jj_7m(
          "Save FULL Cursed Energy for your Domain Expansion. It is your strongest move.",
        ),
        jj_7m(
          "Gojo: use Infinity before a fight. Hits, mobs and moves can't reach you for 6s (domains still can).",
        ),
        jj_7m(
          "The Inverted Spear of Heaven breaks Infinity, destroys shikigami and shatters domains.",
        ),
        jj_7m(
          "Fighting Mahoraga? Keep switching attacks. It adapts to every attack that hits it.",
        ),
        jj_7m(
          "Todo: Boogie Woogie swaps places. Use it to dodge or to pull enemies into a friend's domain.",
        ),
        jj_7m("Simple Domain armour is the best counter to Domain Expansions."),
        jj_7m("Special Grade Curses always drop a Sukuna's Finger."),
        jj_7m(
          "Black Flash gives Cursed Energy back, so close fighters can keep attacking.",
        ),
        jj_7m(
          "Yuta: Copy works on any technique used near you in the last 30 seconds, even your enemy's.",
        ),
        jj_7m(
          "Hakari: hit enemies inside Idle Death Gamble to raise your JACKPOT odds. Matching two numbers (REACH) raises them too.",
        ),
      ]),
      j
    );
  },
  jj_7q = () => ({
    key: "admin",
    image: "Diamond",
    title: "Admin Panel",
    color: "#ffd36b",
    body: [].concat.apply(
      [],
      [
        {
          str: "Admin Panel\n",
          style: { color: "#ffd36b", fontWeight: "900" },
        },
        jj_7m("Only for: " + jjkAdmins.join(", ")),
        jj_7m("Type /admin to open it. You can:"),
        jj_7m(
          "·  Turn curse spawning on or off, and change curse speed, limits and who they hunt",
        ),
        jj_7m("·  Spawn any curse, or a horde of curses around you"),
        jj_7m(
          "·  Remove all curses, end all domains, heal everyone, refill everyone's CE",
        ),
        jj_7m("·  Set any player's grade, or give them Max Power"),
        jj_7m("·  Give fingers, Gold Coins, cursed tools and armour sets"),
        jj_7m(
          'To change or add admins, edit WORLD_ADMINS on the very first line of the World Code. Example: ["Name1", "Name2"]',
        ),
      ],
    ),
  }),
  jj_7r = (j) => {
    if (0 === j.indexOf("tech:")) {
      var e = jjkTechniques[j.slice(5)];
      return e
        ? e.sub +
            "\nMoves: " +
            e.moves.map((j) => jjkMoves[j].title || j).join(", ")
        : "";
    }
    var t = jjkGrades.length - 1,
      r = 0;
    for (var a in jjkSets) r = Math.max(r, jjkSets[a].hp || 0);
    return (
      {
        start:
          "How to play: pick a sorcerer with /jjk, right-click your moves, exorcise curses, rank up to " +
          jjkGrades[t].name +
          " and spend Gold Coins at /armory.",
        commands:
          "Every command: /jjk, /guide, /tutorial, /grade and /armory, plus the owner and admin commands.",
        ce: "How Cursed Energy, cooldowns, burnout and stuns work, and what READY, LOW CE and BURNT mean.",
        grades:
          jjkGrades.map((j) => j.name).join(" > ") +
          ". Points needed, bonuses for every grade and points for every curse.",
        health:
          "Max Health starts at " +
          jjkBaseHealth +
          " and goes up with grades, Sukuna's Fingers and cursed armour (up to " +
          (jjkBaseHealth +
            jjkHpPerGrade * t +
            jjkHpPerFinger * jjkMaxFingers +
            r) +
          ").",
        fingers:
          "Where Sukuna's Fingers drop, how to eat them and what each one gives you.",
        curses:
          "Every curse grade with its health, damage, points and Gold Coins, plus how and where curses spawn.",
        domains:
          "How Domain Expansion works, what each domain does and how to win a Domain Clash.",
        blackflash:
          "Black Flash does x2.5 damage. The chance for every sorcerer and how THE ZONE works.",
        cutscenes:
          "During cutscenes everyone within " +
          jjkCutsceneRadius +
          " blocks is frozen and nobody can be hurt.",
        tools: "The cursed weapons, what they do and what they cost.",
        armour:
          "The cursed armour sets, their powers, their health bonus and what they cost.",
        armory:
          "How to get Gold Coins and what you can buy with them at /armory.",
        tips: "Tips and tricks for every sorcerer.",
        admin: "Everything the Admin Panel can do (admins only).",
      }[j] || ""
    );
  },
  jj_7s = (j, e) => ({
    image: j.image,
    customTitle: [
      { str: j.title, style: { color: j.color, fontWeight: "900" } },
    ],
    description: jj_7r(j.key) + "\n\nClick Read in chat to see the full page.",
    buyButtonText: "Read in chat",
    sortPriority: e,
  }),
  jj_7t = (j, e) => {
    var t = [],
      r = () => {
        var e = t
          .map((j) => ({
            str: j.str.replace(/^\n+|\n+$/g, ""),
            style: j.style,
          }))
          .filter((j) => j.str.length);
        if (((t = []), e.length))
          if (JSON.stringify(e).length <= 320)
            try {
              api.sendMessage(j, e);
            } catch (j) {}
          else
            for (var r of e)
              try {
                api.sendMessage(j, [r]);
              } catch (j) {}
      };
    for (var a of e) (t.push(a), /\n$/.test(a.str) && r());
    r();
  },
  jj_7u = () => {
    try {
      api.configureShopCategory(jj_7k, {
        customTitle: "Guide",
        description:
          "How to play " +
          jjkModName +
          "  ·  Updated frequently with new content!",
        sortPriority: 250,
      });
    } catch (j) {}
    try {
      api.createShopItem(jj_7k, "tutorial", {
        image: "Compass",
        customTitle: [
          {
            str: "Start Tutorial",
            style: { color: "#7dff9a", fontWeight: "900" },
          },
        ],
        description:
          "A step-by-step tutorial that teaches you the mod while you play.\nFollow the goal at the top of your screen.\nType /tutorial stop to end it early.",
        buyButtonText: "Start",
        sortPriority: 1e3,
      });
    } catch (j) {}
    var j = 900;
    for (var e of jj_7p()) {
      try {
        api.createShopItem(jj_7k, e.key, jj_7s(e, j));
      } catch (j) {}
      j--;
    }
  },
  jj_7v = (j) => {
    try {
      api.createShopItemForPlayer(j, jj_7k, "admin", jj_7s(jj_7q(), 500));
    } catch (j) {}
  },
  jj_7w = (j, e) => {
    if ("tutorial" === e)
      return (
        jj_7z(j),
        api.sendOverShopInfo(
          j,
          "Tutorial started! Close the shop and follow the goal at the top of your screen",
        )
      );
    var t = jj_7p();
    jj_7a(j) && t.push(jj_7q());
    var r = null;
    for (var a of t) a.key === e && (r = a);
    if (r) {
      try {
        api.sendMessage(j, [
          {
            str: "[Guide] " + r.title,
            style: { color: r.color, fontWeight: "900" },
          },
        ]);
      } catch (j) {}
      (jj_7t(j, r.body), api.sendOverShopInfo(j, "Sent to your chat"));
    }
  },
  jj_7x = [
    {
      text: "Welcome, sorcerer!",
      hint:
        "This quick tutorial shows you how " +
        jjkModName +
        " works. Type /tutorial stop to end it.",
      time: 6e3,
    },
    {
      text: "Type /jjk and choose a sorcerer",
      hint: "Open the Sorcerers tab and click Become on any sorcerer.",
      done: (j, e) => !!e.tech,
    },
    {
      text: "Hold a move and RIGHT-CLICK to use it",
      hint: "Your moves are the coloured blocks in your hotbar.",
      done: (j, e) => (e.moveUses || 0) > e.tut.uses,
    },
    {
      text: "Look at the right side of your screen",
      hint: "It shows your Cursed Energy, grade, Max Health and every move's cooldown. CE refills by itself.",
      time: 9e3,
    },
    {
      text: "Exorcise a Cursed Spirit",
      hint: "Curses appear 10-20 blocks around sorcerers. Defeat one for points and Gold Coins.",
      done: (j, e) => (e.pts || 0) > e.tut.pts || !jjkCursesOn,
      time: 9e4,
    },
    {
      text: "Earn points to rank up",
      hint:
        jjkGrades.map((j) => j.name).join(" > ") +
        ". Every grade gives more damage, CE and Max Health.",
      time: 9e3,
    },
    {
      text: "Your last move is a DOMAIN EXPANSION",
      hint: "It needs FULL Cursed Energy and traps everyone around you inside a giant dome.",
      time: 9e3,
    },
    {
      text: "Collect Sukuna's Fingers",
      hint: "Strong curses drop them. Hold a finger and click to eat it for more CE, power and health.",
      time: 9e3,
    },
    {
      text: "Visit the Cursed Armory",
      hint: "Type /armory to buy cursed weapons and armour sets with your Gold Coins.",
      time: 9e3,
    },
    {
      text: "You're ready!",
      hint:
        "Type /guide anytime to read about every sorcerer, move and system in the mod. " +
        jjkModName +
        " is updated frequently, so check back for new content!",
      time: 7e3,
    },
  ],
  jj_7y = (j, e) => {
    var t = e.tut.i,
      r = jj_7x[t],
      a = jj_7x.length;
    try {
      api.setClientOption(j, "middleTextTop", [
        {
          str: "TUTORIAL " + (t + 1) + "/" + a + ":  ",
          style: { color: "#ffd36b", fontWeight: "900" },
        },
        { str: r.text, style: { color: "#ffffff", fontWeight: "bold" } },
      ]);
    } catch (j) {}
    try {
      api.sendMessage(j, [
        {
          str: "[Tutorial " + (t + 1) + "/" + a + "] " + r.text,
          style: { color: "#ffd36b", fontWeight: "bold" },
        },
      ]);
    } catch (j) {}
    try {
      api.sendMessage(j, [{ str: r.hint, style: { color: "#cfcfcf" } }]);
    } catch (j) {}
    jj_1k(j, r.text, "#ffd36b");
  },
  jj_7z = (j) => {
    var e = jj_15(j);
    ((e.tut = { i: 0, at: api.now(), uses: e.moveUses || 0, pts: e.pts || 0 }),
      jj_7y(j, e));
    try {
      api.playSound(j, "harp_pling", 0.6, 1.2);
    } catch (j) {}
  },
  jj_80 = (j, e) => {
    var t = jjk[j];
    if (!t || !t.tut) return !1;
    t.tut = null;
    try {
      api.setClientOptionToDefault(j, "middleTextTop");
    } catch (j) {}
    try {
      api.setPlayerDbValue(j, "jjkTut", 1);
    } catch (j) {}
    if (e) {
      jj_1k(j, "Tutorial complete! Type /guide anytime", "#7dff9a");
      try {
        api.playSound(j, "exp_levelup", 0.6, 1.2);
      } catch (j) {}
    } else
      jj_1k(j, "Tutorial stopped. Type /tutorial to start again", "#ffd36b");
    return !0;
  },
  jj_81 = (j) => {
    if (jjkTickN % 10 == 0)
      for (var e of api.getPlayerIds()) {
        var t = jjk[e];
        if (t && t.tut) {
          var r = jj_7x[t.tut.i];
          if (r) {
            var a = j - t.tut.at;
            if (
              r.done ? r.done(e, t) || (r.time && a >= r.time) : a >= r.time
            ) {
              if (r.done)
                try {
                  api.playSound(e, "harp_pling", 0.6, 1.5);
                } catch (j) {}
              t.tut.i + 1 >= jj_7x.length
                ? jj_80(e, !0)
                : ((t.tut = {
                    i: t.tut.i + 1,
                    at: j,
                    uses: t.moveUses || 0,
                    pts: t.pts || 0,
                  }),
                  jj_7y(e, t));
            }
          } else jj_80(e, !0);
        }
      }
  },
  jj_82 = (j) => {
    var e = null;
    try {
      e = api.getPlayerDbValue(j, "jjkHello");
    } catch (j) {}
    if (!e) {
      try {
        api.setPlayerDbValue(j, "jjkHello", 1);
      } catch (j) {}
      try {
        api.sendMessage(j, [
          {
            str: "[JJK] World owner? ",
            style: { color: "#ffd36b", fontWeight: "bold" },
          },
          {
            str: "To change the world admin, open World Code and put your Bloxd name in WORLD_ADMINS on the very first line.",
            style: { color: "#ffffff" },
          },
        ]);
      } catch (j) {}
      try {
        api.sendMessage(j, [
          {
            str: "Admin right now: " + jjkAdmins.join(", "),
            style: { color: "#cfcfcf" },
          },
        ]);
      } catch (j) {}
    }
  },
  jj_83 = (j) => {
    if (jjkAutoTutorial) {
      var e = null;
      try {
        e = api.getPlayerDbValue(j, "jjkTut");
      } catch (j) {}
      var t = jj_15(j);
      e ||
        t.tech ||
        t.pts ||
        t.fingers ||
        t.tut ||
        jj_16(60, () => {
          jj_18(j) && jjk[j] && !jjk[j].tut && !jjk[j].tech && jj_7z(j);
        });
    }
  },
  jj_84 = [],
  jj_85 = { Copy: !0, Mahoraga: !0, "Summon Rika": !0 },
  jj_86 = (j) => !(!jjkMoves[j] || jjkMoves[j].domain || jj_85[j]),
  jj_87 = (j, e) => {
    if (jj_86(e)) {
      var t = null;
      try {
        t = api.getPosition(j);
      } catch (j) {
        return;
      }
      (jj_84.push({ p: j, name: e, at: api.now(), pos: t }),
        jj_84.length > 20 && jj_84.shift());
    }
  },
  jj_88 = (j) => {
    for (
      var e = api.getPosition(j), t = api.now(), r = jj_84.length - 1;
      r >= 0;
      r--
    ) {
      var a = jj_84[r];
      if (
        !(a.p === j || t - a.at > 3e4) &&
        jj_8q[a.name] &&
        !(jj_4(jj_1(a.pos, e)) > 30)
      )
        return a.name;
    }
    return null;
  },
  jj_89 = (j) => {
    var e = jj_15(j),
      t = jj_88(j);
    if (t) {
      ((e.copied = t), (e.hudKey = ""));
      var r = jj_1b(j);
      (jj_z({
        tex: "glint",
        p1: r,
        pow: [3, 7],
        size: [0.15, 0.3],
        life: [0.4, 0.7],
        n: 24,
        drag: 0.3,
        cols: jj_x,
      }),
        jj_12([r[0], r[1] - 0.6, r[2]], 2, jj_x, 10),
        jj_14("magicAccent3", r, 1, 1.2),
        jj_1k(
          j,
          "Copied " +
            (jjkMoves[t].title || t) +
            "! Right-click Copy again to use it",
          "#f9a8d4",
        ));
    } else {
      jj_1k(
        j,
        "Nothing to copy. Get close to someone using a technique",
        "#ff9b9b",
      );
      try {
        api.playSound(j, "beep", 0.4, 0.6);
      } catch (j) {}
    }
  },
  jj_8a = (j) => {
    var e = jj_15(j);
    return e.copied && jj_8q[e.copied]
      ? jj_8r[e.copied]
        ? jj_8r[e.copied](j)
        : null
      : "Nothing copied yet";
  },
  jj_8b = (j) => {
    var e = jj_15(j),
      t = e.copied;
    if (((e.copied = null), (e.hudKey = ""), t && jj_8q[t])) {
      var r = jj_1b(j);
      (jj_z({
        tex: "generic_2",
        p1: r,
        pow: [0, 0],
        size: [1.6, 2.2],
        life: [0.08, 0.14],
        n: 2,
        cols: jj_x,
      }),
        jj_12([r[0], r[1] - 0.6, r[2]], 3, jj_x, 12, "glint", [0.2, 0.35]),
        jj_1o(
          j,
          "",
          [
            {
              str: "「 Copy: " + (jjkMoves[t].title || t) + " 」",
              style: { color: "#f9a8d4", fontWeight: "900" },
            },
          ],
          30,
        ),
        jj_8q[t](j));
    }
  },
  jj_8c = (j, e) =>
    "Copy" === e && j.copied && jjkMoves[j.copied]
      ? Math.max(jjkMoves[e].cost, jjkMoves[j.copied].cost)
      : jjkMoves[e].cost,
  jj_8d = (j, e) =>
    "Copy" === e && j.copied && jjkMoves[j.copied]
      ? Math.max(jjkMoves[e].cd, jjkMoves[j.copied].cd)
      : jjkMoves[e].cd,
  jj_8e = (j) => {
    var e = api.getPlayerFacingInfo(j),
      t = e && e.dir ? jj_5([e.dir[0], 0, e.dir[2]]) : [1, 0, 0];
    return 0 === jj_4(t) ? [1, 0, 0] : t;
  },
  jj_8f = (j) => {
    var e = jjkMoves["Cursed Speech"],
      t = jj_8e(j),
      r = jj_1a(j);
    (jj_2e(j, "Don't move!", 24, 30),
      jj_1o(
        j,
        "",
        [
          {
            str: "「 Cursed Speech 」",
            style: { color: "#f9a8d4", fontWeight: "900" },
          },
        ],
        35,
      ),
      jj_14("bassattack", r, 1, 1.3),
      jj_14("horrorAccent1", r, 1, 1),
      jj_1v(j, 0.35, 300));
    for (let j = 0; j < 5; j++)
      jj_16(2 * j, () => {
        var e = jj_0(r, jj_2(t, 1.5 + 1.8 * j));
        (jj_12(e, 0.6 + 0.5 * j, jj_x, 12, "glint", [0.15, 0.3]),
          jj_z({
            tex: "generic_2",
            p1: e,
            pow: [0, 0],
            size: [1 + 0.4 * j, 1.4 + 0.4 * j],
            life: [0.1, 0.16],
            n: 1,
            cols: jj_x,
          }));
      });
    var a = jj_1d(j, r, e.range).filter(
      (j) => jj_3(jj_5(jj_1(j.c, r)), t) > 0.45,
    );
    jj_16(3, () => {
      for (var t of a)
        jj_1c(t.id, j) &&
          (jj_1j(j, t.id, e.dmg, null, e.item),
          jj_2x(t.id, e.stun),
          jj_z({
            tex: "glint",
            p1: t.c,
            pow: [1, 3],
            size: [0.15, 0.3],
            life: [0.5, 0.8],
            n: 12,
            cols: jj_x,
          }),
          jj_18(t.id) &&
            jj_1o(
              t.id,
              "",
              [
                {
                  str: "DON'T MOVE",
                  style: { color: "#f9a8d4", fontWeight: "900" },
                },
              ],
              30,
            ));
    });
  },
  jj_8g = (j) => {
    var e = jjkMoves["Pure Love"],
      t = api.getPlayerFacingInfo(j);
    if (t && t.dir) {
      var r = jj_5(t.dir),
        a = jj_9(r),
        i = jj_2b(j),
        o = jj_2d(api.getPosition(j), 30);
      (jj_2t(j, 1700),
        jj_2f(j, 34, !1),
        jjkCutscenes &&
          (jj_6a(jj_1a(j), 1400, j),
          jj_25(j, 3e3, !0),
          jj_28(j, 4, [0.15, 0.85 * Math.PI, 0], 0, 0, 0.5)),
        jj_1o(
          j,
          "",
          [
            {
              str: "「 Pure Love 」",
              style: { color: "#f472b6", fontWeight: "900" },
            },
          ],
          60,
        ),
        jj_2c(o, i, "Rika... let's give it everything we've got.", 24),
        jj_14("suspenseRiser", jj_1a(j), 1, 0.9),
        jj_14("horrorMaleDrone", jj_1a(j), 1, 1.2));
      var n = jj_0(jj_1a(j), jj_0(jj_2(r, -2.2), jj_2(a.up, 1.2))),
        s = jj_1y(
          "ParticleEmitter",
          jj_6e("drift", jj_x, 40, [0.6, 1.4], 2.2, 3, [0.5, 0.9], [0.3, 1]),
          n,
          45,
        ),
        _ = jj_22(jj_0(jj_1a(j), jj_2(r, 1.2)), 0.3, [255, 120, 200], 45);
      for (let e = 0; e < 30; e += 2)
        jj_16(e, () => {
          if (jj_18(j)) {
            var t = jj_0(jj_1a(j), jj_2(r, 1.2));
            (jj_23(_, 0.3 + 0.05 * e, [255, 120 + 3 * e, 200]),
              jj_5i(t, jj_x, 3 - 0.07 * e),
              12 === e &&
                jj_6d(
                  j,
                  14,
                  4,
                  7,
                  0.15,
                  0.3,
                  0.85 * Math.PI,
                  1.35 * Math.PI,
                  0.5,
                ),
              16 === e && jj_2c(o, i, "Pure Love!", 30),
              e % 6 == 0 && jj_1w(t, 20, 0.2 + 0.01 * e, 300));
          }
        });
      jj_16(30, () => {
        if ((jj_20(_), jj_20(s), jj_18(j) && api.isAlive(j))) {
          jjkCutscenes && jj_28(j, 9, [0.25, Math.PI / 2, 0], 0, 300, 1);
          var t = jj_0(jj_1a(j), jj_2(r, 1.2)),
            a = e.range,
            i = null;
          try {
            i = api.raycastForBlock(t, jj_2(r, a));
          } catch (j) {}
          i &&
            i.position &&
            (a = Math.max(
              3,
              jj_4(
                jj_1(
                  [
                    i.position[0] + 0.5,
                    i.position[1] + 0.5,
                    i.position[2] + 0.5,
                  ],
                  t,
                ),
              ),
            ));
          for (var o = {}, n = 1; n <= a; n += 2) {
            var l = jj_0(t, jj_2(r, n));
            for (var c of (jj_z({
              tex: "generic_2",
              p1: l,
              pow: [0, 0.4],
              size: [2.6, 3.4],
              life: [0.25, 0.4],
              n: 2,
              cols: jj_x,
            }),
            jj_z({
              tex: "generic_2",
              p1: l,
              pow: [0, 0.2],
              size: [1.2, 1.6],
              life: [0.2, 0.3],
              n: 1,
              cols: jj_g,
            }),
            jj_1d(j, l, e.width)))
              o[c.id] ||
                ((o[c.id] = !0),
                jj_1j(j, c.id, e.dmg, jj_2(r, 14), e.item),
                jj_5h(c.c, jj_x, 1.6));
          }
          (jj_11(t, r, a, jj_x, 3), jj_11(t, r, a, jj_c, 1.5));
          var p = jj_0(t, jj_2(r, a));
          for (var f of (jj_2l(p, 4, jj_x, 2),
          jj_z({
            tex: "generic_2",
            p1: p,
            pow: [0, 0],
            size: [5, 7],
            life: [0.1, 0.18],
            n: 3,
            cols: jj_g,
          }),
          a < e.range && jj_2j(p, 2.5, ["Pink Concrete", "Black Concrete"], !0),
          jj_1w(t, 45, 0.9, 1100),
          jj_14("cannonFire3", t, 1, 0.6),
          jj_14("hauntedHorrorImpact", t, 1, 0.9),
          jj_14("bassattack", p, 1, 0.5),
          jj_2d(t, 40)))
            jj_1m(f, [1, 0.6, 0.85, 0.4], 3);
        }
      });
    }
  },
  jj_8h = (j) => {
    var e = jjkMoves["Summon Rika"],
      t = jj_8e(j),
      r = api.getPosition(j),
      a = Math.floor(r[0] + 3 * t[0]),
      i = Math.floor(r[2] + 3 * t[2]),
      o = jj_31(a, i, Math.floor(r[1])),
      n =
        null === o
          ? [r[0] + 3 * t[0], r[1], r[2] + 3 * t[2]]
          : [a + 0.5, o + 1, i + 0.5],
      s = jj_2d(n, 30),
      _ = jj_2b(j);
    (jj_2t(j, 1500),
      jjkCutscenes &&
        (jj_6a(n, 1300, j),
        jj_25(j, 1800, !0),
        jj_28(j, 4.5, [0.12, 0.8 * Math.PI, 0], 0, 0, 0.4)),
      jj_2c(s, _, "Rika... come out.", 26),
      jj_14("horrorFright", n, 1, 0.8),
      jj_14("suspenseRiser", n, 1, 1.1));
    for (let e = 0; e <= 24; e += 2)
      jj_16(e, () => {
        (jj_z({
          tex: "drift",
          p1: [n[0] - 0.8, n[1], n[2] - 0.8],
          p2: [n[0] + 0.8, n[1] + 0.3, n[2] + 0.8],
          d1: [0, 1, 0],
          pow: [3, 8],
          size: [0.6, 1.2],
          life: [0.5, 0.9],
          n: 12,
          cols: jj_x,
        }),
          jj_z({
            tex: "glint",
            p1: [n[0], n[1] + 1.5, n[2]],
            pow: [2, 5],
            size: [0.15, 0.3],
            life: [0.4, 0.7],
            n: 6,
            cols: jj_x,
          }),
          12 === e &&
            jj_6d(j, 12, 4.5, 7, 0.12, 0.2, 0.8 * Math.PI, 1.2 * Math.PI, 0.5));
      });
    jj_16(24, () => {
      if (jj_18(j)) {
        for (var t in jjkShiki)
          jjkShiki[t].owner === j && jjkShiki[t].rika && jj_5u(jjkShiki[t]);
        var r = null;
        jjkSpawning = !0;
        try {
          r = api.attemptSpawnMob("Spirit Gorilla", n[0], n[1], n[2], {
            name: "Rika",
            playSoundOnSpawn: !1,
          });
        } catch (j) {}
        if (
          ((jjkSpawning = !1),
          jj_z({
            tex: "generic_2",
            p1: [n[0], n[1] + 2, n[2]],
            pow: [0, 0],
            size: [5, 7],
            life: [0.1, 0.18],
            n: 3,
            cols: jj_g,
          }),
          jj_2l([n[0], n[1] + 1, n[2]], 6, jj_x, 2),
          jj_1w(n, 30, 0.8, 700),
          jj_14("gorillaRoar1", n, 1, 0.7),
          jj_14("bassattack", n, 1, 0.6),
          null != r)
        ) {
          var a = null;
          try {
            a = api.getPlayerDbId(j);
          } catch (j) {}
          var i = (j, e) => {
            try {
              api.setMobSetting(r, j, e);
            } catch (j) {}
          };
          (i("name", "Rika"),
            i("maxHealth", e.hp),
            i("hostilityRadius", 0),
            i("onDeathItemDrops", []),
            i("walkingSpeedMultiplier", 1.5),
            i("runningSpeedMultiplier", 1.5),
            a && i("ownerDbId", a));
          try {
            api.setHealth(r, e.hp, null, !0);
          } catch (j) {}
          try {
            api.setLifeformScale(r, 1.8);
          } catch (j) {}
          (jjkModels &&
            (jj_6h(r, "HeadMesh", [
              "Box",
              {
                width: 0.62,
                height: 0.07,
                depth: 0.62,
                diffuseColor: [255, 90, 170],
                emissiveColor: [255, 70, 160],
              },
              [0, 0.05, 0],
            ]),
            jj_6h(r, "TorsoNode", [
              "ParticleEmitter",
              jj_6e(
                "drift",
                jj_x,
                8,
                [0.3, 0.6],
                0.9,
                1.4,
                [0.8, 1.2],
                [0.2, 0.6],
                1,
              ),
              [0, 0, 0],
            ])),
            (jjkShiki[r] = {
              id: r,
              owner: j,
              until: api.now() + e.time,
              biteAt: 0,
              far: 0,
              rika: !0,
              atk: {
                move: "Summon Rika",
                range: 3.4,
                cd: 1e3,
                item: "Pink Ceramic",
                cols: jj_x,
                snd: "gorillaRoar1",
                pitch: 1.1,
                kb: 12,
                speed: 15,
              },
            }),
            jj_2c(
              s,
              { name: "RIKA", color: "#f472b6", voice: "high-pitched" },
              "Yuuutaaa! Rika will protect you!",
              40,
            ),
            jj_4m([
              {
                str: api.getEntityName(j),
                style: { color: "#ffffff", fontWeight: "bold" },
              },
              {
                str: " summoned Rika, the Queen of Curses!",
                style: { color: "#f472b6", fontWeight: "bold" },
              },
            ]));
        }
      }
    });
  },
  jj_8i = (j) => {
    var e = jjkMoves["Rough Energy"];
    jj_2e(j, "Let's get this party started!", 20, 25);
    for (let t = 0; t < e.shots; t++)
      jj_16(3 * t, () => {
        if (jj_18(j) && api.isAlive(j)) {
          var r = jj_1p(j, 26, 1.1);
          if (r) {
            var a = jj_0(r.from, jj_2(r.dir, 1)),
              i = Math.max(0.5, r.dist - 1),
              o = t % 2 ? jj_k : jj_w;
            (jj_11(a, r.dir, i, o, 1.6),
              jj_z({
                tex: "generic_2",
                p1: r.end,
                pow: [0, 0],
                size: [1.2, 1.6],
                life: [0.08, 0.12],
                n: 2,
                cols: jj_g,
              }),
              jj_13(r.end, o, 12, [4, 9]),
              jj_14("zapAccent1", a, 0.8, 1.2 + 0.1 * t),
              r.target &&
                jj_1c(r.target, j) &&
                jj_1j(j, r.target, e.dmg, jj_2(r.dir, 5), e.item));
          }
        }
      });
  },
  jj_8j = (j) => {
    var e = jj_1p(j, 20, 1.4);
    return e && e.target ? null : "Aim at someone to trap them";
  },
  jj_8k = (j) => {
    var e = jjkMoves["Shutter Doors"],
      t = jj_1p(j, 20, 1.4);
    if (t && t.target) {
      var r = t.target,
        a = api.getPosition(r),
        i = Math.abs(t.dir[2]) >= Math.abs(t.dir[0]),
        o = i
          ? {
              width: 0.3,
              height: 3,
              depth: 2.4,
              diffuseColor: [170, 175, 185],
              texture: "Block of Iron",
              hideDist: 120,
            }
          : {
              width: 2.4,
              height: 3,
              depth: 0.3,
              diffuseColor: [170, 175, 185],
              texture: "Block of Iron",
              hideDist: 120,
            },
        n = (j, e) =>
          i
            ? [a[0] + j * e, a[1] + 1.5, a[2]]
            : [a[0], a[1] + 1.5, a[2] + j * e],
        s = jj_1y("Box", o, n(-1, 3.2), 24),
        _ = jj_1y("Box", o, n(1, 3.2), 24);
      (jj_2t(r, 600),
        jj_2e(j, "Shutter doors!", 20, 20),
        jj_14("rpgDoorOpen1", a, 1, 0.8));
      for (let j = 1; j <= 4; j++)
        jj_16(j, () => {
          var e = 3.2 - 0.7 * j;
          (jj_1z(s, n(-1, e)), jj_1z(_, n(1, e)));
        });
      (jj_16(5, () => {
        var t = [a[0], a[1] + 1, a[2]];
        (jj_z({
          tex: "generic_2",
          p1: t,
          pow: [0, 0],
          size: [2.4, 3.2],
          life: [0.08, 0.12],
          n: 2,
          cols: jj_g,
        }),
          jj_13(t, jj_k, 40, [6, 14]),
          jj_1w(t, 14, 0.7, 400),
          jj_14("metalDoorKnock", t, 1, 0.6),
          jj_14("rpgDoorClose2", t, 1, 0.7),
          jj_14("bassattack", t, 0.8, 1),
          jj_1c(r, j) &&
            (jj_1j(j, r, e.dmg, [0, 3, 0], e.item), jj_2x(r, 1e3)));
      }),
        jj_16(14, () => {
          (jj_20(s), jj_20(_));
        }));
    }
  },
  jj_8l = (j) => {
    var e = jjkMoves["Lucky Rush"],
      t = jj_8e(j);
    try {
      api.applyImpulse(j, 22 * t[0], 5, 22 * t[2]);
    } catch (j) {}
    var r = api.getPosition(j);
    (jj_14("bigDrumSwish1", r, 1, 1.1), jj_14("rpgHandleCoins2", r, 0.8, 1));
    var a = !1;
    for (let r = 1; r <= 8; r++)
      jj_16(r, () => {
        if (!a && jj_18(j)) {
          var r = jj_1b(j);
          jj_z({
            tex: "glint",
            p1: r,
            d1: jj_2(t, -1),
            pow: [2, 5],
            size: [0.15, 0.3],
            life: [0.2, 0.35],
            n: 6,
            cols: jj_k,
          });
          var i = jj_1d(j, jj_0(r, jj_2(t, 0.8)), 2.3);
          if (i.length) {
            a = !0;
            var o = i[0],
              n = jj_42(),
              s = 7 === n ? 3 : n >= 5 ? 1.5 : 1;
            (jj_1o(
              j,
              "",
              [
                {
                  str:
                    "ROLL: " +
                    n +
                    (7 === n ? "  JACKPOT HIT x3!" : n >= 5 ? "  x1.5" : ""),
                  style: {
                    color: 7 === n ? "#ffe066" : "#ffffff",
                    fontWeight: "900",
                  },
                },
              ],
              30,
            ),
              jj_5h(o.c, 7 === n ? jj_k : jj_w, 7 === n ? 2.2 : 1.3),
              7 === n &&
                (jj_2l(o.c, 4, jj_k, 2), jj_14("cashRegister", o.c, 1, 1)),
              jj_1w(o.c, 12, 7 === n ? 0.9 : 0.5, 350),
              jj_14("hit3", o.c, 1, 0.9),
              jj_1j(
                j,
                o.id,
                Math.round(e.dmg * s),
                [18 * t[0], 8, 18 * t[2]],
                e.item,
              ));
          }
        }
      });
  },
  jj_8m = (j) => {
    var e = jj_2y(j);
    e &&
      "Idle Death Gamble" === e.type &&
      "active" === e.phase &&
      !e.jackpot &&
      (e.luck = Math.min(0.6, (e.luck || jjkMoves[e.type].luck) + 0.04));
  },
  jj_8n = (j) => {
    if (jj_18(j)) {
      var e = jj_15(j),
        t = jjkMoves["Idle Death Gamble"];
      ((e.jackpotUntil = api.now() + t.jackpot),
        (e.ce = e.maxCe),
        (e.hudKey = ""),
        jj_8o(j));
      var r = jj_1b(j);
      (jj_z({
        tex: "generic_2",
        p1: r,
        pow: [0, 0],
        size: [4, 6],
        life: [0.1, 0.18],
        n: 3,
        cols: jj_k,
      }),
        jj_2l(r, 7, jj_k, 2),
        jj_13(r, jj_k, 60, [10, 22]),
        jj_14("cashRegister", r, 1, 1),
        jj_14("levelup", r, 1, 1),
        jj_14("exp_levelup", r, 1, 0.8),
        jj_2e(j, "JACKPOT! Now we're talking!", 24, 40),
        jj_4m([
          {
            str: api.getEntityName(j),
            style: { color: "#ffffff", fontWeight: "bold" },
          },
          {
            str: " hit the JACKPOT! Can't die for " + t.jackpot / 1e3 + "s",
            style: { color: "#ffe066", fontWeight: "bold" },
          },
        ]));
    }
  },
  jj_8o = (j, e) => {
    var t = 100;
    try {
      t = api.getClientOption(j, "maxHealth") || 100;
    } catch (j) {}
    try {
      (e || (api.isAlive(j) && api.getHealth(j) < t)) && api.setHealth(j, t);
    } catch (j) {}
  },
  jj_8p = (j, e, t) => {
    if (
      !((e.jackpotUntil || 0) <= t) &&
      (jjkTickN % 5 == 0 && (jj_8o(j), (e.ce = e.maxCe)), jjkTickN % 6 == 0)
    ) {
      var r = jj_1b(j);
      jj_z({
        tex: "glint",
        p1: [r[0] - 0.6, r[1] - 0.9, r[2] - 0.6],
        p2: [r[0] + 0.6, r[1] + 0.9, r[2] + 0.6],
        d1: [-0.1, 1, -0.1],
        d2: [0.1, 1, 0.1],
        pow: [1, 3],
        size: [0.12, 0.25],
        life: [0.4, 0.7],
        n: 8,
        cols: jj_k,
      });
    }
  },
  jj_8q = {
    Dismantle: jj_1q,
    Cleave: jj_1r,
    Fuga: jj_1t,
    "Reverse Cursed Technique": jj_1u,
    "Malevolent Shrine": (j) => jj_4l(j, "Malevolent Shrine"),
    Blue: jj_5j,
    Red: jj_5l,
    "Hollow Purple": jj_5o,
    Infinity: jj_5p,
    "Infinite Void": (j) => jj_4l(j, "Infinite Void"),
    "Chimera Shadow Garden": (j) => jj_4l(j, "Chimera Shadow Garden"),
    "Divergent Fist": jj_5q,
    "Manji Kick": jj_5r,
    "Black Flash": jj_5s,
    "Divine Dogs": jj_5v,
    Nue: jj_5z,
    "Max Elephant": jj_60,
    "Shadow Step": jj_62,
    "Boogie Woogie": jj_66,
    "Brother's Fist": jj_67,
    "Clap Barrage": jj_69,
    "Cursed Rush": jj_73,
    "Earthquake Slam": jj_74,
    Mahoraga: jj_77,
    "Summon Rika": jj_8h,
    Copy: jj_8b,
    "Cursed Speech": jj_8f,
    "Pure Love": jj_8g,
    "Authentic Mutual Love": (j) => jj_4l(j, "Authentic Mutual Love"),
    "Rough Energy": jj_8i,
    "Shutter Doors": jj_8k,
    "Lucky Rush": jj_8l,
    "Idle Death Gamble": (j) => jj_4l(j, "Idle Death Gamble"),
  },
  jj_8r = {
    "Malevolent Shrine": (j) => jj_34(j, "Malevolent Shrine"),
    "Infinite Void": (j) => jj_34(j, "Infinite Void"),
    "Chimera Shadow Garden": (j) => jj_34(j, "Chimera Shadow Garden"),
    "Clap Barrage": jj_68,
    "Cursed Rush": jj_72,
    Copy: jj_8a,
    "Shutter Doors": jj_8j,
    "Authentic Mutual Love": (j) => jj_34(j, "Authentic Mutual Love"),
    "Idle Death Gamble": (j) => jj_34(j, "Idle Death Gamble"),
  },
  jj_8s = (j, e) => {
    var t = jj_1b(e);
    (jj_z({
      tex: "generic_2",
      p1: t,
      pow: [0, 0],
      size: [3, 4],
      life: [0.06, 0.1],
      n: 2,
      cols: jj_g,
    }),
      jj_13(t, jj_f, 50, [12, 28], 1, [0.18, 0.4]),
      jj_13(t, jj_e, 50, [12, 28], 2, [0.14, 0.32]));
    for (var r = 0; r < 8; r++)
      jj_2m(t, jj_0(t, jj_2(jj_8(), jj_7(2.5, 4))), r % 2 ? jj_d : jj_g, 5);
    (jj_z({
      tex: "drift",
      p1: t,
      pow: [8, 10],
      size: [0.6, 1],
      life: [0.38, 0.42],
      n: 40,
      drag: 0,
      cols: jj_f,
      blend: 1,
    }),
      jj_12([t[0], t[1] - 0.8, t[2]], 4, jj_d, 14, "generic_2", [0.4, 0.8]));
    try {
      jj_2j(api.getPosition(e), 2.2, ["Black Concrete", "Red Concrete"], !1);
    } catch (j) {}
    if (
      (jj_14("headshot_11", t, 1, 0.7),
      jj_14("glass2", t, 0.8, 0.55),
      jj_14("bassattack", t, 1, 0.9),
      jj_14("hauntedHorrorImpact", t, 1, 1.2),
      jj_2t(j, 300),
      jj_2t(e, 300),
      jj_1m(j, [0, 0, 0, 0.85], 2),
      jj_16(2, () => jj_1m(j, [0.6, 0, 0, 0.35], 3)),
      jj_1m(e, [0, 0, 0, 0.6], 5),
      jj_2a(j, 0.35, 0, 800),
      jj_2a(e, -0.35, 0, 800),
      jj_16(5, () => {
        (jj_2a(j, 0, 350, 500), jj_2a(e, 0, 350, 500));
      }),
      jj_1v(j, 0.9, 450),
      jj_1v(e, 1, 500),
      jj_1w(t, 14, 0.35, 300),
      jj_18(j))
    ) {
      try {
        api.sendHitmarker(j, !0, null);
      } catch (j) {}
      jj_2c([j], jj_2b(j), "Black Flash!", 25);
    }
    jj_1o(
      j,
      [{ str: "BLACK FLASH", style: { color: "#ff1f1f", fontWeight: "900" } }],
      "",
      30,
    );
  },
  jj_8t = (j, e, t) => {
    if (j === e || !(t > 0)) return t;
    var r = jj_15(j),
      a = api.now();
    r.bfUntil && a > r.bfUntil && ((r.bfNext = !1), (r.bfUntil = 0));
    var i =
      r.tech && void 0 !== jjkTechniques[r.tech].blackFlash
        ? jjkTechniques[r.tech].blackFlash
        : jjkBlackFlashChance;
    if (((r.zoneUntil || 0) > a && (i *= 2), !r.bfNext && Math.random() >= i))
      return t;
    try {
      if (jj_4(jj_1(api.getPosition(j), api.getPosition(e))) > 5.5) return t;
    } catch (j) {
      return t;
    }
    return (
      (r.bfNext = !1),
      (r.bfUntil = 0),
      (r.zoneUntil = a + 1e4),
      (r.ce = Math.min(r.maxCe, r.ce + 25)),
      (r.hudKey = ""),
      jj_8s(j, e),
      Math.round(2.5 * t)
    );
  },
  jj_8u = (j) => j.glow || (j.glow = jj_y(j.color)),
  jj_8v = (j, e) => {
    var t = jjkTechniques[e.tech],
      r = api.getPosition(j);
    (jj_z({
      tex: "drift",
      p1: [r[0] - 0.4, r[1], r[2] - 0.4],
      p2: [r[0] + 0.4, r[1] + 0.2, r[2] + 0.4],
      d1: [-0.1, 1, -0.1],
      d2: [0.1, 1, 0.1],
      pow: [0.6, 1.2],
      size: [0.25, 0.45],
      life: [0.8, 1.3],
      n: 3,
      cols: "Sukuna" === e.tech ? jj_l : jj_r,
      blend: 1,
    }),
      jj_z({
        tex: "critical_hit",
        p1: [r[0] - 0.4, r[1], r[2] - 0.4],
        p2: [r[0] + 0.4, r[1] + 1.6, r[2] + 0.4],
        d1: [-0.1, 1, -0.1],
        d2: [0.1, 1, 0.1],
        pow: [0.3, 0.8],
        size: [0.05, 0.1],
        life: [0.5, 0.9],
        n: 2,
        cols: jj_8u(t),
      }));
  },
  jj_8w = {
    READY: "#7dff9a",
    "LOW CE": "#c77dff",
    BURNT: "#ffa94d",
    OPENING: "#ff3b3b",
    CLOSING: "#ff3b3b",
  },
  jj_8x = (j, e) => {
    for (
      var t = jjkTechniques[e.tech],
        r = api.now(),
        a = Math.floor(e.ce),
        i = Math.round((10 * e.ce) / e.maxCe),
        o = "",
        n = 0;
      n < 10;
      n++
    )
      o += n < i ? "■" : "□";
    var s = Math.max(0, (e.burnout || 0) - r),
      _ = jj_2y(j),
      l = a + "|" + Math.ceil(s / 1e3) + "|",
      c = [
        { str: t.title + "\n", style: { color: t.color, fontWeight: "900" } },
        {
          str: "CE " + o + " " + a + "\n",
          style: { color: "#c77dff", fontWeight: "bold" },
        },
      ],
      p = jj_1g(e.pts),
      f = jjkGrades[p];
    ((l += p + "|" + e.pts + "|" + e.fingers + "|"),
      c.push({
        str: f.name + "  ·  " + (e.pts || 0) + " pts\n",
        style: { color: f.color, fontWeight: "bold" },
      }));
    var d = 100;
    try {
      d = api.getClientOption(j, "maxHealth") || 100;
    } catch (j) {}
    ((l += d + "|"),
      c.push({
        str:
          "Fingers " +
          (e.fingers || 0) +
          "/" +
          jjkMaxFingers +
          "  ·  Power +" +
          Math.round(100 * (jj_1i(j) - 1)) +
          "%\n",
        style: { color: "#ff6b6b", fontWeight: "bold" },
      }),
      c.push({
        str: "Max Health " + d + "\n",
        style: { color: "#ff8fa3", fontWeight: "bold" },
      }),
      e.armorSet &&
        jjkSets[e.armorSet] &&
        (c.push({
          str: e.armorSet + " Set\n",
          style: { color: jjkSets[e.armorSet].color, fontWeight: "bold" },
        }),
        (l += e.armorSet + "|")),
      s > 0 &&
        c.push({
          str: "BURNOUT " + Math.ceil(s / 1e3) + "s\n",
          style: { color: "#ffa94d", fontWeight: "900" },
        }));
    var h = [];
    for (var u of ((e.infUntil || 0) > r &&
      h.push("INFINITY " + Math.ceil((e.infUntil - r) / 1e3) + "s"),
    (e.jackpotUntil || 0) > r &&
      h.push("JACKPOT " + Math.ceil((e.jackpotUntil - r) / 1e3) + "s"),
    e.copied &&
      jjkMoves[e.copied] &&
      h.push(
        "COPIED: " +
          (jjkMoves[e.copied].title || e.copied).replace(
            "Domain Expansion: ",
            "",
          ),
      ),
    _ &&
      "Idle Death Gamble" === _.type &&
      "active" === _.phase &&
      !_.jackpot &&
      h.push(
        "ODDS " + Math.round(100 * (_.luck || jjkMoves[_.type].luck)) + "%",
      ),
    e.bfNext && h.push("BLACK FLASH READY"),
    (e.zoneUntil || 0) > r &&
      h.push("IN THE ZONE " + Math.ceil((e.zoneUntil - r) / 1e3) + "s"),
    (e.stunUntil || 0) > r && h.push("STUNNED"),
    jj_6b(j) && h.push("CUTSCENE"),
    jj_2z(j) && h.push("CLICK FAST!"),
    h.length &&
      (c.push({
        str: h.join("  ·  ") + "\n",
        style: { color: "#bfe9ff", fontWeight: "900" },
      }),
      (l += h.join("|"))),
    t.moves)) {
      var g = jjkMoves[u],
        m = Math.max(0, (e.cd[u] || 0) - r),
        v =
          m > 0
            ? Math.ceil(m / 1e3) + "s"
            : s > 0
              ? "BURNT"
              : e.ce >= g.cost
                ? "READY"
                : "LOW CE";
      (g.domain &&
        _ &&
        (v = _.clash
          ? "CLASH"
          : "active" === _.phase
            ? "ACTIVE " + Math.max(0, Math.ceil((_.endAt - r) / 1e3)) + "s"
            : "intro" === _.phase
              ? "OPENING"
              : "CLOSING"),
        (l += v + "|"),
        c.push({ str: g.hud + "  ", style: { color: "#f2f2f2" } }),
        c.push({
          str: v + "\n",
          style: {
            color:
              jj_8w[v] || (0 === v.indexOf("ACTIVE") ? "#ff3b3b" : "#ff8a8a"),
            fontWeight: "bold",
          },
        }));
    }
    if (l !== e.hudKey) {
      e.hudKey = l;
      try {
        api.setClientOption(j, "RightInfoText", c);
      } catch (j) {}
    }
  },
  jj_8y = (j) => ({
    tech: j.tech || null,
    fingers: j.fingers || 0,
    pts: j.pts || 0,
  }),
  jj_8z = (j) => {
    var e = jjkMoves[j],
      t = jjkArmorPierce ? " armor-piercing" : "",
      r = e.cd / 1e3 + "s cooldown";
    return e.domain
      ? (e.info
          ? e.info + " (" + e.time / 1e3 + "s)"
          : jj_1e(e.dmg) +
            t +
            " damage per hit, " +
            e.hits +
            " hits a second for " +
            e.time / 1e3 +
            "s") +
          "\n" +
          e.cost +
          " Cursed Energy, " +
          e.burnout / 1e3 +
          "s burnout after, " +
          r
      : e.info
        ? e.info + "\n" + e.cost + " Cursed Energy, " + r
        : (e.dmg ? jj_1e(e.dmg) + t + " damage, " : "") +
          (e.heal ? "+" + e.heal + " health, " : "") +
          e.cost +
          " Cursed Energy, " +
          r;
  },
  jj_90 = (j, e) => {
    var t = jjkMoves[j],
      r = {
        customDisplayName: t.title || j,
        customDescription: t.desc + "\n" + jj_8z(j) + "\nRight-click to use",
      };
    return (e && (r.customAttributes = { jjk: jj_8y(e) }), r);
  },
  jj_91 = (j) => {
    if (!j || !j.attributes || !j.attributes.customDisplayName) return null;
    var e = j.attributes.customDisplayName;
    for (var t in jjkMoves)
      if ((jjkMoves[t].title || t) === e && j.name === jjkMoves[t].item)
        return t;
    return null;
  },
  jj_92 = (j) => null !== jj_91(j),
  jj_93 = (j) => {
    for (var e = [], t = 0; t < 46; t++) {
      var r = null;
      try {
        r = api.getItemSlot(j, t);
      } catch (j) {
        break;
      }
      jj_92(r) && e.push(t);
    }
    return e;
  },
  jj_94 = (j) => {
    var e = jj_93(j);
    for (var t of e)
      try {
        api.setItemSlot(j, t, "Air");
      } catch (j) {}
    return e.length;
  },
  jj_95 = (j) => {
    var e = jj_15(j);
    if (e.tech)
      for (var t of (jj_94(j), jjkTechniques[e.tech].moves))
        api.giveItem(j, jjkMoves[t].item, 1, jj_90(t, e));
  },
  jj_96 = (j) => {
    var e = jj_15(j);
    if (e.tech) {
      for (var t = jjkTechniques[e.tech].moves, r = {}, a = 0; a < 46; a++) {
        var i = null;
        try {
          i = api.getItemSlot(j, a);
        } catch (j) {
          break;
        }
        var o = jj_91(i);
        if (o)
          if (r[o] || t.indexOf(o) < 0)
            try {
              api.setItemSlot(j, a, "Air");
            } catch (j) {}
          else {
            r[o] = !0;
            try {
              api.setItemSlot(j, a, i.name, 1, jj_90(o, e));
            } catch (j) {}
          }
      }
      for (var n of t)
        r[n] || api.giveItem(j, jjkMoves[n].item, 1, jj_90(n, e));
    }
  },
  jj_97 = (j, e) => {
    var t = jjkGrades[jj_1g(jjk[j] ? jjk[j].pts : 0)];
    try {
      api.setTargetedPlayerSettingForEveryone(
        j,
        "nameTagInfo",
        e
          ? {
              content: [
                { str: api.getEntityName(j), style: { color: "#ffffff" } },
              ],
              subtitle: [
                { str: e.sub + "  ·  ", style: { color: e.color } },
                { str: t.name, style: { color: t.color } },
              ],
              subtitleBackgroundColor: "#1a0000",
            }
          : null,
        !0,
      );
    } catch (j) {}
  },
  jj_98 = {
    name: { displayName: "Name", sortPriority: 0 },
    jjkGrade: { displayName: "Grade", sortPriority: 1 },
    jjkPts: { displayName: "Exorcised", sortPriority: 3 },
    jjkFingers: { displayName: "Fingers", sortPriority: 2 },
  },
  jj_99 = (j) => {
    try {
      api.setClientOption(j, "lobbyLeaderboardInfo", jj_98);
    } catch (j) {}
  },
  jj_9a = (j) => {
    var e = jj_15(j);
    try {
      api.setTargetedPlayerSettingForEveryone(
        j,
        "lobbyLeaderboardValues",
        {
          jjkGrade: jjkGrades[jj_1g(e.pts)].name,
          jjkPts: e.pts || 0,
          jjkFingers: e.fingers || 0,
        },
        !0,
      );
    } catch (j) {}
  },
  jj_9b = (j) => {
    var e = null;
    try {
      e = api.getPlayerDbId(j);
    } catch (j) {}
    return e ? "db" + e : "id" + j;
  },
  jj_9c = (j) => {
    var e = jj_15(j);
    jjkSaves[jj_9b(j)] = jj_8y(e);
    try {
      api.setPlayerDbValue(j, "jjkSave", JSON.stringify(jj_8y(e)));
    } catch (j) {}
    var t = !1;
    try {
      t = api.isAlive(j);
    } catch (j) {}
    (e.tech && !e.reviveAt && t && jj_96(j), jj_9a(j), (e.hudKey = ""));
  },
  jj_9d = (j) => {
    for (var e = 0; e < 46; e++) {
      var t = null;
      try {
        t = api.getItemSlot(j, e);
      } catch (j) {
        break;
      }
      if (
        jj_92(t) &&
        t.attributes.customAttributes &&
        t.attributes.customAttributes.jjk
      )
        return t.attributes.customAttributes.jjk;
    }
    return null;
  },
  jj_9e = (j) => {
    var e = jj_15(j),
      t = jj_9d(j),
      r = jjkSaves[jj_9b(j)];
    try {
      var a = api.getPlayerDbValue(j, "jjkSave"),
        i = "string" == typeof a ? JSON.parse(a) : null;
      i &&
        "object" == typeof i &&
        (t
          ? (i.pts || 0) + 1e3 * (i.fingers || 0) >
              (t.pts || 0) + 1e3 * (t.fingers || 0) &&
            (t = { tech: t.tech || i.tech, fingers: i.fingers, pts: i.pts })
          : (t = i));
    } catch (j) {}
    if (t || r) {
      var o = (t && t.tech) || (r && r.tech) || null;
      if (
        ((e.fingers = Math.min(
          jjkMaxFingers,
          Math.max((t && t.fingers) || 0, (r && r.fingers) || 0),
        )),
        (e.pts = Math.max((t && t.pts) || 0, (r && r.pts) || 0)),
        (e.maxCe = jj_1h(e)),
        (e.ce = e.maxCe),
        o && jjkTechniques[o])
      ) {
        var n = jjkTechniques[o];
        ((e.tech = o),
          (e.maxCe = jj_1h(e)),
          (e.ce = e.maxCe),
          jj_96(j),
          jj_97(j, n));
        try {
          api.updateShopItemForPlayer(j, jjkCategory, o, {
            isSelected: !0,
            buyButtonText: "Active",
          });
        } catch (j) {}
        (jj_1k(
          j,
          "Welcome back, " +
            n.title +
            " (" +
            jjkGrades[jj_1g(e.pts)].name +
            ")",
          n.color,
        ),
          jj_6j(j));
      }
      jjkSaves[jj_9b(j)] = jj_8y(e);
    }
    (jj_9a(j), jj_6p(j));
  },
  jj_9f = (j, e) => {
    var t = api.getPosition(j),
      r = [t[0] - 0.5, t[1], t[2] - 0.5],
      a = [t[0] + 0.5, t[1] + 0.3, t[2] + 0.5],
      i = jj_8u(e);
    (jj_z({
      tex: "generic_2",
      p1: r,
      p2: a,
      d1: [-0.2, 1, -0.2],
      d2: [0.2, 1, 0.2],
      pow: [8, 16],
      size: [0.4, 0.9],
      life: [0.6, 1.1],
      n: 40,
      drag: 0.2,
      cols: i,
    }),
      jj_z({
        tex: "drift",
        p1: r,
        p2: a,
        d1: [-0.2, 1, -0.2],
        d2: [0.2, 1, 0.2],
        pow: [6, 12],
        size: [0.6, 1.2],
        life: [0.8, 1.4],
        n: 30,
        drag: 0.2,
        cols: jj_f,
        blend: 1,
      }),
      jj_12([t[0], t[1] + 0.2, t[2]], 4, i, 12),
      jj_13([t[0], t[1] + 1, t[2]], i, 40, [6, 14]),
      jj_14("bassattack", t, 0.9, 0.5),
      jj_14("exp_levelup", t, 0.7, 0.6));
    var o = [
      parseInt(e.color.slice(1, 3), 16) / 255,
      parseInt(e.color.slice(3, 5), 16) / 255,
      parseInt(e.color.slice(5, 7), 16) / 255,
    ];
    (jj_1m(j, [0.6 * o[0], 0.6 * o[1], 0.6 * o[2], 0.25], 6),
      jj_1o(
        j,
        [{ str: e.title, style: { color: e.color, fontWeight: "900" } }],
        [{ str: e.sub, style: { color: "#ffffff", fontWeight: "bold" } }],
        50,
      ));
  },
  jj_9g = (j, e) => {
    var t = jjkTechniques[e],
      r = jj_15(j);
    if (r.tech !== e)
      if (api.getInventoryFreeSlotCount(j) + jj_93(j).length < t.moves.length)
        api.sendOverShopInfo(
          j,
          "Free up " + t.moves.length + " inventory slots first",
        );
      else {
        if (r.tech)
          try {
            api.resetShopItemForPlayer(j, jjkCategory, r.tech);
          } catch (j) {}
        ((r.tech = e),
          (r.maxCe = jj_1h(r)),
          (r.ce = r.maxCe),
          (r.cd = {}),
          (r.hudKey = ""),
          (r.reviveAt = 0),
          jj_95(j),
          jj_97(j, t),
          jj_6j(j),
          jj_9f(j, t),
          jj_9c(j));
        try {
          api.updateShopItemForPlayer(j, jjkCategory, e, {
            isSelected: !0,
            buyButtonText: "Active",
          });
        } catch (j) {}
        api.sendOverShopInfo(j, "You are now " + t.title + "!");
      }
    else api.sendOverShopInfo(j, "You are already " + t.title);
  },
  jj_9h = (j) => {
    var e = jj_15(j);
    if (e.tech) {
      try {
        api.resetShopItemForPlayer(j, jjkCategory, e.tech);
      } catch (j) {}
      ((e.tech = null),
        (e.maxCe = jj_1h(e)),
        (e.ce = Math.min(e.ce, e.maxCe)),
        (e.copied = null),
        (e.reviveAt = 0),
        jj_94(j),
        jj_97(j, null),
        jj_6i(j),
        jj_9c(j));
      try {
        api.setClientOptionToDefault(j, "RightInfoText");
      } catch (j) {}
      var t = api.getPosition(j);
      (jj_z({
        tex: "drift",
        p1: [t[0], t[1] + 1, t[2]],
        pow: [1, 3],
        size: [0.4, 0.8],
        life: [0.5, 0.9],
        n: 20,
        cols: jj_j,
        blend: 1,
      }),
        api.sendOverShopInfo(j, "Technique removed"));
    } else api.sendOverShopInfo(j, "You don't have a technique");
  },
  jj_9i = (j, e) => {
    var t = jj_15(j),
      r = jjkMoves[e];
    if (t.tech && !(jjkTechniques[t.tech].moves.indexOf(e) < 0)) {
      var a = api.now();
      if (!jj_2z(j))
        if ((t.stunUntil || 0) > a) jj_1k(j, "You can't move!", "#bfe9ff");
        else if (!jj_6b(j) || r.domain) {
          var i = (t.cd[e] || 0) - a;
          if (i > 0)
            jj_1k(j, e + " ready in " + (i / 1e3).toFixed(1) + "s", "#ff9b9b");
          else {
            var o = (t.burnout || 0) - a;
            if (o > 0) {
              jj_1k(
                j,
                "BURNOUT! Your technique is back in " +
                  (o / 1e3).toFixed(1) +
                  "s",
                "#ffa94d",
              );
              try {
                api.playSound(j, "beep", 0.4, 0.5);
              } catch (j) {}
            } else {
              if ("Copy" === e && !t.copied) return jj_89(j);
              var n = jj_8c(t, e),
                s = jj_8d(t, e);
              if (t.ce < n) {
                jj_1k(
                  j,
                  "Not enough Cursed Energy (" + n + " needed)",
                  "#c77dff",
                );
                try {
                  api.playSound(j, "beep", 0.4, 0.6);
                } catch (j) {}
              } else {
                var _ = jj_2y(j);
                if (
                  "Shadow Step" === e &&
                  _ &&
                  "Chimera Shadow Garden" === _.type &&
                  "active" === _.phase
                ) {
                  try {
                    jj_8q[e](j);
                  } catch (j) {
                    api.log("JJK " + e + " error: " + j);
                  }
                  return (
                    (t.moveUses = (t.moveUses || 0) + 1),
                    void jj_87(j, e)
                  );
                }
                var l = jj_8r[e] ? jj_8r[e](j) : null;
                if (l) {
                  jj_1k(j, l, "#ff9b9b");
                  try {
                    api.playSound(j, "beep", 0.4, 0.6);
                  } catch (j) {}
                } else {
                  ((t.ce -= n), (t.cd[e] = a + s), (t.hudKey = ""));
                  try {
                    api.initiateMiddleScreenBar(j, s);
                  } catch (j) {}
                  try {
                    jj_8q[e](j);
                  } catch (j) {
                    api.log("JJK " + e + " error: " + j);
                  }
                  ((t.moveUses = (t.moveUses || 0) + 1), jj_87(j, e));
                }
              }
            }
          }
        } else jj_1k(j, "Wait for the cutscene to end", "#bfe9ff");
    }
  },
  jj_9j = () => {
    (jjkTickN++, jj_17(), jj_4j(), jj_5a());
    var j = api.now();
    if (
      (jj_2w(j),
      jj_5n(j, !1),
      jj_5x(j),
      jj_27(j),
      jj_21(j, !1),
      jj_6c(j),
      jj_81(j),
      jjkTickN % 20 == 0)
    )
      for (var e of api.getPlayerIds())
        if ((jj_6p(e), "Heavenly Restriction" === jj_6m(e)))
          try {
            api.applyEffect(e, "Speed", 3e3, { inbuiltLevel: 2 });
          } catch (j) {}
    for (var t of api.getPlayerIds()) {
      var r = jjk[t];
      if (r && r.tech) {
        if (jjkTickN % 6 == 0 && (r.infUntil || 0) > j) {
          var a = jj_1b(t);
          jj_z({
            tex: "glint",
            p1: [a[0] - 0.7, a[1] - 0.9, a[2] - 0.7],
            p2: [a[0] + 0.7, a[1] + 0.9, a[2] + 0.7],
            pow: [0, 0.3],
            size: [0.08, 0.18],
            life: [0.4, 0.7],
            n: 4,
            cols: jj_p,
          });
        }
        r.ce = Math.min(
          r.maxCe,
          r.ce + (jjkRegenPerSec + 0.5 * jj_1g(r.pts)) / 20,
        );
        var i = api.isAlive(t);
        (r.reviveAt &&
          j >= r.reviveAt &&
          i &&
          ((r.reviveAt = 0), (r.ce = r.maxCe), jj_95(t), jj_6j(t)),
          jjkTickN % 12 == 0 && r.ce >= 25 && i && jj_8v(t, r),
          i && jj_8p(t, r, j),
          jjkTickN % 5 == 0 && jj_8x(t, r));
      }
    }
  },
  jj_9k = (j) => {
    if ((jj_15(j), jjkPvP))
      try {
        api.setEveryoneSettingForPlayer(j, "canAttack", !0, !0);
      } catch (j) {}
    (jj_99(j),
      jj_9e(j),
      jj_7d(j),
      api.sendMessage(j, [
        { str: "[JJK] ", style: { color: "#ff3b3b", fontWeight: "bold" } },
        {
          str: "Welcome to " + jjkModName + "! (updated frequently) ",
          style: { color: "#ffd36b", fontWeight: "bold" },
        },
        {
          str: "Type /jjk to pick a sorcerer, /guide for help, /tutorial to learn how to play",
          style: { color: "#ffffff" },
        },
      ]),
      jj_82(j),
      jj_83(j));
  },
  jj_9l = {
    4: "Grade 4",
    3: "Grade 3",
    2: "Grade 2",
    1: "Grade 1",
    special: "Special Grade",
    s: "Special Grade",
  },
  jj_9m = (j, e) => {
    var t = String(e).trim().split(/\s+/),
      r = t[0].toLowerCase(),
      a = (t[1] || "").toLowerCase();
    if ("grade" === r) {
      var i = jj_15(j),
        o = jj_1g(i.pts),
        n = jjkGrades[o],
        s = jjkGrades[o + 1];
      return (
        api.sendMessage(j, [
          { str: "[JJK] ", style: { color: "#ff3b3b", fontWeight: "bold" } },
          {
            str: n.name + " Sorcerer",
            style: { color: n.color, fontWeight: "bold" },
          },
          {
            str:
              "  ·  " +
              (i.pts || 0) +
              " pts" +
              (s
                ? " (" + (s.pts - (i.pts || 0)) + " more for " + s.name + ")"
                : "") +
              "  ·  Fingers " +
              (i.fingers || 0) +
              "/" +
              jjkMaxFingers +
              "  ·  Power +" +
              Math.round(100 * (jj_1i(j) - 1)) +
              "%  ·  Max Health " +
              jj_6o(j),
            style: { color: "#ffffff" },
          },
        ]),
        !0
      );
    }
    if ("curses" === r && jj_19(j)) {
      jjkCursesOn = "on" === a || ("off" !== a && !jjkCursesOn);
      var _ = jjkCursesOn ? 0 : jj_5c();
      return (
        jj_7u(),
        jj_1k(
          j,
          "Cursed Spirits " + (jjkCursesOn ? "ON" : "OFF (" + _ + ") removed)"),
          "#c084fc",
        ),
        !0
      );
    }
    if ("summon" === r && jj_19(j)) {
      var l = jj_9l[a] || "Grade 4",
        c = jj_5d(j, l);
      return (
        jj_1k(
          j,
          null === c ? "Could not summon here" : "Summoned a " + l + " Curse",
          "#c084fc",
        ),
        !0
      );
    }
    if ("finger" === r && jj_19(j))
      return (
        api.giveItem(j, jjkFingerItem, 1, jj_4p()),
        jj_1k(j, "You got Sukuna's Finger", "#ff3b3b"),
        !0
      );
    if ("jjk" === e) return (api.openShop(j, !1, jjkCategory), !0);
    if ("guide" === e) return (api.openShop(j, !1, jj_7k), !0);
    if ("tutorial" === r)
      return (
        "stop" === a || "skip" === a || "end" === a
          ? jj_80(j, !1) ||
            jj_1k(
              j,
              "No tutorial running. Type /tutorial to start one",
              "#ffd36b",
            )
          : jj_7z(j),
        !0
      );
    if ("armory" === e) return (api.openShop(j, !1, jj_79), !0);
    if ("admin" === e)
      return jj_7a(j)
        ? (jj_7d(j, !0), api.openShop(j, !1, jj_78), !0)
        : (jj_1k(j, "Only admins can open the Admin Panel", "#ff9b9b"), !0);
    if ("slots" === e && jj_7a(j)) {
      for (var p = [], f = 0; f <= 60; f++) {
        var d = null;
        try {
          d = api.getItemSlot(j, f);
        } catch (j) {
          continue;
        }
        d && d.name && p.push(f + "=" + d.name);
      }
      return (
        api.sendMessage(j, "[JJK] Slots: " + (p.join(", ") || "empty")),
        !0
      );
    }
    if ("jjkfull" === e && jj_19(j)) {
      var h = jj_15(j);
      return (
        (h.ce = h.maxCe),
        (h.cd = {}),
        (h.burnout = 0),
        (h.hudKey = ""),
        (h.stunUntil = 0),
        jj_2y(j) || jj_2v(j),
        jj_1k(j, "Cursed Energy full, cooldowns reset", "#c77dff"),
        !0
      );
    }
    if ("jjkclear" === e && jj_19(j)) {
      var u = 0;
      for (var g of jjkDomains.slice()) ("done" !== g.phase && u++, jj_4g(g));
      for (var m in ((jjkDomains = []),
      jj_5n(api.now(), !0),
      jj_21(api.now(), !0),
      jjkShiki))
        jj_5u(jjkShiki[m]);
      for (var v in jjkCams) jj_26(jjkCams[v].id);
      return (
        jj_1k(j, u + " domain(s) removed, all blocks put back", "#ff9b9b"),
        !0
      );
    }
    return "blackflash" === e && jj_19(j)
      ? ((jj_15(j).bfNext = !0),
        jj_1k(j, "Your next close hit is a Black Flash", "#ff3b3b"),
        !0)
      : null;
  },
  jj_9n = (j) => {
    if (jj_4b(j)) return "preventAction";
    if (jj_4w(j)) return "preventAction";
    var e = jj_6u(api.getHeldItem(j));
    if (e) return (jj_71(j, e), "preventAction");
    var t = jjk[j];
    if (!t || !t.tech) return null;
    var r = api.getHeldItem(j),
      a = jj_91(r);
    if (!a) return null;
    var i = api.getSelectedInventorySlotI(j);
    return (
      api.setItemSlot(j, i, r.name, 1, r.attributes),
      jj_9i(j, a),
      "preventAction"
    );
  };
api.configureShopCategory(jjkCategory, {
  customTitle: "Sorcerers",
  description: "Choose your cursed technique",
  sortPriority: 200,
});
var jj_9o = 100;
for (var jjkName in jjkTechniques) {
  var jjkT = jjkTechniques[jjkName];
  (api.createShopItem(jjkCategory, jjkName, {
    image: jjkT.image,
    customTitle: [
      { str: jjkT.title, style: { color: jjkT.color, fontWeight: "900" } },
    ],
    description: jjkT.blurb,
    buyButtonText: "Become " + jjkName,
    sortPriority: jj_9o,
  }),
    jj_9o--);
}
for (var jjkP of (jj_7i(),
jj_7u(),
api.createShopItem(jjkCategory, "remove", {
  image: "Milk Potion",
  customTitle: "Remove Technique",
  description: "Go back to being a normal player",
  buyButtonText: "Remove",
  sortPriority: 0,
}),
api.getPlayerIds())) {
  if ((jj_15(jjkP), jjkPvP))
    try {
      api.setEveryoneSettingForPlayer(jjkP, "canAttack", !0, !0);
    } catch (j) {}
  jj_99(jjkP);
  try {
    jj_9e(jjkP);
  } catch (j) {
    api.log("JJK restore error: " + j);
  }
  try {
    jj_7d(jjkP);
  } catch (j) {
    api.log("JJK admin error: " + j);
  }
}
var jj_9p = (j) =>
    "function" != typeof j ? null : void 0 !== j.jjkOld ? j.jjkOld : j,
  jj_9q = (j, e) => {
    if (j)
      try {
        return j.apply(null, e);
      } catch (j) {
        api.log("Callback error: " + j);
      }
  },
  jj_9r = jj_9p("undefined" == typeof tick ? null : tick);
((tick = (j) => {
  (jj_9q(jj_9r, [j]), jj_9j());
}),
  (tick.jjkOld = jj_9r));
var jj_9s = jj_9p("undefined" == typeof onPlayerJoin ? null : onPlayerJoin);
((onPlayerJoin = (j, e) => {
  (jj_9q(jj_9s, [j, e]), jj_9k(j));
}),
  (onPlayerJoin.jjkOld = jj_9s));
var jj_9t = jj_9p("undefined" == typeof onPlayerLeave ? null : onPlayerLeave);
((onPlayerLeave = (j, e) => {
  for (var t of (jj_9q(jj_9t, [j, e]), jjkDomains.slice()))
    (t.clash && t.clash.by === j && !e && jj_4d(t, !1),
      (e || t.caster === j) && jj_4g(t));
  for (var r in ((jjkDomains = jjkDomains.filter((j) => "done" !== j.phase)),
  e && (jj_5n(api.now(), !0), jj_21(api.now(), !0)),
  delete jjkCams[j],
  jjkShiki))
    (e || jjkShiki[r].owner === j) && jj_5u(jjkShiki[r]);
  (delete jjkFrozen[j], delete jjkLocked[j], delete jjk[j]);
}),
  (onPlayerLeave.jjkOld = jj_9t));
var jj_9u = jj_9p("undefined" == typeof playerCommand ? null : playerCommand);
((playerCommand = (j, e) => {
  var t = jj_9m(j, e);
  if (null !== t) return t;
  var r = jj_9q(jj_9u, [j, e]);
  return void 0 !== r && r;
}),
  (playerCommand.jjkOld = jj_9u));
var jj_9v = jj_9p(
  "undefined" == typeof onPlayerBoughtShopItem ? null : onPlayerBoughtShopItem,
);
((onPlayerBoughtShopItem = (j, e, t, r, a) =>
  e === jj_78
    ? jj_7h(j, t, a)
    : e === jj_79
      ? jj_7j(j, t)
      : e === jj_7k
        ? jj_7w(j, t)
        : e !== jjkCategory
          ? jj_9q(jj_9v, [j, e, t, r, a])
          : void ("remove" === t ? jj_9h(j) : jjkTechniques[t] && jj_9g(j, t))),
  (onPlayerBoughtShopItem.jjkOld = jj_9v));
var jj_9w = jj_9p(
  "undefined" == typeof onPlayerAttemptAltAction
    ? null
    : onPlayerAttemptAltAction,
);
((onPlayerAttemptAltAction = (j, e, t, r, a, i) =>
  jj_9n(j) || jj_9q(jj_9w, [j, e, t, r, a, i])),
  (onPlayerAttemptAltAction.jjkOld = jj_9w));
var jj_9x = jj_9p(
  "undefined" == typeof onPlayerDropItem ? null : onPlayerDropItem,
);
((onPlayerDropItem = (j, e, t, r, a, i, o) => {
  var n = null;
  try {
    n = api.getItemSlot(j, o);
  } catch (j) {}
  return jj_92(n) ? "preventDrop" : jj_9q(jj_9x, [j, e, t, r, a, i, o]);
}),
  (onPlayerDropItem.jjkOld = jj_9x));
var jj_9y = jj_9p(
  "undefined" == typeof onPlayerChangeBlock ? null : onPlayerChangeBlock,
);
((onPlayerChangeBlock = (j, e, t, r, a, i, o, n, s) =>
  void 0 !== jjkDomainCells[e + "|" + t + "|" + r] ||
  ("Air" !== i && jj_92(api.getHeldItem(j)))
    ? "preventChange"
    : jj_9q(jj_9y, [j, e, t, r, a, i, o, n, s])),
  (onPlayerChangeBlock.jjkOld = jj_9y));
var jj_9z = jj_9p(
  "undefined" == typeof onWorldChangeBlock ? null : onWorldChangeBlock,
);
((onWorldChangeBlock = (j, e, t, r, a, i, o) =>
  void 0 !== jjkDomainCells[j + "|" + e + "|" + t]
    ? "preventChange"
    : jj_9q(jj_9z, [j, e, t, r, a, i, o])),
  (onWorldChangeBlock.jjkOld = jj_9z));
var jj_a0 = jj_9p(
  "undefined" == typeof onPlayerDamagingOtherPlayer
    ? null
    : onPlayerDamagingOtherPlayer,
);
((onPlayerDamagingOtherPlayer = (j, e, t, r, a, i) => {
  var o = jj_9q(jj_a0, [j, e, t, r, a, i]);
  if ("preventDamage" === o || jjkAbilityHit) return o;
  if (jjk[j] && (jjk[j].stunUntil || 0) > api.now()) return "preventDamage";
  if (jj_6b(j) || jj_6b(e)) return "preventDamage";
  var n = jj_6u(api.getHeldItem(j));
  if (jj_5e(e) && (!n || "spear" !== n.id)) {
    jj_5f(e);
    try {
      var s = jj_5(jj_1(api.getPosition(j), api.getPosition(e)));
      api.applyImpulse(j, 6 * s[0], 2, 6 * s[2]);
    } catch (j) {}
    return "preventDamage";
  }
  var _ = jj_15(e);
  ((_.lastHurtBy = j), (_.lastHurtAt = api.now()));
  var l = jj_15(j);
  ((l.lastTarget = e), (l.lastTargetAt = api.now()));
  var c = "number" == typeof o ? o : t,
    p = jj_8t(j, e, jj_70(j, e, c));
  return (p = jj_6t(e, j, p, !1)) <= 0
    ? "preventDamage"
    : (jj_8m(j), p !== c ? p : o);
}),
  (onPlayerDamagingOtherPlayer.jjkOld = jj_a0));
var jj_a1 = jj_9p(
  "undefined" == typeof onPlayerDamagingMob ? null : onPlayerDamagingMob,
);
((onPlayerDamagingMob = (j, e, t, r, a) => {
  if (jjkShiki[e] && jjkShiki[e].owner === j) return "preventDamage";
  if (jj_6b(j) || jj_6b(e)) return "preventDamage";
  jj_5b(j, e);
  var i = jj_15(j);
  ((i.lastTarget = e), (i.lastTargetAt = api.now()));
  var o = jj_9q(jj_a1, [j, e, t, r, a]);
  if ("preventDamage" === o || jjkAbilityHit) return o;
  var n = "number" == typeof o ? o : t,
    s = jj_8t(j, e, jj_70(j, e, n));
  if (jjkShiki[e] && jjkShiki[e].maho) {
    var _ = r ? jj_75(j, r) : "Fists";
    s = Math.max(1, Math.round(s * jj_76(e, _, _)));
  }
  return (jj_8m(j), s !== n ? s : o);
}),
  (onPlayerDamagingMob.jjkOld = jj_a1));
var jj_a2 = jj_9p(
  "undefined" == typeof onAttemptKillPlayer ? null : onAttemptKillPlayer,
);
((onAttemptKillPlayer = (j, e) => {
  var t = jjk[j];
  return t && (t.jackpotUntil || 0) > api.now()
    ? (jj_8o(j, !0), "preventDeath")
    : (t && t.tech && (jj_94(j), (t.reviveAt = api.now() + 1e3)),
      jj_9q(jj_a2, [j, e]));
}),
  (onAttemptKillPlayer.jjkOld = jj_a2));
var jj_a3 = jj_9p(
  "undefined" == typeof onPlayerKilledMob ? null : onPlayerKilledMob,
);
((onPlayerKilledMob = (j, e, t, r) => {
  var a = jj_9q(jj_a3, [j, e, t, r]);
  if (jjkSpirits[e])
    try {
      jj_53(j, e);
    } catch (j) {
      api.log("JJK exorcise error: " + j);
    }
  return a;
}),
  (onPlayerKilledMob.jjkOld = jj_a3));
var jj_a4 = jj_9p(
  "undefined" == typeof onMobDamagingPlayer ? null : onMobDamagingPlayer,
);
((onMobDamagingPlayer = (j, e, t, r) => {
  var a = jj_9q(jj_a4, [j, e, t, r]);
  if ("preventDamage" === a) return a;
  if (jjkShiki[j] && jjkShiki[j].owner === e) return "preventDamage";
  if (jjkFrozen[j] && 0 === jjkFrozen[j].v) return "preventDamage";
  if (jj_6b(e) || jj_6b(j)) return "preventDamage";
  if (jj_5e(e)) return (jj_5f(e), "preventDamage");
  var i = jj_15(e);
  ((i.lastHurtBy = j), (i.lastHurtAt = api.now()));
  var o = "number" == typeof a ? a : t,
    n = jj_6t(e, j, o, !!jjkSpirits[j]);
  return n <= 0 ? "preventDamage" : n !== o ? n : a;
}),
  (onMobDamagingPlayer.jjkOld = jj_a4));
var jj_a5 = jj_9p("undefined" == typeof onMobDespawned ? null : onMobDespawned);
((onMobDespawned = (j) => (
  delete jjkSpirits[j],
  delete jjkShiki[j],
  delete jjkFrozen[j],
  jj_9q(jj_a5, [j])
)),
  (onMobDespawned.jjkOld = jj_a5));
var jj_a6 = jj_9p(
  "undefined" == typeof onWorldAttemptSpawnMob ? null : onWorldAttemptSpawnMob,
);
((onWorldAttemptSpawnMob = (j, e, t, r) => {
  if (!jjkSpawning) return jj_9q(jj_a6, [j, e, t, r]);
}),
  (onWorldAttemptSpawnMob.jjkOld = jj_a6));
var jj_a7 = jj_9p("undefined" == typeof onPlayerClick ? null : onPlayerClick);
((onPlayerClick = (j, e) => {
  if (!jj_4b(j) && !jj_4w(j)) return jj_9q(jj_a7, [j, e]);
}),
  (onPlayerClick.jjkOld = jj_a7));
var jj_a8 = jj_9p(
  "undefined" == typeof onPlayerPickedUpItem ? null : onPlayerPickedUpItem,
);
((onPlayerPickedUpItem = (j, e, t) => {
  var r = jj_9q(jj_a8, [j, e, t]);
  if (e === jjkFingerItem && jj_4r(j)) {
    jj_1k(
      j,
      "You have Sukuna's Finger! Hold it and click to eat it",
      "#ff3b3b",
    );
    try {
      api.playSound(j, "bassattack", 0.6, 0.6);
    } catch (j) {}
  }
  return r;
}),
  (onPlayerPickedUpItem.jjkOld = jj_a8));
