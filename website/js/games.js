const games = [
    // Escape room games
    {
      id: "prince",
      title: "Prince of Persia: The Dagger of Time",
      type: "escape",
      platform: "Ubisoft",
      difficulty: "hard",
      image: "../fotos/new_fotos/princeOfPersia.jpg",
      trailer: "../videos/princeOfPersia.mp4",
      sliders: { avontuur: 8, actie: 9, puzzelen: 7 },
      info: {
        spelers: "2 of 4",
        speeltijd: 60,
        leeftijd: "12+",
        verhaal: "Jullie worden opgeroepen door Keileena om de kwade magiër te stoppen met de Dagger of Time."
      }
    },
    {
      id: "huxley",
      title: "Huxley",
      type: "escape",
      platform: "Ubisoft",
      difficulty: "medium",
      image: "../fotos/new_fotos/huxley.jpeg",
      trailer: "../videos/huxley.mp4",
      sliders: { avontuur: 7, actie: 8, puzzelen: 6 },
      info: {
        spelers: "2-4",
        speeltijd: 60,
        leeftijd: "12+",
        verhaal: "Het jaar is 3007. De mensheid is dood, jullie zijn de enige overlevenden. Help Huxley en draai de apocalypse terug."
      }
    },
    {
      id: "sigma",
      title: "Mission Sigma",
      type: "escape",
      platform: "Arvi",
      difficulty: "easy",
      image: "../fotos/new_fotos/missionSigma.jpg",
      trailer: "../videos/missionSigma.mp4",
      sliders: { avontuur: 7, actie: 7, puzzelen: 5 },
      info: {
        spelers: "2-6",
        speeltijd: 60,
        leeftijd: "13+",
        verhaal: "Jullie zijn elite soldaten die op een geheime missie zijn gestuurd om een bom te ontmantelen."
      }
    },
    {
      id: "christmas",
      title: "Christmas Escape",
      type: "escape",
      platform: "Arvi",
      difficulty: "easy",
      image: "../fotos/new_fotos/christmas.jpg",
      trailer: "../videos/christmas.mp4",
      sliders: { avontuur: 6, actie: 6, puzzelen: 4 },
      info: {
        spelers: "2-6",
        speeltijd: 60,
        leeftijd: "10+",
        verhaal: "Kerstmis is in gevaar! De kerstman is in een sneeuwstorm terechtgekomen. Het is aan jullie om de kerstman te redden."
      }
    },
    {
      id: "medusa",
      title: "Beyond Medusa's Gate",
      type: "escape",
      platform: "Ubisoft",
      difficulty: "medium",
      image: "../fotos/new_fotos/beyondMedusaGate.jpg",
      trailer: "../videos/medusa.mp4",
      sliders: { avontuur: 7, actie: 8, puzzelen: 7 },
      info: {
        spelers: "2 of 4",
        speeltijd: 60,
        leeftijd: "12+",
        verhaal: "Vind jullie weg uit de Aegean-grot waar het legendarische schip van de Argonauts ligt."
      }
    },
    {
      id: "prison",
      title: "The Prison",
      type: "escape",
      platform: "Arvi",
      difficulty: "hard",
      image: "../fotos/new_fotos/thePrison.jpg",
      trailer: "../videos/prison.mp4",
      sliders: { avontuur: 7, actie: 7, puzzelen: 4 },
      info: {
        spelers: "2-6",
        speeltijd: 60,
        leeftijd: "13+",
        verhaal: "Jullie zijn onterecht in de gevangenis gezet. Werk samen om te ontsnappen en de echte dader te vinden."
      }
    },
    {
      id: "cyberpunk",
      title: "Cyberpunk",
      type: "escape",
      platform: "Arvi",
      difficulty: "hard",
      image: "../fotos/new_fotos/cyberpunk.webp",
      trailer: "../videos/cyberpunk.mp4",
      sliders: { avontuur: 8, actie: 9, puzzelen: 7 },
      info: {
        spelers: "2-6",
        speeltijd: 60,
        leeftijd: "10+",
        verhaal: "Plan een overval om belangrijke data te stelen in de toekomst."
      }
    },
    {
      id: "sanctum",
      title: "Sanctum",
      type: "escape",
      platform: "Arvi",
      difficulty: "hard",
      image: "../fotos/new_fotos/sanctum.jpg",
      trailer: "../videos/sanctum.mp4",
      sliders: { avontuur: 7, actie: 8, puzzelen: 6 },
      info: {
        spelers: "2-6",
        speeltijd: 60,
        leeftijd: "16+",
        verhaal: "Red je vriend in het verlaten huis escape room. Vind het mysterie en red je vriend in de wereld van H.P. Lovecraft."
      }
    },
    {
      id: "jungle",
      title: "Jungle Quest",
      type: "escape",
      platform: "Arvi",
      difficulty: "easy",
      image: "../fotos/new_fotos/jungleQuest.jpg",
      trailer: "../videos/jungleQuest.mp4",
      sliders: { avontuur: 9, actie: 7, puzzelen: 3 },
      info: {
        spelers: "2-6",
        speeltijd: 60,
        leeftijd: "10+",
        verhaal: "Ontsnap uit de jungle escape room. Ontdek de geheimen van de jungle en vind de uitgang."
      }
    },
    {
      id: "survival",
      title: "Survival",
      type: "escape",
      platform: "Arvi",
      difficulty: "medium",
      image: "../fotos/new_fotos/survival.png",
      trailer: "../videos/survival.mp4",
      sliders: { avontuur: 4, actie: 8, puzzelen: 2 },
      info: {
        spelers: "2-6",
        speeltijd: 60,
        leeftijd: "10+",
        verhaal: "Overleef op een onbewoond eiland na een vliegtuigongeluk."
      }
    },
    {
      id: "alice",
      title: "Alice",
      type: "escape",
      platform: "Arvi",
      difficulty: "medium",
      image: "../fotos/new_fotos/alice.jpg",
      trailer: "../videos/alice.mp4",
      sliders: { avontuur: 9, actie: 10, puzzelen: 5 },
      info: {
        spelers: "2-6",
        speeltijd: 60,
        leeftijd: "13+",
        verhaal: "Stop de Hartenkoningin in de wonderlijke wereld van Alice in Wonderland."
      }
    },
    {
      id: "chernobyl",
      title: "Chernobyl",
      type: "escape",
      platform: "Arvi",
      difficulty: "medium",
      image: "../fotos/new_fotos/chernobyl.jpg",
      trailer: "../videos/chernobyl.mp4",
      sliders: { avontuur: 7, actie: 7, puzzelen: 4 },
      info: {
        spelers: "2-6",
        speeltijd: 60,
        leeftijd: "13+",
        verhaal: "Stop het ongeluk van Chernobyl door puzzels op te lossen."
      }
    },
    {
      id: "hofCursedSouls",
      title: "House of Fear: Cursed Souls",
      type: "escape",
      platform: "Arvi",
      difficulty: "medium",
      image: "../fotos/new_fotos/HOFcursedSouls.jpg",
      trailer: "../videos/hofCursedSouls.mp4",
      sliders: { avontuur: 5, actie: 7, puzzelen: 4 },
      info: {
        spelers: "2-4",
        speeltijd: 60,
        leeftijd: "16+",
        verhaal: "Ontdek het geheim van het huis en los het mysterie op."
      }
    },
    {
      id: "hofCallOfBlood",
      title: "House of Fear: Call of Blood",
      type: "escape",
      platform: "Arvi",
      difficulty: "medium",
      image: "../fotos/new_fotos/HOFcallOfBlood.jpg",
      trailer: "../videos/hofCallOfBlood.mp4",
      sliders: { avontuur: 10, actie: 10, puzzelen: 10 },
      info: {
        spelers: "2-4",
        speeltijd: 60,
        leeftijd: "16+",
        verhaal: "Red de kinderen van de psychiatrische afdeling en los het mysterie op."
      }
    },
    {
      id: "escapePyramid",
      title: "Escape the Lost Pyramid",
      type: "escape",
      platform: "Ubisoft",
      difficulty: "easy",
      image: "../fotos/new_fotos/escapeTheLostPyramid.png",
      trailer: "../videos/lostPyramid.mp4",
      sliders: { avontuur: 6, actie: 8, puzzelen: 4 },
      info: {
        spelers: "2 of 4",
        speeltijd: 60,
        leeftijd: "10+",
        verhaal: "Vind de weg uit de pyramide van Nebka."
      }
    },
    {
      id: "notreDame",
      title: "Save Notre Dame on Fire",
      type: "escape",
      platform: "Ubisoft",
      difficulty: "medium",
      image: "../fotos/new_fotos/notreDame.jpg",
      trailer: "../videos/notreDame.mp4",
      sliders: { avontuur: 10, actie: 7, puzzelen: 6 },
      info: {
        spelers: "2 of 4",
        speeltijd: 60,
        leeftijd: "12+",
        verhaal: "Red de juwelen van de Notre Dame en ontsnap de vlammen."
      }
    },
  

 // Multiplayer games
 
    {
      id: "archer",
      title: "Archer",
      type: "multiplayer",
      category: "Pijl-Boog",
      image: "../fotos/multiplayerImages/archer.png",
      trailer: "../fotos/multiplayerVideos/Multiplayer_VR_Game_Archer_Trailer_ARVI_VR.mp4",
      info: {
        spelers: "2+",
        speeltijd: 30,
        leeftijd: "12+",
        verhaal: "Co-op boogschutter in VR. Overleef golven van monsters samen met realistische boogmechanica."
      }
    },
    {
      id: "arviarena",
      title: "ArviArena",
      type: "multiplayer",
      category: "Shooter",
      image: "../fotos/multiplayerImages/arviArena.jpg",
      trailer: "../fotos/multiplayerVideos/Arvi_VR_Arena_Trailer_Futurist_Games_Virtual_Reality.mp4",
      info: {
        spelers: "2+",
        speeltijd: 20,
        leeftijd: "12+",
        verhaal: "Co-op shooter in VR. Strijd tegen andere teams in een arena. Speel tegen andere spelers of AI."
      }
    },
    {
      id: "chefs",
      title: "Clash of Chefs",
      type: "multiplayer",
      category: "Koken",
      image: "../fotos/multiplayerImages/chefs.jpg",
      trailer: "../fotos/multiplayerVideos/clash_of_chefs.mp4",
      info: {
        spelers: "2+",
        speeltijd: 20,
        leeftijd: "10+",
        verhaal: "Co-op kookspel in VR. Werk samen om de beste gerechten te maken."
      }
    },
    {
      id: "smashPoint",
      title: "Smash Point",
      type: "multiplayer",
      category: "Arcade",
      image: "../fotos/multiplayerImages/smashPoint.jpg",
      trailer: "../fotos/multiplayerVideos/Smash_Point_Trailer_ARVI_VR.mp4",
      info: {
        spelers: "2+",
        speeltijd: 15,
        leeftijd: "12+",
        verhaal: "Co-op shooter game in VR. Speel tegen andere spelers en kies uit 14 verschillende karakters."
      }
    },
    {
      id: "elvenAssassin",
      title: "Elven Assassin",
      type: "multiplayer",
      category: "Pijl-Boog",
      image: "../fotos/multiplayerImages/elvenAssassin.jpg",
      trailer: "../fotos/multiplayerVideos/Elven_Assassin_Oculus_Quest_Rift.mp4",
      info: {
        spelers: "2+",
        speeltijd: 30,
        leeftijd: "12+",
        verhaal: "Co-op boogschutter in VR. Overleef golven van monsters samen met realistische boogmechanica."
      }
    },
    {
      id: "locoDojo",
      title: "Loco Dojo",
      type: "multiplayer",
      category: "Arcade",
      image: "../fotos/multiplayerImages/locoDojo.webp",
      trailer: "../fotos/multiplayerVideos/Loco_Dojo_Official_Trailer_Oculus_Rift_Oculus_Touch.mp4",
      info: {
        spelers: "2+",
        speeltijd: 20,
        leeftijd: "10+",
        verhaal: "Co-op party game in VR. Speel tegen anderen spelers in mini-games."
      }
    },
    {
      id: "plushRush",
      title: "Plush Rush",
      type: "multiplayer",
      category: "Shooter",
      image: "../fotos/multiplayerImages/plushRush.jpg",
      trailer: "../fotos/multiplayerVideos/Plush_Rush_Release_Trailer_VRilliant.mp4",
      info: {
        spelers: "2+",
        speeltijd: 20,
        leeftijd: "10+",
        verhaal: "Werk samen tegen speelgoed en bescherm de snoepjes."
      }
    },
    {
      id: "rhythmatic",
      title: "Rhythmatic",
      type: "multiplayer",
      category: "Arcade",
      image: "../fotos/multiplayerImages/rhythmatic.jpg",
      trailer: "../fotos/multiplayerVideos/Rhythmatic_2_Release_Trailer_Blackwall_Lab.mp4",
      info: {
        spelers: "2+",
        speeltijd: 15,
        leeftijd: "10+",
        verhaal: "Co-op muziekspel in VR. Breek blokken op de beat van de muziek."
      }
    },
    {
      id: "rottenApple",
      title: "Rotten Apple",
      type: "multiplayer",
      category: "Zombies",
      image: "../fotos/multiplayerImages/rottenApple.webp",
      trailer: "../fotos/multiplayerVideos/Rotten_Apple_Gameplay_Trailer_VRilliant.mp4",
      info: {
        spelers: "2+",
        speeltijd: 25,
        leeftijd: "16+",
        verhaal: "Co-op zombie shooter in VR. Overleef golven van zombies samen."
      }
    }
  ];
  