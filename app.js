const promptInput = document.querySelector("#promptInput");
const scriptInput = document.querySelector("#scriptInput");
const styleSelect = document.querySelector("#styleSelect");
const durationSelect = document.querySelector("#durationSelect");
const voiceSelect = document.querySelector("#voiceSelect");
const voiceSpeed = document.querySelector("#voiceSpeed");
const generateButton = document.querySelector("#generateButton");
const previewCanvas = document.querySelector("#previewCanvas");
const phone = document.querySelector("#phone");
const playButton = document.querySelector("#playButton");
const restartButton = document.querySelector("#restartButton");
const fullscreenButton = document.querySelector("#fullscreenButton");
const voiceButton = document.querySelector("#voiceButton");
const exportButton = document.querySelector("#exportButton");
const timeline = document.querySelector("#timeline");
const toast = document.querySelector("#toast");
const visualHint = document.querySelector("#visualHint");
const ctx = previewCanvas.getContext("2d");

let scenes = [];
let isPlaying = false;
let animationFrame = 0;
let playbackStarted = 0;
let activeScene = -1;
let sceneStartedAt = 0;
let sceneSpeechDone = true;
let sceneDurations = [];
let visualPlans = [];

const palettes = {
  cosmic: ["#09051f", "#3a1769", "#a855f7", "#ff7edb"],
  sunset: ["#210a25", "#8a2045", "#ff7a45", "#ffd166"],
  ocean: ["#041827", "#075985", "#22d3ee", "#99f6e4"],
  mono: ["#080808", "#292929", "#777777", "#eeeeee"]
};

const visualThemes = [
  {
    name: "brain",
    words: ["brain", "brains", "neuron", "neurons", "neuroscience", "memory", "memories", "mind", "mental", "cognitive", "nervous system", "synapse", "synapses", "thinking", "thoughts", "dream", "dreams", "sleep", "psychology", "consciousness"],
    palette: ["#100a25", "#38205f", "#a855f7", "#f0abfc"]
  },
  {
    name: "ocean",
    words: ["ocean", "sea", "water", "deep", "fish", "shark", "sharks", "whale", "dolphin", "coral", "marine", "underwater", "beach", "tide", "jellyfish", "octopus", "sea creatures"],
    palette: ["#041827", "#075985", "#22d3ee", "#99f6e4"]
  },
  {
    name: "space",
    words: ["space", "planet", "solar system", "mars", "moon", "galaxy", "star", "astronaut", "universe", "rocket", "black hole", "comet", "satellite", "cosmos"],
    palette: ["#08051d", "#22104f", "#7754b8", "#ffc8a4"]
  },
  {
    name: "nature",
    words: ["forest", "tree", "nature", "plant", "animal", "earth", "garden", "wildlife", "flower", "insect", "butterfly", "climate", "environment"],
    palette: ["#07170f", "#174d32", "#55a86f", "#d9f99d"]
  },
  {
    name: "bees",
    words: ["bee", "bees", "honey", "nectar", "pollination", "pollinate", "beehive", "hive"],
    palette: ["#15220a", "#4b5b13", "#c7a52a", "#ffec8a"]
  },
  {
    name: "tech",
    words: ["tech", "technology", "ai", "computer", "robot", "coding", "software", "internet", "digital", "phone", "smartphone", "cybersecurity", "algorithm", "app", "game", "gaming", "video game"],
    palette: ["#07111f", "#102d62", "#2563eb", "#67e8f9"]
  },
  {
    name: "business",
    words: ["business", "startup", "finance", "market", "sales", "career", "productivity"],
    palette: ["#111827", "#1e3a5f", "#3b82f6", "#86efac"]
  },
  {
    name: "food",
    words: ["food", "recipe", "cooking", "chef", "breakfast", "lunch", "dinner", "pizza", "chocolate"],
    palette: ["#2a0d09", "#9a3412", "#fb923c", "#fde68a"]
  },
  {
    name: "fitness",
    words: ["fitness", "workout", "gym", "exercise", "running", "body", "health", "training"],
    palette: ["#170505", "#7f1d1d", "#ef4444", "#fdba74"]
  },
  {
    name: "history",
    words: ["history", "ancient", "egypt", "rome", "war", "king", "empire", "museum"],
    palette: ["#1a1107", "#64451d", "#c79248", "#fef3c7"]
  },
  {
    name: "love",
    words: ["love", "dating", "relationship", "romance", "heart", "couple", "wedding"],
    palette: ["#210918", "#831843", "#ec4899", "#fecdd3"]
  },
  {
    name: "horror",
    words: ["horror", "ghost", "scary", "dark", "nightmare", "creepy", "monster", "haunted"],
    palette: ["#090909", "#2a1515", "#7f1d1d", "#ef4444"]
  },
  {
    name: "travel",
    words: ["travel", "trip", "journey", "vacation", "airport", "flight", "passport", "tourist", "explore"],
    palette: ["#081c2c", "#13547a", "#80d0c7", "#fff3b0"]
  },
  {
    name: "weather",
    words: ["weather", "storm", "rain", "thunder", "lightning", "cloud", "snow", "hurricane", "tornado"],
    palette: ["#101b35", "#334e68", "#829ab1", "#d9eafd"]
  },
  {
    name: "science",
    words: ["science", "atom", "molecule", "chemistry", "physics", "experiment", "research", "laboratory", "quantum", "biology", "evolution", "dna", "genetics", "space-time"],
    palette: ["#081a29", "#164e63", "#06b6d4", "#a5f3fc"]
  },
  {
    name: "music",
    words: ["music", "song", "sing", "guitar", "piano", "concert", "rhythm", "band", "melody"],
    palette: ["#1c0e32", "#592e83", "#c084fc", "#f0abfc"]
  },
  {
    name: "sports",
    words: ["sport", "football", "soccer", "basketball", "tennis", "baseball", "golf", "athlete", "championship"],
    palette: ["#081c12", "#166534", "#4ade80", "#bef264"]
  },
  {
    name: "vehicles",
    words: ["car", "cars", "vehicle", "truck", "motorcycle", "race", "racing", "engine", "drive"],
    palette: ["#10151e", "#26364a", "#f97316", "#fed7aa"]
  },
  {
    name: "animals",
    words: ["dog", "puppy", "cat", "kitten", "bird", "eagle", "lion", "elephant", "animal", "pet"],
    palette: ["#17200d", "#3f6212", "#a3e635", "#ecfccb"]
  },
  {
    name: "geology",
    words: ["volcano", "volcanic", "earthquake", "mountain", "lava", "rock", "geology", "eruption", "tectonic"],
    palette: ["#21100b", "#713f12", "#ea580c", "#fdba74"]
  },
  {
    name: "city",
    words: ["city", "cities", "building", "buildings", "architecture", "skyscraper", "urban", "street", "house", "home"],
    palette: ["#101827", "#334155", "#60a5fa", "#fcd34d"]
  },
  {
    name: "art",
    words: ["art", "artist", "painting", "paint", "draw", "design", "creative", "photography", "color"],
    palette: ["#21122c", "#713b67", "#fb7185", "#facc15"]
  },
  {
    name: "education",
    words: ["education", "school", "student", "teacher", "study", "learning", "classroom", "exam", "college"],
    palette: ["#111c35", "#264579", "#60a5fa", "#fef08a"]
  },
  {
    name: "money",
    words: ["saving", "savings", "budget", "investing", "investment", "invest", "wealth", "credit", "debt", "bitcoin", "crypto"],
    palette: ["#071a15", "#14532d", "#22c55e", "#bef264"]
  }
];

const broadVisualTerms = new Set(["deep", "dark", "light", "life", "world", "body", "drive", "earth"]);

function scoreVisualTerms(text, theme) {
  return theme.words.reduce((total, word) => {
    const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    if (!new RegExp(`\\b${escaped}\\b`).test(text)) return total;
    const phraseBonus = Math.max(0, word.split(" ").length - 1) * .35;
    const specificity = broadVisualTerms.has(word) ? .35 : 1;
    return total + specificity + phraseBonus;
  }, 0);
}

function analyzeVisual(title, scene) {
  const titleText = title.toLowerCase();
  const sceneText = scene.toLowerCase();
  let best = null;
  let bestScore = 0;
  for (const theme of visualThemes) {
    const titleScore = scoreVisualTerms(titleText, theme);
    const sceneScore = scoreVisualTerms(sceneText, theme);
    const score = titleScore * 2.5 + sceneScore * .5;
    if (score > bestScore) {
      best = {
        theme,
        source: titleScore * 2.5 >= sceneScore * .5 ? "title" : "script"
      };
      bestScore = score;
    }
  }
  return best;
}

const conceptStopWords = new Set([
  "about", "after", "again", "also", "because", "being", "between", "could",
  "from", "have", "into", "just", "make", "made", "more", "most", "other",
  "should", "some", "than", "that", "their", "there", "these", "they",
  "this", "those", "through", "under", "very", "what", "when", "where",
  "which", "while", "with", "would", "your", "you", "the", "and", "for",
  "are", "was", "were", "will", "can", "how", "why", "its", "it's", "not",
  "but", "then", "them", "his", "her", "she", "him", "our", "out", "one",
  "two", "who", "all", "any", "each", "get", "got", "has", "had", "use",
  "used", "using", "does", "did", "many", "much", "like", "such", "only",
  "video", "short", "story", "thing", "things", "people", "person", "world",
  "fact", "facts", "today", "know", "create", "creates", "created", "learn",
  "learned", "discover", "shows", "find", "become", "known", "important",
  "really", "amazing", "incredible", "different", "first", "every", "without"
]);

function getConceptWords(text) {
  const words = text.toLowerCase().match(/[a-z][a-z'-]{2,}/g) || [];
  const counts = new Map();
  for (const word of words) {
    if (!conceptStopWords.has(word)) counts.set(word, (counts.get(word) || 0) + 1);
  }
  return [...counts.keys()]
    .sort((a, b) => counts.get(b) - counts.get(a) || b.length - a.length)
    .slice(0, 3);
}

function drawFish(x, y, size, index, palette) {
  const text = `${promptInput.value} ${scriptInput.value}`.toLowerCase();
  const glowing = text.includes("biolumines") || text.includes("glow") || text.includes("light");
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(index % 2 === 0 ? 1 : -1, 1);

  ctx.globalAlpha = .42;
  ctx.fillStyle = palette[3];
  ctx.beginPath();
  ctx.moveTo(-size * .78, 0);
  ctx.lineTo(-size * 1.08, -size * .36);
  ctx.lineTo(-size * 1.02, size * .38);
  ctx.closePath();
  ctx.fill();

  ctx.globalAlpha = .72;
  ctx.fillStyle = glowing ? "#bfffee" : palette[2];
  ctx.beginPath();
  ctx.ellipse(0, 0, size * .72, size * .42, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.globalAlpha = .9;
  ctx.fillStyle = "#07131a";
  ctx.beginPath();
  ctx.arc(size * .42, -size * .08, size * .055, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = glowing ? "#dffff7" : "rgba(255,255,255,.5)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-size * .15, -size * .36);
  ctx.quadraticCurveTo(-size * .02, -size * .68, size * .12, -size * .43);
  ctx.stroke();

  if (glowing) {
    ctx.globalCompositeOperation = "screen";
    ctx.globalAlpha = .75;
    for (let i = 0; i < 7; i++) {
      const spotX = size * (.05 + i * .07);
      const spotY = size * (.04 * Math.sin(i * 2));
      const glow = ctx.createRadialGradient(spotX, spotY, 0, spotX, spotY, size * .12);
      glow.addColorStop(0, "#eaffff");
      glow.addColorStop(.25, "#72f4d1");
      glow.addColorStop(1, "rgba(114,244,209,0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(spotX, spotY, size * .13, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.strokeStyle = "#91ffe2";
    ctx.lineWidth = 3;
    ctx.globalAlpha = .7;
    ctx.beginPath();
    ctx.moveTo(-size * .3, size * .05);
    ctx.bezierCurveTo(-size * .5, size * .18, -size * .65, size * .42, -size * .78, size * .64);
    ctx.stroke();
  }
  ctx.restore();
}

function drawAdaptiveMotif(themeName, index, progress, palette, sceneText) {
  const width = previewCanvas.width;
  const height = previewCanvas.height;
  ctx.save();
  ctx.globalAlpha = .38;
  ctx.strokeStyle = "rgba(255,255,255,.42)";
  ctx.fillStyle = "rgba(255,255,255,.38)";

  if (themeName === "ocean") {
    ctx.strokeStyle = "rgba(153,246,228,.3)";
    for (let i = 0; i < 15; i++) {
      const x = (i * 67 + index * 41) % width;
      const y = ((i * 109 - progress * 250 + height) % height);
      ctx.beginPath();
      ctx.arc(x, y, 8 + (i % 5) * 5, 0, Math.PI * 2);
      ctx.stroke();
    }
    drawFish(width * (.58 + Math.sin(progress * Math.PI * 2) * .09), height * (.42 + index * .035), 150, index, palette);
    ctx.fillStyle = "rgba(153,246,228,.12)";
    ctx.beginPath();
    ctx.moveTo(80, 0);
    ctx.lineTo(290, 0);
    ctx.lineTo(520, 720);
    ctx.lineTo(310, 720);
    ctx.fill();
  } else if (themeName === "bees") {
    ctx.strokeStyle = "rgba(190,235,116,.42)";
    ctx.lineWidth = 8;
    for (let i = 0; i < 4; i++) {
      const x = 95 + i * 165;
      const y = 570 - (i % 2) * 90;
      ctx.beginPath();
      ctx.moveTo(x, y + 170);
      ctx.quadraticCurveTo(x - 15, y + 75, x + (i % 2 ? 35 : -35), y);
      ctx.stroke();
      for (let petal = 0; petal < 6; petal++) {
        const angle = petal * Math.PI / 3;
        ctx.fillStyle = "rgba(255,244,190,.68)";
        ctx.beginPath();
        ctx.ellipse(x + Math.cos(angle) * 28, y + Math.sin(angle) * 28, 16, 25, angle, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = "#ffce54";
      ctx.beginPath();
      ctx.arc(x, y, 13, 0, Math.PI * 2);
      ctx.fill();
    }

    for (let i = 0; i < 3; i++) {
      const x = width * (.28 + i * .24 + Math.sin(progress * Math.PI * 2 + i) * .035);
      const y = height * (.28 + (i % 2) * .1);
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(Math.sin(progress * Math.PI * 2 + i) * .12);
      ctx.fillStyle = "rgba(232,255,255,.76)";
      ctx.beginPath();
      ctx.ellipse(-12, -19, 14, 22, -.55, 0, Math.PI * 2);
      ctx.ellipse(13, -19, 14, 22, .55, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffd84d";
      ctx.beginPath();
      ctx.ellipse(0, 0, 39, 25, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#39260a";
      for (const stripeX of [-13, 7, 25]) {
        ctx.fillRect(stripeX, -23, 8, 46);
      }
      ctx.fillStyle = "#17130b";
      ctx.beginPath();
      ctx.arc(31, -5, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  } else if (themeName === "brain") {
    const centerX = width * (.52 + Math.sin(progress * Math.PI * 2) * .025);
    const centerY = height * .36;
    const size = 205;
    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.globalAlpha = .24;
    ctx.shadowColor = palette[3];
    ctx.shadowBlur = 35;
    ctx.fillStyle = palette[3];
    ctx.beginPath();
    ctx.moveTo(0, -size * .78);
    ctx.bezierCurveTo(-size * .15, -size * 1.08, -size * .55, -size * .98, -size * .59, -size * .64);
    ctx.bezierCurveTo(-size * 1.02, -size * .67, -size * 1.02, -size * .19, -size * .82, -size * .02);
    ctx.bezierCurveTo(-size * 1.1, size * .21, -size * .86, size * .63, -size * .55, size * .61);
    ctx.bezierCurveTo(-size * .45, size * 1.02, -size * .08, size * .98, 0, size * .76);
    ctx.bezierCurveTo(size * .08, size * .98, size * .45, size * 1.02, size * .55, size * .61);
    ctx.bezierCurveTo(size * .86, size * .63, size * 1.1, size * .21, size * .82, -size * .02);
    ctx.bezierCurveTo(size * 1.02, -size * .19, size * 1.02, -size * .67, size * .59, -size * .64);
    ctx.bezierCurveTo(size * .55, -size * .98, size * .15, -size * 1.08, 0, -size * .78);
    ctx.closePath();
    ctx.fill();

    ctx.globalAlpha = .78;
    ctx.shadowBlur = 0;
    ctx.strokeStyle = palette[3];
    ctx.lineWidth = 7;
    ctx.lineCap = "round";
    const folds = [
      [-.06, -.72, -.32, -.68, -.38, -.43],
      [-.38, -.43, -.78, -.5, -.72, -.22],
      [-.72, -.22, -.34, -.24, -.42, .02],
      [-.42, .02, -.78, .13, -.63, .4],
      [-.63, .4, -.37, .3, -.32, .62],
      [.06, -.72, .32, -.68, .38, -.43],
      [.38, -.43, .78, -.5, .72, -.22],
      [.72, -.22, .34, -.24, .42, .02],
      [.42, .02, .78, .13, .63, .4],
      [.63, .4, .37, .3, .32, .62]
    ];
    for (const [x1, y1, cx, cy, x2, y2] of folds) {
      ctx.beginPath();
      ctx.moveTo(x1 * size, y1 * size);
      ctx.quadraticCurveTo(cx * size, cy * size, x2 * size, y2 * size);
      ctx.stroke();
    }
    ctx.strokeStyle = "rgba(255,255,255,.6)";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, -size * .7);
    ctx.lineTo(0, size * .72);
    ctx.stroke();
    ctx.restore();

    ctx.globalAlpha = .65;
    ctx.strokeStyle = "rgba(240,171,252,.62)";
    ctx.lineWidth = 3;
    for (let i = 0; i < 9; i++) {
      const x = 55 + (i * 79 + index * 23) % (width - 110);
      const y = 170 + (i * 127) % 570;
      ctx.beginPath();
      ctx.arc(x, y, 3 + i % 3, 0, Math.PI * 2);
      ctx.fillStyle = "#f0abfc";
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + (i % 2 ? 44 : -44), y - 32);
      ctx.stroke();
    }
  } else if (themeName === "space") {
    for (let i = 0; i < 38; i++) {
      const x = (i * 83 + index * 29) % width;
      const y = (i * 137 + index * 71) % height;
      ctx.beginPath();
      ctx.arc(x, y, 2 + (i % 3), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = .42;
    ctx.fillStyle = "rgba(255,200,164,.58)";
    ctx.beginPath();
    ctx.arc(width * .72, height * .28, 155 - progress * 20, 0, Math.PI * 2);
    ctx.fill();
  } else if (themeName === "nature") {
    ctx.fillStyle = "rgba(217,249,157,.28)";
    for (let i = 0; i < 12; i++) {
      const x = (i * 83 + progress * 18) % width;
      const y = 170 + (i * 61) % 520;
      ctx.beginPath();
      ctx.ellipse(x, y, 36, 18, i * .7, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (themeName === "tech" || themeName === "business") {
    ctx.strokeStyle = "rgba(103,232,249,.23)";
    ctx.lineWidth = 2;
    for (let x = 0; x < width; x += 90) {
      ctx.beginPath();
      ctx.moveTo(x + progress * 12, 0);
      ctx.lineTo(x - 160 + progress * 12, height);
      ctx.stroke();
    }
    for (let y = 140; y < height; y += 100) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y - 80);
      ctx.stroke();
    }
  } else if (themeName === "food") {
    ctx.globalAlpha = .32;
    ctx.beginPath();
    ctx.arc(width * .72, height * .28, 180, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(68,24,12,.55)";
    ctx.beginPath();
    ctx.arc(width * .72, height * .28, 118, 0, Math.PI * 2);
    ctx.fill();
  } else if (themeName === "fitness") {
    ctx.strokeStyle = "rgba(255,255,255,.28)";
    ctx.lineWidth = 18;
    ctx.beginPath();
    ctx.arc(width * .5, height * .38, 220 - progress * 30, 0, Math.PI * 2);
    ctx.stroke();
  } else if (themeName === "history") {
    ctx.fillStyle = "rgba(254,243,199,.2)";
    for (let i = 0; i < 5; i++) {
      ctx.fillRect(70 + i * 140, 160, 65, 500 - i * 20);
      ctx.fillRect(52 + i * 140, 140, 101, 34);
    }
  } else if (themeName === "love") {
    ctx.fillStyle = "rgba(254,205,211,.35)";
    for (let i = 0; i < 10; i++) {
      const x = (i * 91 + progress * 30) % width;
      const y = (170 + i * 83 - progress * 40 + height) % height;
      ctx.beginPath();
      ctx.arc(x - 10, y, 12, 0, Math.PI * 2);
      ctx.arc(x + 10, y, 12, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (themeName === "horror") {
    ctx.fillStyle = "rgba(239,68,68,.12)";
    ctx.beginPath();
    ctx.arc(width * .5, height * .22, 230 - progress * 40, 0, Math.PI * 2);
    ctx.fill();
  } else if (themeName === "travel") {
    ctx.fillStyle = "rgba(255,243,176,.45)";
    ctx.beginPath();
    ctx.arc(width * .72, height * .22, 78, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,.2)";
    ctx.beginPath();
    ctx.moveTo(0, 720);
    ctx.lineTo(190, 350);
    ctx.lineTo(360, 720);
    ctx.lineTo(510, 410);
    ctx.lineTo(width, 720);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = palette[3];
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(width * .15, 250 + progress * 25);
    ctx.lineTo(width * .39, 230 + progress * 25);
    ctx.lineTo(width * .32, 205 + progress * 25);
    ctx.moveTo(width * .39, 230 + progress * 25);
    ctx.lineTo(width * .35, 260 + progress * 25);
    ctx.stroke();
  } else if (themeName === "weather") {
    ctx.fillStyle = "rgba(217,234,253,.25)";
    ctx.beginPath();
    ctx.arc(width * .39, height * .29, 90, Math.PI, 0);
    ctx.arc(width * .53, height * .28, 118, Math.PI, 0);
    ctx.arc(width * .68, height * .3, 78, Math.PI, 0);
    ctx.lineTo(width * .76, height * .38);
    ctx.lineTo(width * .31, height * .38);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = palette[3];
    ctx.lineWidth = 8;
    ctx.lineCap = "round";
    for (let i = 0; i < 5; i++) {
      const x = width * .35 + i * 65;
      ctx.beginPath();
      ctx.moveTo(x, height * .42);
      ctx.lineTo(x - 28, height * .52);
      ctx.stroke();
    }
    ctx.fillStyle = "#ffe08a";
    ctx.beginPath();
    ctx.moveTo(width * .55, height * .39);
    ctx.lineTo(width * .47, height * .55);
    ctx.lineTo(width * .54, height * .54);
    ctx.lineTo(width * .49, height * .67);
    ctx.lineTo(width * .64, height * .48);
    ctx.lineTo(width * .57, height * .49);
    ctx.fill();
  } else if (themeName === "science") {
    ctx.strokeStyle = "rgba(165,243,252,.62)";
    ctx.lineWidth = 7;
    for (let i = 0; i < 3; i++) {
      ctx.save();
      ctx.translate(width * .51, height * .34);
      ctx.rotate(i * Math.PI / 3 + progress * .1);
      ctx.beginPath();
      ctx.ellipse(0, 0, 180, 72, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    ctx.fillStyle = palette[3];
    ctx.shadowColor = palette[3];
    ctx.shadowBlur = 28;
    ctx.beginPath();
    ctx.arc(width * .51, height * .34, 25, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
  } else if (themeName === "music") {
    ctx.strokeStyle = palette[3];
    ctx.lineWidth = 14;
    ctx.lineCap = "round";
    for (let i = 0; i < 13; i++) {
      const x = 95 + i * 44;
      const amplitude = 40 + Math.abs(Math.sin(i * .8 + progress * 5)) * (80 + (i % 4) * 25);
      ctx.beginPath();
      ctx.moveTo(x, height * .4 - amplitude);
      ctx.lineTo(x, height * .4 + amplitude);
      ctx.stroke();
    }
  } else if (themeName === "sports") {
    ctx.fillStyle = "rgba(190,242,100,.3)";
    ctx.beginPath();
    ctx.arc(width * .52, height * .35, 155, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,.72)";
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(width * .52, height * .35, 155, 0, Math.PI * 2);
    ctx.moveTo(width * .52, height * .195);
    ctx.quadraticCurveTo(width * .43, height * .35, width * .52, height * .505);
    ctx.moveTo(width * .52, height * .195);
    ctx.quadraticCurveTo(width * .61, height * .35, width * .52, height * .505);
    ctx.stroke();
  } else if (themeName === "vehicles") {
    const x = width * .5;
    const y = height * (.37 + Math.sin(progress * Math.PI * 2) * .018);
    ctx.fillStyle = "rgba(255,255,255,.22)";
    ctx.beginPath();
    ctx.moveTo(x - 210, y + 40);
    ctx.lineTo(x - 165, y - 25);
    ctx.lineTo(x - 60, y - 65);
    ctx.lineTo(x + 90, y - 60);
    ctx.lineTo(x + 170, y + 15);
    ctx.lineTo(x + 215, y + 35);
    ctx.lineTo(x + 215, y + 95);
    ctx.lineTo(x - 210, y + 95);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = palette[3];
    for (const wheelX of [x - 125, x + 125]) {
      ctx.beginPath();
      ctx.arc(wheelX, y + 95, 34, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (themeName === "animals") {
    ctx.fillStyle = "rgba(236,252,203,.35)";
    for (let i = 0; i < 6; i++) {
      const x = 110 + (i % 3) * 220 + (i % 2) * 30;
      const y = 220 + Math.floor(i / 3) * 220 + progress * 24;
      ctx.beginPath();
      ctx.ellipse(x, y + 26, 30, 38, 0, 0, Math.PI * 2);
      ctx.fill();
      for (let toe = 0; toe < 4; toe++) {
        ctx.beginPath();
        ctx.arc(x - 34 + toe * 22, y - 20 + Math.abs(1.5 - toe) * 5, 13, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else if (themeName === "geology") {
    ctx.fillStyle = "rgba(253,186,116,.24)";
    ctx.beginPath();
    ctx.moveTo(width * .12, height * .67);
    ctx.lineTo(width * .5, height * .22);
    ctx.lineTo(width * .88, height * .67);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "rgba(234,88,12,.72)";
    ctx.beginPath();
    ctx.moveTo(width * .44, height * .31);
    ctx.lineTo(width * .5, height * .18);
    ctx.lineTo(width * .56, height * .31);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#fdba74";
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(width * .5, height * .33);
    ctx.bezierCurveTo(width * .36, height * .47, width * .64, height * .49, width * .5, height * .59);
    ctx.stroke();
  } else if (themeName === "city") {
    ctx.fillStyle = "rgba(255,255,255,.2)";
    for (let i = 0; i < 7; i++) {
      const x = 40 + i * 96;
      const buildingHeight = 180 + ((i * 67) % 240);
      ctx.fillRect(x, 680 - buildingHeight, 72, buildingHeight);
      ctx.fillStyle = "rgba(252,211,77,.58)";
      for (let row = 0; row < 4; row++) {
        ctx.fillRect(x + 14 + (row % 2) * 26, 710 - buildingHeight + row * 34, 10, 14);
      }
      ctx.fillStyle = "rgba(255,255,255,.2)";
    }
  } else if (themeName === "art") {
    ctx.globalAlpha = .45;
    const swatches = [palette[3], "#fb7185", "#60a5fa", "#facc15", "#4ade80"];
    for (let i = 0; i < swatches.length; i++) {
      ctx.fillStyle = swatches[i];
      ctx.beginPath();
      ctx.arc(width * (.25 + (i % 3) * .25), height * (.25 + Math.floor(i / 3) * .23), 92 - i * 7, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = "rgba(255,255,255,.6)";
    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.arc(width * .5, height * .36, 205, .2, Math.PI * 1.8);
    ctx.stroke();
  } else if (themeName === "education") {
    ctx.fillStyle = "rgba(255,255,255,.18)";
    roundedRect(ctx, width * .19, height * .2, width * .62, height * .3, 18);
    ctx.fill();
    ctx.strokeStyle = palette[3];
    ctx.lineWidth = 8;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(width * .27, height * (.25 + i * .055));
      ctx.lineTo(width * (.48 + (i % 2) * .2), height * (.25 + i * .055));
      ctx.stroke();
    }
    ctx.fillStyle = palette[3];
    ctx.font = "800 116px Inter, Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("A+", width * .5, height * .62);
    ctx.textAlign = "left";
  } else if (themeName === "money") {
    ctx.strokeStyle = "rgba(190,242,100,.7)";
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(width * .2, height * .52);
    ctx.lineTo(width * .38, height * .37);
    ctx.lineTo(width * .53, height * .45);
    ctx.lineTo(width * .78, height * .24);
    ctx.stroke();
    ctx.fillStyle = palette[3];
    ctx.beginPath();
    ctx.moveTo(width * .7, height * .24);
    ctx.lineTo(width * .79, height * .24);
    ctx.lineTo(width * .78, height * .33);
    ctx.fill();
    ctx.globalAlpha = .25;
    ctx.fillRect(width * .2, height * .53, width * .58, height * .12);
  } else if (themeName === "concept") {
    const concepts = getConceptWords(sceneText);
    ctx.globalAlpha = .14;
    ctx.strokeStyle = palette[3];
    ctx.lineWidth = 4;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.ellipse(width * .5, height * .36, 170 + i * 36, 78 + i * 27, i * .7 + progress * .12, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.globalAlpha = .5;
    ctx.fillStyle = palette[3];
    ctx.shadowColor = palette[3];
    ctx.shadowBlur = 30;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "800 62px Inter, Arial";
    ctx.fillText((concepts[0] || "YOUR IDEA").toUpperCase().slice(0, 18), width / 2, height * .34, width - 100);
    ctx.shadowBlur = 0;
    ctx.textAlign = "left";
  }
  ctx.restore();
}

function splitScenes(text) {
  return text
    .split(/\n{1,}|\.(?:\s|$)/)
    .map((scene) => scene.trim())
    .filter((scene) => scene.length > 8)
    .slice(0, 6);
}

function sceneTitle(scene, index) {
  const cleaned = scene.replace(/[^\w\s'-]/g, "").trim();
  const words = cleaned.split(/\s+/).slice(0, 5);
  return words.join(" ") || `Scene ${index + 1}`;
}

function wrapText(text, maxWidth, font) {
  ctx.font = font;
  const words = text.split(/\s+/);
  const lines = [];
  let line = "";
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function fitSceneText(text, maxWidth, maxHeight) {
  for (let fontSize = 48; fontSize >= 28; fontSize -= 2) {
    const lineHeight = fontSize * 1.18;
    const lines = wrapText(text, maxWidth, `700 ${fontSize}px Inter, Arial`);
    if (lines.length * lineHeight <= maxHeight) {
      return { lines, fontSize, lineHeight };
    }
  }
  const fontSize = 28;
  const lineHeight = fontSize * 1.18;
  const lines = wrapText(text, maxWidth, `700 ${fontSize}px Inter, Arial`);
  return { lines: lines.slice(0, Math.floor(maxHeight / lineHeight)), fontSize, lineHeight };
}

function roundedRect(context, x, y, width, height, radius) {
  context.beginPath();
  context.roundRect(x, y, width, height, radius);
}

function drawScene(index, progress = 0) {
  const width = previewCanvas.width;
  const height = previewCanvas.height;
  const scene = scenes[index] || "Your short starts here";
  const visualPlan = visualPlans[index] || analyzeVisual(promptInput.value, scene);
  const selectedTheme = visualPlan?.theme;
  const themeName = selectedTheme?.name || "concept";
  const palette = selectedTheme?.palette || palettes[styleSelect.value] || palettes.cosmic;
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, palette[0]);
  gradient.addColorStop(.55, palette[1]);
  gradient.addColorStop(1, palette[2]);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  drawAdaptiveMotif(themeName, index, progress, palette, `${promptInput.value} ${scene}`);

  const orbX = width * (.78 - progress * .12);
  const orbY = height * (.18 + progress * .08);
  const orb = ctx.createRadialGradient(orbX, orbY, 10, orbX, orbY, 230);
  orb.addColorStop(0, `${palette[3]}f0`);
  orb.addColorStop(.25, `${palette[2]}bd`);
  orb.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = orb;
  ctx.fillRect(0, 0, width, height);

  ctx.globalAlpha = .14;
  ctx.fillStyle = "#ffffff";
  for (let i = 0; i < 26; i++) {
    const x = ((i * 97 + index * 53) % width);
    const y = ((i * 193 + index * 89) % height);
    const radius = 2 + (i % 4);
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  const fade = Math.min(1, progress * 5);
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "left";
  ctx.textBaseline = "top";

  const fitted = fitSceneText(scene, 530, 270);
  const boxHeight = Math.max(210, Math.min(350, fitted.lines.length * fitted.lineHeight + 96));
  const boxY = 1140 - boxHeight;
  ctx.globalAlpha = fade * .66;
  ctx.fillStyle = "#05050c";
  roundedRect(ctx, 58, boxY, 604, boxHeight, 28);
  ctx.fill();

  ctx.globalAlpha = fade;
  ctx.fillStyle = "#ffffff";
  ctx.font = `700 ${fitted.fontSize}px Inter, Arial`;
  let textY = boxY + 48;
  for (const line of fitted.lines) {
    ctx.fillText(line, 95, textY);
    textY += fitted.lineHeight;
  }

  ctx.globalAlpha = 1;
  ctx.fillStyle = "rgba(255,255,255,.82)";
  ctx.font = "700 18px Inter, Arial";
  ctx.letterSpacing = "2px";
  ctx.fillText((promptInput.value || "SHORTFORGE").toUpperCase().slice(0, 34), 62, 62);

  ctx.fillStyle = "rgba(255,255,255,.15)";
  ctx.fillRect(58, 1198, 604, 8);
  ctx.fillStyle = palette[3];
  ctx.fillRect(58, 1198, 604 * progress, 8);
}

function renderTimeline() {
  timeline.innerHTML = "";
  scenes.forEach((scene, index) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = `scene-chip${index === activeScene ? " active" : ""}`;
    chip.textContent = `${index + 1}. ${sceneTitle(scene, index)}`;
    chip.addEventListener("click", () => {
      stopPlayback();
      activeScene = index;
      drawScene(index, 1);
      renderTimeline();
    });
    timeline.appendChild(chip);
  });
}

function refreshScenes() {
  const script = scriptInput.value.trim();
  scenes = splitScenes(script);
  if (!scenes.length) scenes = [script || "Tell a story in a bold, memorable way"];
  visualPlans = scenes.map((scene) => analyzeVisual(promptInput.value, scene));
  activeScene = Math.min(Math.max(activeScene, 0), scenes.length - 1);
  updateVisualHint();
  drawScene(activeScene, 1);
  renderTimeline();
}

function updateVisualHint() {
  const visualPlan = visualPlans[0];
  visualHint.textContent = visualPlan
    ? `Smart visual match: ${visualPlan.theme.name} visuals based on your ${visualPlan.source}.`
    : `No clear topic match yet; using the ${styleSelect.selectedOptions[0].text.toLowerCase()} style.`;
}

function generateScenes() {
  refreshScenes();
  showToast(`${scenes.length} scenes ready`);
}

function stopPlayback() {
  isPlaying = false;
  cancelAnimationFrame(animationFrame);
  playButton.classList.remove("playing");
  window.speechSynthesis?.cancel();
}

function getSceneDurations() {
  const speed = Math.max(.5, Number(voiceSpeed.value) || 1);
  const estimates = scenes.map((scene) => {
    const wordCount = (scene.match(/\b[\w'-]+\b/g) || []).length;
    return Math.max(2, wordCount * 60 / (145 * speed) + .7);
  });
  const estimateTotal = estimates.reduce((total, duration) => total + duration, 0) * 1.15;
  const targetTotal = Math.max(Number(durationSelect.value), estimateTotal);
  const scale = targetTotal / estimates.reduce((total, duration) => total + duration, 0);
  return estimates.map((duration) => duration * scale * 1000);
}

function beginScene(index, now) {
  activeScene = index;
  sceneStartedAt = now;
  sceneSpeechDone = false;
  renderTimeline();
  window.speechSynthesis?.cancel();
  const started = speakText(scenes[index], () => {
    if (isPlaying && activeScene === index) sceneSpeechDone = true;
  });
  if (!started) sceneSpeechDone = true;
}

function playPreview() {
  if (isPlaying) {
    stopPlayback();
    return;
  }
  if (!scenes.length) generateScenes();
  sceneDurations = getSceneDurations();
  const estimatedRuntime = sceneDurations.reduce((total, duration) => total + duration, 0) / 1000;
  if (estimatedRuntime > Number(durationSelect.value) + .5) {
    showToast(`Preview extended to ${Math.ceil(estimatedRuntime)}s to fit the narration`);
  }
  isPlaying = true;
  playbackStarted = performance.now();
  playButton.classList.add("playing");
  beginScene(0, playbackStarted);

  const animate = (now) => {
    if (!isPlaying) return;
    const sceneElapsed = now - sceneStartedAt;
    if (sceneElapsed >= sceneDurations[activeScene] && sceneSpeechDone) {
      if (activeScene === scenes.length - 1) {
        stopPlayback();
        drawScene(activeScene, 1);
        renderTimeline();
        return;
      }
      beginScene(activeScene + 1, now);
    }
    const progress = Math.min(1, (now - sceneStartedAt) / sceneDurations[activeScene]);
    drawScene(activeScene, progress);
    animationFrame = requestAnimationFrame(animate);
  };
  animationFrame = requestAnimationFrame(animate);
}

function previewVoice() {
  if (!("speechSynthesis" in window)) {
    showToast("Voice preview is not supported by this browser");
    return;
  }
  window.speechSynthesis.cancel();
  speakText(scriptInput.value.trim());
  showToast("Playing browser voice");
}

function speakText(text, onFinished) {
  if (!text || !("speechSynthesis" in window)) return false;
  const voices = window.speechSynthesis.getVoices();
  const chunks = [];
  let chunk = "";
  for (const word of text.match(/\S+\s*/g) || []) {
    if (chunk.length + word.length > 220 && chunk) {
      chunks.push(chunk.trim());
      chunk = "";
    }
    chunk += word;
  }
  if (chunk.trim()) chunks.push(chunk.trim());

  let selectedVoice;
  if (voiceSelect.value) {
    selectedVoice = voices.find((voice) => voice.name === voiceSelect.value) || null;
  } else {
    const preferred = voices
      .filter((voice) => /^en/i.test(voice.lang))
      .sort((a, b) => scoreVoice(b) - scoreVoice(a))[0];
    selectedVoice = preferred || null;
  }

  let chunkIndex = 0;
  const speakNextChunk = () => {
    if (chunkIndex >= chunks.length) {
      onFinished?.();
      return;
    }
    const utterance = new SpeechSynthesisUtterance(chunks[chunkIndex]);
    utterance.rate = Number(voiceSpeed.value);
    utterance.pitch = 1.02;
    utterance.voice = selectedVoice;
    utterance.onend = () => {
      chunkIndex++;
      window.setTimeout(speakNextChunk, 80);
    };
    utterance.onerror = (event) => {
      if (event.error !== "canceled" && event.error !== "interrupted") {
        showToast(`Voice playback failed: ${event.error}`);
        chunkIndex++;
        window.setTimeout(speakNextChunk, 80);
      }
    };
    window.speechSynthesis.speak(utterance);
  };
  speakNextChunk();
  return true;
}

function scoreVoice(voice) {
  const name = voice.name.toLowerCase();
  let score = 0;
  if (/natural|neural|online|premium/.test(name)) score += 12;
  if (/google|microsoft|samantha|aria|jenny|guy|sonia|ava|zira/.test(name)) score += 6;
  if (/en-us|en-gb|en-au/i.test(voice.lang)) score += 2;
  if (voice.default) score += 1;
  return score;
}

function populateVoices() {
  if (!("speechSynthesis" in window)) return;
  const previous = voiceSelect.value;
  const voices = window.speechSynthesis.getVoices()
    .filter((voice) => /^en/i.test(voice.lang))
    .sort((a, b) => scoreVoice(b) - scoreVoice(a) || a.name.localeCompare(b.name));
  const best = voices[0];
  voiceSelect.innerHTML = `<option value="">Auto - ${best ? `best available: ${best.name}` : "best installed voice"}</option>`;
  for (const voice of voices) {
    const option = document.createElement("option");
    option.value = voice.name;
    const qualityHint = /natural|neural|online|premium/i.test(voice.name) ? " - Natural" : "";
    option.textContent = `${voice.name} (${voice.lang})${qualityHint}`;
    voiceSelect.appendChild(option);
  }
  if (previous && voices.some((voice) => voice.name === previous)) voiceSelect.value = previous;
}

async function exportVideo() {
  if (!scenes.length) generateScenes();
  if (!previewCanvas.captureStream) {
    showToast("Canvas recording is not supported by this browser");
    return;
  }
  if (typeof MediaRecorder === "undefined") {
    showToast("Video export is not supported by this browser");
    return;
  }
  if (!navigator.mediaDevices?.getDisplayMedia) {
    showToast("Audio export requires tab capture; open this page in a supported browser");
    return;
  }
  if (!("speechSynthesis" in window)) {
    showToast("Narration is not supported by this browser");
    return;
  }

  stopPlayback();
  exportButton.disabled = true;
  exportButton.textContent = "Select tab...";
  let displayStream;
  let videoStream;
  let recordingStream;
  let recorder;
  let stopped;
  let recordingStarted = false;
  try {
    showToast("Select this tab and enable Share tab audio");
    displayStream = await navigator.mediaDevices.getDisplayMedia({
      video: true,
      audio: true,
      preferCurrentTab: true,
      selfBrowserSurface: "include",
      systemAudio: "include"
    });
    const audioTracks = displayStream.getAudioTracks()
      .filter((track) => track.readyState === "live" && track.enabled);
    if (!audioTracks.length) {
      throw new Error("No tab audio captured. Select this tab and enable Share tab audio.");
    }

    sceneDurations = getSceneDurations();
    videoStream = previewCanvas.captureStream(30);
    recordingStream = new MediaStream([
      ...videoStream.getVideoTracks(),
      ...audioTracks
    ]);
    const mime = [
      "video/mp4;codecs=avc1.42E01E,mp4a.40.2",
      "video/mp4",
      "video/webm;codecs=vp9,opus",
      "video/webm;codecs=vp8,opus",
      "video/webm;codecs=vp9",
      "video/webm;codecs=vp8",
      "video/webm"
    ]
      .find((type) => MediaRecorder.isTypeSupported(type));
    recorder = new MediaRecorder(recordingStream, mime ? {
      mimeType: mime,
      videoBitsPerSecond: 6_000_000,
      audioBitsPerSecond: 128_000
    } : undefined);
    const chunks = [];
    recorder.ondataavailable = (event) => {
      if (event.data.size) chunks.push(event.data);
    };

    stopped = new Promise((resolve, reject) => {
      recorder.onstop = resolve;
      recorder.onerror = () => reject(new Error("The browser could not record the video"));
    });
    recorder.start();
    recordingStarted = true;
    window.speechSynthesis.cancel();
    if (!speakText(scriptInput.value.trim())) {
      throw new Error("Could not start narration");
    }

    const totalDuration = sceneDurations.reduce((total, duration) => total + duration, 0);
    const started = performance.now();
    while (performance.now() - started < totalDuration) {
      const elapsed = performance.now() - started;
      let index = 0;
      let sceneOffset = 0;
      while (index < scenes.length - 1 && elapsed >= sceneOffset + sceneDurations[index]) {
        sceneOffset += sceneDurations[index];
        index++;
      }
      const progress = (elapsed - sceneOffset) / sceneDurations[index];
      activeScene = index;
      drawScene(index, progress);
      await new Promise((resolve) => setTimeout(resolve, 33));
    }
    drawScene(scenes.length - 1, 1);
    recorder.stop();
    await stopped;

    if (audioTracks.some((track) => track.readyState !== "live" || !track.enabled)) {
      throw new Error("Tab audio stopped before the export finished. Try again and keep Share tab audio enabled.");
    }
    const mimeType = recorder.mimeType || mime || "video/webm";
    const isMp4 = mimeType.toLowerCase().startsWith("video/mp4");
    const blob = new Blob(chunks, { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const safeName = (promptInput.value || "short")
      .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40);
    link.href = url;
    link.download = `${safeName || "short"}.${isMp4 ? "mp4" : "webm"}`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    renderTimeline();
    showToast(`${isMp4 ? "MP4" : "WebM"} exported with narration audio`);
  } catch (error) {
    showToast(`Export failed: ${error.message || error}`);
  } finally {
    window.speechSynthesis.cancel();
    if (recordingStarted && recorder?.state === "recording") recorder.stop();
    if (recordingStarted) await stopped.catch(() => {});
    for (const stream of [recordingStream, videoStream, displayStream]) {
      stream?.getTracks().forEach((track) => track.stop());
    }
    exportButton.disabled = false;
    exportButton.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m0 0 5-5m-5 5-5-5M5 21h14"/></svg> Export with audio';
  }
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2200);
}

generateButton.addEventListener("click", generateScenes);
playButton.addEventListener("click", playPreview);
restartButton.addEventListener("click", () => {
  stopPlayback();
  activeScene = 0;
  drawScene(0, 1);
  renderTimeline();
});
voiceButton.addEventListener("click", previewVoice);
exportButton.addEventListener("click", exportVideo);
fullscreenButton.addEventListener("click", () => {
  if (!document.fullscreenElement) phone.requestFullscreen?.();
  else document.exitFullscreen?.();
});
document.querySelector("#themeButton").addEventListener("click", () => {
  document.body.classList.toggle("light");
});
if ("speechSynthesis" in window) {
  populateVoices();
  window.speechSynthesis.onvoiceschanged = populateVoices;
}

scriptInput.addEventListener("input", () => {
  if (isPlaying) stopPlayback();
  refreshScenes();
});
promptInput.addEventListener("input", () => {
  if (isPlaying) stopPlayback();
  refreshScenes();
});
styleSelect.addEventListener("change", () => {
  if (isPlaying) stopPlayback();
  updateVisualHint();
  if (activeScene >= 0) drawScene(activeScene, 1);
});
generateScenes();
