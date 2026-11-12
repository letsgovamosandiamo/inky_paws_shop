"use strict";

// Percentage rectangles measured against the approved 1402 × 1122 images.
const seasonalCollections = [
  { id: "halloween", title: "Halloween", prefix: "H", levels: [
    {
      title: "The Midnight Visitor",
      story: "It is a rainy Halloween night. Someone has visited the mansion. Look for a clue near the door.",
      sceneDescription: "A mansion entrance with wet footprints, pumpkins and lanterns",
      sceneImage: "assets/images/halloween/halloween_01_midnight_visitor.png",
      sceneAspectRatio: "1402 / 1122", correctClue: "wet footprints",
      hotspots: [
        { label: "Wet footprints", x: 43, y: 63, width: 30, height: 30, correct: true },
        { label: "Jack-o'-lantern beside the door", x: 34, y: 36, width: 10, height: 12, correct: false },
        { label: "Lantern on the steps", x: 43, y: 43, width: 6, height: 12, correct: false },
        { label: "Book on the bench", x: 4, y: 59, width: 16, height: 12, correct: false }
      ],
      question: "Where did the visitor probably go?",
      answers: ["To sit on the bench", "Into the mansion", "To the house across the street"],
      correctAnswer: 1,
      explanation: "The wet footprints lead towards the front steps. The visitor probably went into the mansion, but we cannot be sure."
    },
    {
      title: "The Missing Potion",
      story: "A witch is making a purple potion. One bottle is on its side. Look closely at the table.",
      sceneDescription: "A witch's room with a purple potion bottle lying beside spilled liquid",
      sceneImage: "assets/images/halloween/halloween_02_missing_potion.png",
      sceneAspectRatio: "1402 / 1122", correctClue: "an overturned purple bottle and spilled liquid",
      hotspots: [
        { label: "Overturned purple bottle and spilled liquid", x: 38, y: 64, width: 12, height: 11, correct: true },
        { label: "Bubbling cauldron", x: 49, y: 42, width: 19, height: 23, correct: false },
        { label: "Black cat on the windowsill", x: 67, y: 27, width: 12, height: 20, correct: false },
        { label: "Witch's hat on the chair", x: 1, y: 34, width: 24, height: 23, correct: false }
      ],
      question: "What happened to the potion?",
      answers: ["The cat drank it all", "Someone put it all in the cauldron", "It spilled onto the table"],
      correctAnswer: 2,
      explanation: "The purple bottle is on its side, and purple liquid is on the table. Some potion has spilled. We do not know who knocked the bottle over."
    },
    {
      title: "The Costume Party Mystery",
      story: "The costume party is over. The room is quiet. A guest may have left something on the table.",
      sceneDescription: "A Halloween party room with a golden mask, costumes, cupcakes and a wrapped gift",
      sceneImage: "assets/images/halloween/halloween_03_costume_party.png",
      sceneAspectRatio: "1402 / 1122", correctClue: "a golden masquerade mask",
      hotspots: [
        { label: "Golden masquerade mask", x: 35, y: 59, width: 20, height: 15, correct: true },
        { label: "Witch's hat on the costume rack", x: 61, y: 10, width: 11, height: 15, correct: false },
        { label: "Wrapped gift", x: 81, y: 60, width: 19, height: 27, correct: false },
        { label: "Cupcakes by the window", x: 18, y: 35, width: 10, height: 10, correct: false }
      ],
      question: "What did a guest leave behind?",
      answers: ["A golden mask", "A pair of boots", "A red umbrella"],
      correctAnswer: 0,
      explanation: "A golden mask is on the table. A guest may have taken it off and forgotten it after the party."
    }
  ]},
  { id: "thanksgiving", title: "Thanksgiving", prefix: "T", levels: [
    {
      title: "The Missing Slice",
      story: "The pumpkin pie is ready for Thanksgiving. But it is not whole. Look at the pie and the table.",
      sceneDescription: "An autumn kitchen with a pumpkin pie missing a slice and crumbs on the table",
      sceneImage: "assets/images/thanksgiving/thanksgiving_01_missing_slice.png",
      sceneAspectRatio: "1402 / 1122", correctClue: "a missing pie slice and crumbs",
      hotspots: [
        { label: "Missing pie slice and crumbs", x: 64, y: 54, width: 15, height: 14, correct: true },
        { label: "Bowl of apples", x: 1, y: 44, width: 14, height: 16, correct: false },
        { label: "Pumpkin on the windowsill", x: 64, y: 27, width: 13, height: 8, correct: false },
        { label: "Lantern on the table", x: 11, y: 30, width: 14, height: 31, correct: false }
      ],
      question: "What happened to the pumpkin pie?",
      answers: ["The whole pie fell on the floor", "Someone took a slice", "The pie has not been cut yet"],
      correctAnswer: 1,
      explanation: "One slice is missing, and there are crumbs beside the pie. Someone probably took a slice. We do not know who took it."
    },
    {
      title: "The Harvest Mystery",
      story: "The harvest is ready. Pumpkins and corn are in the farmyard. Look at the muddy path to see how they may have moved.",
      sceneDescription: "A harvest cart beside a barn with clear curved wheel tracks in the mud",
      sceneImage: "assets/images/thanksgiving/thanksgiving_02_harvest_mystery.png",
      sceneAspectRatio: "1402 / 1122", correctClue: "wheel tracks in the mud",
      hotspots: [
        { label: "Wheel tracks in the mud", x: 49, y: 58, width: 43, height: 40, correct: true },
        { label: "Apple barrel", x: 1, y: 54, width: 20, height: 40, correct: false },
        { label: "Hanging lantern", x: 10, y: 12, width: 16, height: 24, correct: false },
        { label: "Wreath on the barn", x: 78, y: 11, width: 11, height: 15, correct: false }
      ],
      question: "What was used to move the harvest?",
      answers: ["A wooden cart", "A basket carried by hand", "A wheelbarrow with one wheel"],
      correctAnswer: 0,
      explanation: "Two wheel tracks run through the mud, and a wooden cart is nearby. The cart was probably used to move the harvest."
    },
    {
      title: "The Unexpected Guest",
      story: "The table is ready, but the guest is not here. Look at the invitation. Has the dinner time changed?",
      sceneDescription: "A Thanksgiving dining room with an invitation showing 5:00 crossed out and 6:00 circled",
      sceneImage: "assets/images/thanksgiving/thanksgiving_03_unexpected_guest.png",
      sceneAspectRatio: "1402 / 1122", correctClue: "an invitation with 5:00 crossed out and 6:00 circled",
      hotspots: [
        { label: "Invitation: 5:00 crossed out and 6:00 circled", x: 21, y: 78, width: 25, height: 12, correct: true },
        { label: "Wall clock", x: 73, y: 1, width: 23, height: 32, correct: false },
        { label: "Wrapped present", x: 74, y: 62, width: 25, height: 28, correct: false },
        { label: "Vase of flowers", x: 2, y: 32, width: 21, height: 32, correct: false }
      ],
      question: "Why hasn't the guest arrived yet?",
      answers: ["The guest went to the wrong house", "The guest forgot the invitation", "The invitation says 6:00"],
      correctAnswer: 2,
      explanation: "On the invitation, 5:00 is crossed out and 6:00 is circled. The guest may be planning to arrive at six. We cannot be sure why they are not here yet."
    }
  ]}
];
