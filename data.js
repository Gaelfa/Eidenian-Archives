// ONE list holds every character. Each character is a { ... } block followed by a comma.
// "originTags" are short place names used by the Origin filter.
// "id" is used in the URL (character.html?id=iltheanneh): lowercase, no spaces.
// "allyIds" lists the ids of connected characters; the Relationship Web draws its lines from this.
// Lists of things (magic, allies) go inside ONE pair of quotes, separated by commas.
const characters = [
  {
    id: "iltheanneh",
    allyIds: ["deianeira", "xaran", "iradune", "einar-flamehair", "naivara", "tenor-beauchare", "prince-thrandian"],
    name: "Iltheanneh Starfell",
    portrait: "character_imgs/Iltheanneh_Starfell.png",
    keywords: ["fae", "starfell", "celestial", "starlight", "watchers", "healing", "leader"],
    traits: {
      Age: "Infinite",
      Species: "Starfell Fae",
      Role: "Falls from space; embarks on a multi-world journey",
      Origins: "Realm of the Watchers (Highest Celestial Court)"
    },
    originTags: ["Starlight Realm", "Realm of the Watchers"],
    magic: "Starlight, Healing, Divine Magic",
    spiritGuide: {
      name: "The High Illuminary, Ilestera",
      bio: "Iltheanneh's sister watches over her from the Celestial realm, finding ways to communicate with Iltheanneh once she falls from their heavens into the land of the Fae."
    },
    bio: [
      "Standing in her garden courtyard, lightyears from the galaxy system below, she watches the stars twinkle around her, taking in the beauty of her dominion. Walking over to the well of life, a large white, marble well, water trickling water down into the galaxy below. This water is no ordinary liquid, however. It's essence is the water of life, it is divine. Iltheanneh takes a step closer, watching the water fall down, the mist spraying around her. She smiles as she takes a deep breath, taking in her gratitude to be the watcher of this galaxy.",
      "Her foot slipped on the spraying water, causing her to fall forward. She lost her grip on the railing around the well and down she went. As she falls, multiple dimensions witness the falling star. Some of the witnesses share a prophetic vision and thus begins the journey to Eiden and all of its counterparts."
    ],
    details: {
      Allies: "Deianeira, Xaran, Iradune Bronsthorne, Einar Flamehair, Naivara Urilyn, Tenor Beauchare, Prince Thrandian, Wizard Byzantine, her handmaidens, her sister Ilestera, her parents The Diviners",
      Weaknesses: ""
    },
    outfits: [
      { label: "Battle", image: "" },
      { label: "Casual", image: "" }
    ]
  },

  {
    id: "deianeira",
    allyIds: ["iltheanneh", "xaran", "iradune", "einar-flamehair", "naivara", "tenor-beauchare", "prince-thrandian"],
    name: "Deianeira",
    portrait: "",
    keywords: ["amazon", "amazonian", "priestess", "high priestess", "storm", "storm magic", "healing"],
    traits: {
      Age: "33 (lifespan: ~750 years)",
      Species: "Amazonian Demi-Goddess",
      Role: "Guardian of the walking glass, a highly magical artifact. High Priestess with divine weaponry.",
      Origins: "Themyscira - Amazonian Isles"
    },
    originTags: ["Themyscira", "Eiden"],
    magic: "Storm magic, Water type, Healing",
    spiritGuide: {
      name: "Her matriarchal ancestors, The geek God Zues",
      bio: ""
    },
    bio: [
      "Positioned at the window of her temple, she witnesses a falling star. As she watches it fall, she is struck by a violent premonition of she can only describe as <i> the end of all things.</i> SHe knows then, that she must seek it out, she must find the star and follow the destiny laid out before her.",
      "She takes off within the hour."
    ],
    details: {
      Allies: "Iltheanneh, Xaran, Irandune Bronsthorne, Einar Flamehair, Naivara Urilyn, Tenor Beauchare, Prince Thrandian",
      Weaknesses: ""
    },
    outfits: [
      { label: "Battle", image: "" },
      { label: "Casual", image: "" }
    ]
  },

  {
    id: "xaran",
    allyIds: ["iltheanneh", "deianeira", "iradune", "einar-flamehair", "naivara", "tenor-beauchare", "prince-thrandian"],
    name: "Xaran",
    portrait: "",
    keywords: ["human", "ranger", "bounty hunter", "sniper", "mercenary", "rouge", "hunter"],
    traits: {
      Age: "31",
      Species: "Human",
      Role: "A ranger in the highlands, a hunter of magnificent beasts and creatures.",
      Origins: "Unknown, he is the bastard son of the king of Kehl'Daron"
    },
    originTags: ["Unknown", "Eiden"],
    magic: "None",
    bio: [
      "A human who fell in love with Iltheanneh. Bastard brother to Prince Thrandian, born of a human mother, a commoner.",
      "He is scouring the mountainside for beasts when he is suddenly ambushed and attacked by one. While battling, he witnesses a star falling from the heavens. Its light startles the beast, causing it to run off. After Xaran collects himself, he takes his journey toward the falling starlight."
    ],
    details: {
      Skills: "Hand to hand combat, master gunslinger/sniper, swordsman",
      Allies: "Iltheanneh, Deianiera, Iradune Bronsthorne, Einer Flamehair, Naivara Urilyn, Tenor Beauchare, Prince Thrandian",
      Weaknesses: ""
    },
    outfits: [
      { label: "Battle", image: "" },
      { label: "Casual", image: "" }
    ]
  },

  {
    id: "iradune",
    allyIds: ["iltheanneh", "deianeira", "xaran", "einar-flamehair", "naivara", "tenor-beauchare", "prince-thrandian"],
    name: "Iradune Bronsthorne",
    portrait: "",
    keywords: ["dwarven", "dwarf", "amatheysia", "bard", "thane(prince)", "brons forge", "ashkali", "ashkali people"],
    traits: {
      Age: "24 (lifespan: ~500 years)",
      Species: "Dwarf",
      Role: "The last Thane of the Bronze Mountains, an heir to the Brons Forge. He spends his free time singing, and performing as a bard.",
      Origins: "Amathysia, raised by the Ashkali people."
    },
    originTags: ["Amathysia", "Eiden"],
    magic: "Serpent summoner, Familial/blood binding, Bloodbound to a creature he can control",
    spiritGuide: {
      name: "Brons'gaelean, Pheonix",
      bio: ""
    },
    bio: [
      "Iradune is the last of his bloodline alive. His bloodline has been fused with magical creatures for eons. However, over the milenia they have all died out. Leaving him, not even coronated to King, he sits as the Last Thane of his family's empire. As a child he wanders down his ancestral mountains, and encounters a group of outcasts. Performers. Niavara, one of the other children, invites him to stay for dinner, not yet knowing he was all alone.",
      "After being raised by his adoptive family, he continues to trek back and forth between mountains and countryside, spending time learning new things. While doing his rounds of patrol to the Forge, Iradune spends his time singing the old songs of his people, and ones he creates as response to theirs. He longs to hear his family again, to hear them joining in. He feels lost and alone, a boredom begins to stir in his veins. He happened to be patrolling past one of the many grandiose windows carved into the mountainside, when he witnesses Iltheanneh's starlight falling from the sky. He watches and realizes it is closer than it appeared. Above him, a ridge sits high on one of the mountains, it was headed there. Creatures of the void lived all over the continents, lurking in the shadows. He decides then, maybe this is the adventure hes been seeking."
    ],
    details: {
      Allies: "Iltheanneh, Deianeira, Xaran, Einar Flamehair, Naivara Urilyn, Tenor Beauchare, Prince Thrandian",
      Weaknesses: ""
    },
    outfits: [
      { label: "Battle", image: "" },
      { label: "Casual", image: "" }
    ]
  },

  {
    id: "einar-flamehair",
    allyIds: ["iltheanneh", "deianeira", "xaran", "iradune", "naivara", "tenor-beauchare", "prince-thrandian"],
    name: "Einar Flamehair",
    portrait: "",
    keywords: ["human", "shifter", "barbarian", "warrior", "the red wolf", "mountains", "eastern mountains", "frosted mountains", "shifting"],
    traits: {
      Age: "36",
      Species: "Human",
      Role: "He is of a barbaric nature, he shifts into a massive red wolf beast, so long as he dons his robed pelt. He fights, tracks, and transports various artifacts, discreetly.",
      Origins: "Eastern Frosted Mountains"
    },
    originTags: ["Eastern Frosted Mountains", "Eiden"],
    magic: "Shifting, Extreme strength, Heightened senses",
    bio: [
      "Upon the eve of his 26th birthday, Einar's entire village was pillaged and ransacked by an unknown force. His family is that of a Wise Woman and an Elder elect. While their home is destroyed, he finds his mom, dying in her bed. She whispers to him, to find the star, it holds the key to their peoples future. She says nothing else as her breath escapes one last time. His future...He realizes then that he is the last of his bloodline.",
      "He leaves his estate and doesn't turn back. His mission now lies ahead of him, revenge. He sets forth toward Amatheysia in search of something, or someone. He did not yet know. Meeting a few of the other travelers along the way, his path turns cold and dark as he looks for ways to avenge his bloodline and he will stop at nothing, to get what he wants."
    ],
    details: {
      Allies: "Iltheanneh, Deianeira, Xaran, Iradune Bronsthorne, Niavara Urilyna, Tenor Beauchare, Prince Thrandian",
      Weaknesses: ""
    },
    outfits: [
      { label: "Battle", image: "" },
      { label: "Casual", image: "" }
    ]
  },

  {
    id: "naivara",
    allyIds: ["iltheanneh", "deianeira", "xaran", "iradune", "einar-flamehair", "prince-thrandian"],
    name: "Niavara Urilyn",
    portrait: "",
    keywords: ["human", "witch", "visionary", "ashkali", "ashkali people", "Amathysia", "biochemical", "premonitions"],
    traits: {
      Age: "28",
      Species: "Human",
      Role: "Ancestral visionary. A channeler and psychic enchantress. Her ancestors send her messages and guidance through visions and dreams. Her people view her as a Seer, a Prophet.",
      Origins: "Amathysia. Daughter of the Mystic ELric, the leader of the Ashkali people, a nomadic tribe."
    },
    originTags: ["Amathysia", "Eiden"],
    magic: "Biochemical, Reality Disotrtion, Phermone manipulation, Psychic",
    spiritGuide: {
      name: "Her ancestors",
      bio: ""
    },
    bio: [
      "The princess of her people, so far displaced from the true origins of their people. Their homeland. She is the future elected ruler of Amathysia.",
      "It's Amathysia's annual festival of lights, Niavara is working the festival with some friends. She is giving a palm reading for a random party-goer as commotion starts to stir up around her. She looks over her shoulder to see what is going on. She witness the falling star and is immediately pulled into a dreamscape. She is in space, above the planets, she stands on nothingness as she takes in her galaxy beneath her. She looks toward an invisible horizon and sees the star, so bright. Fallig above her, as it passes down beside her, she can make out a body. A figure of a woman, it's irridescent in the light that was surrounding it. Is this what stars really were? She mused to herself. As Niavara enters back into reality, she becomes well aware that she is meant to meet this woman, this ever bright star. She goes to her family and seeks out advice. SHe decides to leave the following morning, heading East toward the Frosted Mountains where she watched the star crash into its ridges."
    ],
    details: {
      Allies: "Iltheanneh, Deianeira, Iradune, Xaran, Prince Thrandian, Einar",
      Weaknesses: ""
    },
    outfits: [
      { label: "Battle", image: "" },
      { label: "Casual", image: "" }
    ]
  },

  {
    id: "tenor-beauchare",
    allyIds: ["iltheanneh", "deianeira", "xaran", "iradune", "einar-flamehair", "naivara", "prince-thrandian"],
    name: "Tenor Beauchare",
    portrait: "",
    keywords: ["human", "witch", "cleric", "paladin", "amathysia", "ancestral", "crossbow", "fury wings", "divine feminine"],
    traits: {
      Age: "29",
      Species: "Human",
      Role: "Blessed by a divine being, Xereseline, the Thorn Queen, a dark, seelie. By blood she is a witch. Temple Mother, houses the unhoused and feeds the hungry, she runs a temple and heals those she is able.",
      Origins: "Amathysia, an orphan raised by the townsfolk around her, as well as by the Ashkali tribe. She used the inheritance she recieved upon her parents assassination to renovate an old temple to help those in need. She lives there herself."
    },
    originTags: ["Amathysia", "Eiden"],
    magic: "Ancestral witch, Blessed blood, Healing, Divine weaponry",
    bio: [
      "As a child her parents were brutally assassinated during a political coup. As her town cared for her, she formed a close bond with Iradune and Niavara.",
      "As a protection for herself she became aquainted well with weaponry. Crossbows were her thing, once blessed by The Holy Amethyst. A divine femine spirit, Tenor has devoted her life to. Her crossbows were imbued with a holy power. A holy flame. Her fury wings another gift from the ultimate Mother. As the sun sets beneath the horizon, her and her mother superior were walking through their temples gardens. They witness Iltheanneh falling from above. Iltheanneh's light beams of the pond the two are strolling past. It illuminates Tenor, the mother gasping as Tenor is lifted, levitated into the air, flames burst from her body and her screams of agony echo far beyond the garden walls. When Tenor is released, her body remains illuminated. Her mother superior urges her to seek out Niavara and 'find the woman of starlight.' She joins Niavara to the Mountains, in search of Iltheanneh."
    ],
    details: {
      Allies: "Iltheanneh, Deianeira, Xaran, Iradune, Einar, Niavara, Prince Thrandian",
      Weaknesses: ""
    },
    outfits: [
      { label: "Battle", image: "" },
      { label: "Casual", image: "" }
    ]
  },

  {
    id: "prince-thrandian",
    allyIds: ["iltheanneh", "deianeira", "xaran", "iradune", "einar-flamehair", "naivara", "tenor-beauchare"],
    name: "Thrandian Fiore",
    portrait: "",
    keywords: ["fae", "elf", "fairy", "prince", "emperor of Khel'daron", "emperor", "khel'daron"],
    traits: {
      Age: "767 (lifespan ~10,000+ )",
      Species: "Elf",
      Role: "He is the prince of Khel'Daron, a future emperor tasked with finding the fallen star and securing his throne, a mission he was taught since birth.",
      Origins: "Khel'Daron"
    },
    originTags: ["Khel'Daron", "Eiden"],
    magic: "None, Superior senses, Extreme strength, Heightened agility",
    bio: [
      "Burdened by an unseen void soldier, he spends his life preparing to battle. He fights against the darkness in every aspect of his life in Khel'Daron. He witnesses the falling star, and the prophecy of his life unfolds before him. Now marks the moment he must follow his destiny, whether he is ready or not.",
      "He gathers what he can and heads south toward Amathysia. Toward the 6 other travelers, and the one they all seek, Iltheanneh Starfell."
    ],
    details: {
      Allies: "Iltheanneh, Deianeira, Xaran, Iradune, Einar, Niavara, Tenor",
      Weaknesses: ""
    },
    outfits: [
      { label: "Battle", image: "" },
      { label: "Casual", image: "" }
    ]
  }
];

  {
    id: "gaelin",
    allyIds: ["Iltheanneh", "deianeira", "xaran", "iradune", "einar-flamehair", "naivara", "tenor-beauchare"],
    name: "Gaelin Moralos",
    portrait: "",
    keywords: ["god", "primevil witch", "primevil", "witch", "prince", "future god", "euclid", "euclidean", "gaia"],
    traits: {
      Age: "614 (lifespan: ~20,000+ )",
      Species: "Half god, half primevil witch",
      Role: "He is an escaped criminal, he resettles in a new dimension, on a different planet. He is the keeper of death and he collects souls and guides them into an infinite bliss.",
      Origins: "Euclid XVII"
    },
    originTags: ["Euclid XVII", "Eiden"],
    magic: "creation magic, the ability to manipulate electrons and shape matter at will. He possesses the powers of Gaia, the Mother Witch of Eiden, and the order and destruction of his father, Idolech. The creator of Euclid MXVII, a remade planet 1,017 times over.",
    bio: [
     ""
    ],
    details: {
      Allies: "Iltheanneh, Deianeira, Xaran, Iradune, Einar, Niavara, Tenor",
      Weaknesses: ""
    },
    outfits: [
      { label: "Battle", image: "" },
      { label: "Casual", image: "" }
    ]
  }
];















// ---- Safety net: fills in anything left blank so one empty field can't break the site ----
const PLACEHOLDER = "data:image/svg+xml;utf8," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 300"><rect width="200" height="300" fill="#0c121e"/>' +
  '<text x="100" y="155" text-anchor="middle" fill="#a4b3c6" font-size="14" font-family="serif">Image coming soon</text></svg>');

characters.forEach(c => {
  c.fullName = c.fullName || c.name;
  c.portrait = c.portrait || PLACEHOLDER;
  c.keywords = c.keywords || [];
  c.originTags = c.originTags || [];
  c.magic = c.magic || "None";
  c.details = c.details || {};
  c.bio = c.bio || [];
  c.outfits = (c.outfits || []).map(o => ({ label: (o.label || "").trim(), image: o.image || PLACEHOLDER }));
});
