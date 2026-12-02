export type InstagramFormat = "Single post" | "Carousel" | "Reel";
export type InstagramDraft = {
  id: string; title: string; date: string; format: InstagramFormat; hook: string;
  objective: string; channels: string[]; sourceUrl: string; hasArtwork: boolean;
  status: "draft" | "ready" | "published";
};

// Imported from the live Pop & Peel Studio Instagram Content Calendar in Notion.
// Captions and original artwork remain in each linked Notion source page; no temporary signed file URLs are stored here.
export const POP_AND_PEEL_INSTAGRAM_IMPORT: InstagramDraft[] = [
  {
    "id": "notion-426a68f2ee6e811391e7fefd7ceebae3",
    "title": "03 · How to shop",
    "date": "2026-12-02",
    "format": "Reel",
    "hook": "Your sticker collection, your rules.",
    "objective": "Tutorial",
    "channels": [
      "Instagram",
      "Facebook"
    ],
    "sourceUrl": "https://app.notion.com/p/426a68f2ee6e811391e7fefd7ceebae3",
    "hasArtwork": false,
    "status": "draft"
  },
  {
    "id": "notion-427a68f2ee6e81e181d6fc656a10f0f0",
    "title": "Extra 03 · Social Media Manager Client Content Planner — Single + Pin",
    "date": "2026-12-02",
    "format": "Single post",
    "hook": "Plan client content with 23 editable pages.",
    "objective": "Freebie",
    "channels": [
      "Instagram",
      "Facebook",
      "Pinterest"
    ],
    "sourceUrl": "https://app.notion.com/p/427a68f2ee6e81e181d6fc656a10f0f0",
    "hasArtwork": true,
    "status": "draft"
  },
  {
    "id": "notion-426a68f2ee6e81b7a1a3e6bdea149bb4",
    "title": "04 · Si mi personalidad fuera un sticker",
    "date": "2026-12-03",
    "format": "Single post",
    "hook": "Si mi personalidad fuera un sticker.",
    "objective": "Humor",
    "channels": [
      "Instagram",
      "Facebook"
    ],
    "sourceUrl": "https://app.notion.com/p/426a68f2ee6e81b7a1a3e6bdea149bb4",
    "hasArtwork": true,
    "status": "draft"
  },
  {
    "id": "notion-427a68f2ee6e810789f3e54acf33ed98",
    "title": "Extra 04 · Monthly Content Planner — Single + Pin",
    "date": "2026-12-03",
    "format": "Single post",
    "hook": "Organize calendars, ideas and campaigns for clients.",
    "objective": "Freebie",
    "channels": [
      "Instagram",
      "Facebook",
      "Pinterest"
    ],
    "sourceUrl": "https://app.notion.com/p/427a68f2ee6e810789f3e54acf33ed98",
    "hasArtwork": true,
    "status": "draft"
  },
  {
    "id": "notion-426a68f2ee6e81b6960af5b8ecb28489",
    "title": "05 · Build your own collection",
    "date": "2026-12-04",
    "format": "Reel",
    "hook": "Let's build a sticker collection together.",
    "objective": "Venta",
    "channels": [
      "Instagram",
      "Facebook"
    ],
    "sourceUrl": "https://app.notion.com/p/426a68f2ee6e81b6960af5b8ecb28489",
    "hasArtwork": false,
    "status": "draft"
  },
  {
    "id": "notion-427a68f2ee6e81aeb158c780f9b494a0",
    "title": "Extra 05 · 90’s Cartoon Stickers — Single + Pin",
    "date": "2026-12-04",
    "format": "Single post",
    "hook": "A 90s cartoon-color throwback.",
    "objective": "Freebie",
    "channels": [
      "Instagram",
      "Facebook",
      "Pinterest"
    ],
    "sourceUrl": "https://app.notion.com/p/427a68f2ee6e81aeb158c780f9b494a0",
    "hasArtwork": true,
    "status": "draft"
  },
  {
    "id": "notion-426a68f2ee6e81c18e49fb5fd8f04170",
    "title": "06 · A little gift for you",
    "date": "2026-12-05",
    "format": "Single post",
    "hook": "Good things come in little packages.",
    "objective": "Freebie",
    "channels": [
      "Instagram",
      "Facebook"
    ],
    "sourceUrl": "https://app.notion.com/p/426a68f2ee6e81c18e49fb5fd8f04170",
    "hasArtwork": true,
    "status": "draft"
  },
  {
    "id": "notion-427a68f2ee6e81b0ac4adf5759f02018",
    "title": "Extra 06 · Fitness Sticker Pack — Carousel + Pin",
    "date": "2026-12-05",
    "format": "Carousel",
    "hook": "Make your planner move.",
    "objective": "Freebie",
    "channels": [
      "Instagram",
      "Facebook",
      "Pinterest"
    ],
    "sourceUrl": "https://app.notion.com/p/427a68f2ee6e81b0ac4adf5759f02018",
    "hasArtwork": true,
    "status": "draft"
  },
  {
    "id": "notion-426a68f2ee6e81249c3bcdb5586337a2",
    "title": "07 · Make boring things cute",
    "date": "2026-12-06",
    "format": "Reel",
    "hook": "Life's too short for boring designs.",
    "objective": "Inspiración",
    "channels": [
      "Instagram",
      "Facebook"
    ],
    "sourceUrl": "https://app.notion.com/p/426a68f2ee6e81249c3bcdb5586337a2",
    "hasArtwork": false,
    "status": "draft"
  },
  {
    "id": "notion-427a68f2ee6e81f2abbcf3b2af724cae",
    "title": "Extra 07 · Mini Planner — Carousel + Pin",
    "date": "2026-12-06",
    "format": "Carousel",
    "hook": "A smaller plan for today.",
    "objective": "Freebie",
    "channels": [
      "Instagram",
      "Facebook",
      "Pinterest"
    ],
    "sourceUrl": "https://app.notion.com/p/427a68f2ee6e81f2abbcf3b2af724cae",
    "hasArtwork": true,
    "status": "draft"
  },
  {
    "id": "notion-426a68f2ee6e81329310c38845d85a37",
    "title": "08 · Monday mood",
    "date": "2026-12-07",
    "format": "Single post",
    "hook": "Mentally on the weekend. Physically on Monday.",
    "objective": "Humor",
    "channels": [
      "Instagram",
      "Facebook"
    ],
    "sourceUrl": "https://app.notion.com/p/426a68f2ee6e81329310c38845d85a37",
    "hasArtwork": true,
    "status": "draft"
  },
  {
    "id": "notion-427a68f2ee6e81408b6cfb42bca68462",
    "title": "Extra 08 · Social Media Manager Client Content Planner — Carousel + Pin",
    "date": "2026-12-07",
    "format": "Carousel",
    "hook": "Client content, in view.",
    "objective": "Freebie",
    "channels": [
      "Instagram",
      "Facebook",
      "Pinterest"
    ],
    "sourceUrl": "https://app.notion.com/p/427a68f2ee6e81408b6cfb42bca68462",
    "hasArtwork": true,
    "status": "draft"
  },
  {
    "id": "notion-426a68f2ee6e81229d73c2f80e153c4c",
    "title": "09 · Pick an imaginary order with me",
    "date": "2026-12-08",
    "format": "Reel",
    "hook": "Picking stickers for a cozy girl.",
    "objective": "Producto",
    "channels": [
      "Instagram",
      "Facebook"
    ],
    "sourceUrl": "https://app.notion.com/p/426a68f2ee6e81229d73c2f80e153c4c",
    "hasArtwork": false,
    "status": "draft"
  },
  {
    "id": "notion-427a68f2ee6e8126a046d01dfd3adcc9",
    "title": "Extra 09 · Monthly Content Planner — Carousel + Pin",
    "date": "2026-12-08",
    "format": "Carousel",
    "hook": "A month of ideas, organized.",
    "objective": "Freebie",
    "channels": [
      "Instagram",
      "Facebook",
      "Pinterest"
    ],
    "sourceUrl": "https://app.notion.com/p/427a68f2ee6e8126a046d01dfd3adcc9",
    "hasArtwork": true,
    "status": "draft"
  },
  {
    "id": "notion-426a68f2ee6e81ae981ddb2c2ae5bc3e",
    "title": "10 · Stickers que hablan por ti",
    "date": "2026-12-09",
    "format": "Single post",
    "hook": "Cuando un sticker dice exactamente lo que piensas.",
    "objective": "Producto",
    "channels": [
      "Instagram",
      "Facebook"
    ],
    "sourceUrl": "https://app.notion.com/p/426a68f2ee6e81ae981ddb2c2ae5bc3e",
    "hasArtwork": true,
    "status": "draft"
  },
  {
    "id": "notion-427a68f2ee6e810a9288e94f6d90865b",
    "title": "Extra 10 · 90’s Cartoon Stickers — Carousel + Pin",
    "date": "2026-12-09",
    "format": "Carousel",
    "hook": "Cartoon color, 90s mood.",
    "objective": "Freebie",
    "channels": [
      "Instagram",
      "Facebook",
      "Pinterest"
    ],
    "sourceUrl": "https://app.notion.com/p/427a68f2ee6e810a9288e94f6d90865b",
    "hasArtwork": true,
    "status": "draft"
  },
  {
    "id": "notion-426a68f2ee6e815aa41afae89e45897a",
    "title": "11 · 3 ways to use digital stickers",
    "date": "2026-12-10",
    "format": "Reel",
    "hook": "Bought digital stickers but don't know how to use them?",
    "objective": "Tutorial",
    "channels": [
      "Instagram",
      "Facebook"
    ],
    "sourceUrl": "https://app.notion.com/p/426a68f2ee6e815aa41afae89e45897a",
    "hasArtwork": false,
    "status": "draft"
  },
  {
    "id": "notion-427a68f2ee6e8190820ecf848a223893",
    "title": "Post 02 · Make this planner page yours",
    "date": "2026-12-10",
    "format": "Single post",
    "hook": "MAKE THIS PAGE YOURS",
    "objective": "Inspiración",
    "channels": [
      "Instagram",
      "Facebook",
      "Pinterest"
    ],
    "sourceUrl": "https://app.notion.com/p/427a68f2ee6e8190820ecf848a223893",
    "hasArtwork": true,
    "status": "draft"
  },
  {
    "id": "notion-426a68f2ee6e81628524c58bee6b0071",
    "title": "12 · Christmas creativity",
    "date": "2026-12-11",
    "format": "Single post",
    "hook": "Make the holidays a little cuter.",
    "objective": "Temporada",
    "channels": [
      "Instagram",
      "Facebook"
    ],
    "sourceUrl": "https://app.notion.com/p/426a68f2ee6e81628524c58bee6b0071",
    "hasArtwork": true,
    "status": "draft"
  },
  {
    "id": "notion-427a68f2ee6e81b1a291d4496a4e51ab",
    "title": "Post 02 · Wrap a little creativity",
    "date": "2026-12-11",
    "format": "Single post",
    "hook": "WRAP A LITTLE CREATIVITY",
    "objective": "Temporada",
    "channels": [
      "Instagram",
      "Facebook",
      "Pinterest"
    ],
    "sourceUrl": "https://app.notion.com/p/427a68f2ee6e81b1a291d4496a4e51ab",
    "hasArtwork": true,
    "status": "draft"
  },
  {
    "id": "notion-426a68f2ee6e816da385df776213ce83",
    "title": "13 · Sticker personality test",
    "date": "2026-12-12",
    "format": "Reel",
    "hook": "Pick your sticker personality.",
    "objective": "Interacción",
    "channels": [
      "Instagram",
      "Facebook"
    ],
    "sourceUrl": "https://app.notion.com/p/426a68f2ee6e816da385df776213ce83",
    "hasArtwork": false,
    "status": "draft"
  },
  {
    "id": "notion-427a68f2ee6e81f289f0ee32f0ff4785",
    "title": "Post 02 · Pick a color for today",
    "date": "2026-12-12",
    "format": "Single post",
    "hook": "PICK A COLOR FOR TODAY",
    "objective": "Interacción",
    "channels": [
      "Instagram",
      "Facebook",
      "Pinterest"
    ],
    "sourceUrl": "https://app.notion.com/p/427a68f2ee6e81f289f0ee32f0ff4785",
    "hasArtwork": true,
    "status": "draft"
  },
  {
    "id": "notion-426a68f2ee6e813aaacecdce8fdf321c",
    "title": "14 · 1,000+ little things to love",
    "date": "2026-12-13",
    "format": "Reel",
    "hook": "Finding your favorite sticker might be the hardest part.",
    "objective": "Venta",
    "channels": [
      "Instagram",
      "Facebook"
    ],
    "sourceUrl": "https://app.notion.com/p/426a68f2ee6e813aaacecdce8fdf321c",
    "hasArtwork": false,
    "status": "draft"
  },
  {
    "id": "notion-427a68f2ee6e81a6b4f9f0b675d54117",
    "title": "Post 02 · One tiny detail, big mood",
    "date": "2026-12-13",
    "format": "Single post",
    "hook": "ONE TINY DETAIL. BIG MOOD.",
    "objective": "Inspiración",
    "channels": [
      "Instagram",
      "Facebook",
      "Pinterest"
    ],
    "sourceUrl": "https://app.notion.com/p/427a68f2ee6e81a6b4f9f0b675d54117",
    "hasArtwork": true,
    "status": "draft"
  },
  {
    "id": "notion-427a68f2ee6e81efa7f4cb6d8ee48680",
    "title": "Post 01 · Your week in three little notes",
    "date": "2026-12-14",
    "format": "Single post",
    "hook": "YOUR WEEK, IN THREE NOTES",
    "objective": "Tutorial",
    "channels": [
      "Instagram",
      "Facebook",
      "Pinterest"
    ],
    "sourceUrl": "https://app.notion.com/p/427a68f2ee6e81efa7f4cb6d8ee48680",
    "hasArtwork": true,
    "status": "draft"
  },
  {
    "id": "notion-427a68f2ee6e81f3b155d3d21a3a5ed4",
    "title": "Post 02 · What is on your creative desk?",
    "date": "2026-12-14",
    "format": "Single post",
    "hook": "WHAT'S ON YOUR DESK?",
    "objective": "Interacción",
    "channels": [
      "Instagram",
      "Facebook"
    ],
    "sourceUrl": "https://app.notion.com/p/427a68f2ee6e81f3b155d3d21a3a5ed4",
    "hasArtwork": true,
    "status": "draft"
  },
  {
    "id": "notion-427a68f2ee6e8162a9a5fab1a90bc7db",
    "title": "Post 01 · A mini plan for today",
    "date": "2026-12-15",
    "format": "Single post",
    "hook": "A MINI PLAN FOR TODAY",
    "objective": "Freebie",
    "channels": [
      "Instagram",
      "Facebook",
      "Pinterest"
    ],
    "sourceUrl": "https://app.notion.com/p/427a68f2ee6e8162a9a5fab1a90bc7db",
    "hasArtwork": true,
    "status": "draft"
  },
  {
    "id": "notion-427a68f2ee6e81dc9ba0e68a11fcbe31",
    "title": "Post 02 · Behind every post is a little plan",
    "date": "2026-12-15",
    "format": "Single post",
    "hook": "A LITTLE PLAN BEHIND THE POST",
    "objective": "Inspiración",
    "channels": [
      "Instagram",
      "Facebook"
    ],
    "sourceUrl": "https://app.notion.com/p/427a68f2ee6e81dc9ba0e68a11fcbe31",
    "hasArtwork": true,
    "status": "draft"
  },
  {
    "id": "notion-427a68f2ee6e81669cddf18f5f598925",
    "title": "Post 01 · Build a page around one color",
    "date": "2026-12-16",
    "format": "Single post",
    "hook": "ONE COLOR. ONE WHOLE PAGE.",
    "objective": "Inspiración",
    "channels": [
      "Instagram",
      "Facebook",
      "Pinterest"
    ],
    "sourceUrl": "https://app.notion.com/p/427a68f2ee6e81669cddf18f5f598925",
    "hasArtwork": true,
    "status": "draft"
  },
  {
    "id": "notion-427a68f2ee6e81739edce88410f6ca67",
    "title": "Post 02 · Pink, yellow or lavender?",
    "date": "2026-12-16",
    "format": "Single post",
    "hook": "PINK, YELLOW OR LAVENDER?",
    "objective": "Interacción",
    "channels": [
      "Instagram",
      "Facebook"
    ],
    "sourceUrl": "https://app.notion.com/p/427a68f2ee6e81739edce88410f6ca67",
    "hasArtwork": true,
    "status": "draft"
  },
  {
    "id": "notion-427a68f2ee6e8132a7c9ff7e820d5c74",
    "title": "Post 01 · A checklist for busy days",
    "date": "2026-12-17",
    "format": "Single post",
    "hook": "A CHECKLIST FOR BUSY DAYS",
    "objective": "Tutorial",
    "channels": [
      "Instagram",
      "Facebook",
      "Pinterest"
    ],
    "sourceUrl": "https://app.notion.com/p/427a68f2ee6e8132a7c9ff7e820d5c74",
    "hasArtwork": true,
    "status": "draft"
  },
  {
    "id": "notion-427a68f2ee6e811cb051d4f810f1b315",
    "title": "Post 02 · The little wins count",
    "date": "2026-12-17",
    "format": "Single post",
    "hook": "THE LITTLE WINS COUNT",
    "objective": "Interacción",
    "channels": [
      "Instagram",
      "Facebook"
    ],
    "sourceUrl": "https://app.notion.com/p/427a68f2ee6e811cb051d4f810f1b315",
    "hasArtwork": true,
    "status": "draft"
  },
  {
    "id": "notion-427a68f2ee6e818f9485c6fd977ec6f3",
    "title": "Post 01 · Make space for a Friday reset",
    "date": "2026-12-18",
    "format": "Single post",
    "hook": "MAKE SPACE FOR A RESET",
    "objective": "Inspiración",
    "channels": [
      "Instagram",
      "Facebook",
      "Pinterest"
    ],
    "sourceUrl": "https://app.notion.com/p/427a68f2ee6e818f9485c6fd977ec6f3",
    "hasArtwork": true,
    "status": "draft"
  },
  {
    "id": "notion-427a68f2ee6e817da6f6e0d073bbab26",
    "title": "Post 02 · A one-page weekend project",
    "date": "2026-12-18",
    "format": "Single post",
    "hook": "ONE PAGE. YOUR WEEKEND PROJECT.",
    "objective": "Interacción",
    "channels": [
      "Instagram",
      "Facebook"
    ],
    "sourceUrl": "https://app.notion.com/p/427a68f2ee6e817da6f6e0d073bbab26",
    "hasArtwork": true,
    "status": "draft"
  },
  {
    "id": "notion-427a68f2ee6e8171ab44f9a9e87c53b1",
    "title": "Post 01 · What would you put in a mini planner?",
    "date": "2026-12-19",
    "format": "Single post",
    "hook": "WHAT GOES IN YOUR MINI PLAN?",
    "objective": "Freebie",
    "channels": [
      "Instagram",
      "Facebook",
      "Pinterest"
    ],
    "sourceUrl": "https://app.notion.com/p/427a68f2ee6e8171ab44f9a9e87c53b1",
    "hasArtwork": true,
    "status": "draft"
  },
  {
    "id": "notion-427a68f2ee6e81ae941bdea930594b66",
    "title": "Post 02 · A client content week at a glance",
    "date": "2026-12-19",
    "format": "Single post",
    "hook": "CLIENT CONTENT, AT A GLANCE",
    "objective": "Tutorial",
    "channels": [
      "Instagram",
      "Facebook"
    ],
    "sourceUrl": "https://app.notion.com/p/427a68f2ee6e81ae941bdea930594b66",
    "hasArtwork": true,
    "status": "draft"
  },
  {
    "id": "notion-427a68f2ee6e816abcc7cc540c097659",
    "title": "Post 01 · Sunday desk reset",
    "date": "2026-12-20",
    "format": "Single post",
    "hook": "SUNDAY DESK RESET",
    "objective": "Inspiración",
    "channels": [
      "Instagram",
      "Facebook",
      "Pinterest"
    ],
    "sourceUrl": "https://app.notion.com/p/427a68f2ee6e816abcc7cc540c097659",
    "hasArtwork": true,
    "status": "draft"
  },
  {
    "id": "notion-427a68f2ee6e814cb653fc314691f9bb",
    "title": "Post 02 · Cozy or colorful?",
    "date": "2026-12-20",
    "format": "Single post",
    "hook": "COZY OR COLORFUL?",
    "objective": "Interacción",
    "channels": [
      "Instagram",
      "Facebook"
    ],
    "sourceUrl": "https://app.notion.com/p/427a68f2ee6e814cb653fc314691f9bb",
    "hasArtwork": true,
    "status": "draft"
  },
  {
    "id": "notion-427a68f2ee6e81afa35fe47b15cfe321",
    "title": "Post 01 · Small moments deserve a page",
    "date": "2026-12-21",
    "format": "Single post",
    "hook": "SAVE A PAGE FOR THE LITTLE MOMENTS",
    "objective": "Inspiración",
    "channels": [
      "Instagram",
      "Facebook",
      "Pinterest"
    ],
    "sourceUrl": "https://app.notion.com/p/427a68f2ee6e81afa35fe47b15cfe321",
    "hasArtwork": true,
    "status": "draft"
  },
  {
    "id": "notion-427a68f2ee6e81888e74c72dfbd2d8eb",
    "title": "Post 02 · Three colors for a holiday page",
    "date": "2026-12-21",
    "format": "Single post",
    "hook": "THREE COLORS FOR A HOLIDAY PAGE",
    "objective": "Temporada",
    "channels": [
      "Instagram",
      "Facebook"
    ],
    "sourceUrl": "https://app.notion.com/p/427a68f2ee6e81888e74c72dfbd2d8eb",
    "hasArtwork": true,
    "status": "draft"
  },
  {
    "id": "notion-427a68f2ee6e81f7ae63d0cf2c3378d0",
    "title": "Post 01 · Start your content week with three steps",
    "date": "2026-12-22",
    "format": "Single post",
    "hook": "START YOUR CONTENT WEEK HERE",
    "objective": "Tutorial",
    "channels": [
      "Instagram",
      "Facebook",
      "Pinterest"
    ],
    "sourceUrl": "https://app.notion.com/p/427a68f2ee6e81f7ae63d0cf2c3378d0",
    "hasArtwork": true,
    "status": "draft"
  },
  {
    "id": "notion-427a68f2ee6e814dbcbbc5939465ea7c",
    "title": "Post 02 · Save one idea for later",
    "date": "2026-12-22",
    "format": "Single post",
    "hook": "SAVE ONE IDEA FOR LATER",
    "objective": "Interacción",
    "channels": [
      "Instagram",
      "Facebook"
    ],
    "sourceUrl": "https://app.notion.com/p/427a68f2ee6e814dbcbbc5939465ea7c",
    "hasArtwork": true,
    "status": "draft"
  },
  {
    "id": "notion-427a68f2ee6e814bb86ac0e5c27679c7",
    "title": "Post 01 · Tonight's little creative pause",
    "date": "2026-12-23",
    "format": "Single post",
    "hook": "TAKE A LITTLE CREATIVE PAUSE",
    "objective": "Temporada",
    "channels": [
      "Instagram",
      "Facebook",
      "Pinterest"
    ],
    "sourceUrl": "https://app.notion.com/p/427a68f2ee6e814bb86ac0e5c27679c7",
    "hasArtwork": true,
    "status": "draft"
  },
  {
    "id": "notion-427a68f2ee6e811bb69ae5f1c8e1dfb1",
    "title": "Post 02 · A page for the in-between moments",
    "date": "2026-12-23",
    "format": "Single post",
    "hook": "A PAGE FOR THE IN-BETWEEN",
    "objective": "Inspiración",
    "channels": [
      "Instagram",
      "Facebook"
    ],
    "sourceUrl": "https://app.notion.com/p/427a68f2ee6e811bb69ae5f1c8e1dfb1",
    "hasArtwork": true,
    "status": "draft"
  },
  {
    "id": "notion-427a68f2ee6e810cbd2ccb66f887b48d",
    "title": "Post 01 · A little holiday sparkle",
    "date": "2026-12-24",
    "format": "Single post",
    "hook": "A LITTLE HOLIDAY SPARKLE",
    "objective": "Temporada",
    "channels": [
      "Instagram",
      "Facebook",
      "Pinterest"
    ],
    "sourceUrl": "https://app.notion.com/p/427a68f2ee6e810cbd2ccb66f887b48d",
    "hasArtwork": true,
    "status": "draft"
  },
  {
    "id": "notion-427a68f2ee6e81db9f76c94505940ea6",
    "title": "Post 02 · Digital stationery makes a sweet little gift",
    "date": "2026-12-24",
    "format": "Single post",
    "hook": "A LITTLE GIFT FOR CREATIVE DAYS",
    "objective": "Producto",
    "channels": [
      "Instagram",
      "Facebook"
    ],
    "sourceUrl": "https://app.notion.com/p/427a68f2ee6e81db9f76c94505940ea6",
    "hasArtwork": true,
    "status": "draft"
  },
  {
    "id": "notion-427a68f2ee6e814591b9f4007f0c4809",
    "title": "Post 01 · Make something just for fun",
    "date": "2026-12-25",
    "format": "Single post",
    "hook": "MAKE SOMETHING JUST FOR FUN",
    "objective": "Inspiración",
    "channels": [
      "Instagram",
      "Facebook",
      "Pinterest"
    ],
    "sourceUrl": "https://app.notion.com/p/427a68f2ee6e814591b9f4007f0c4809",
    "hasArtwork": true,
    "status": "draft"
  },
  {
    "id": "notion-427a68f2ee6e8169bb09f77e4b8fca65",
    "title": "Post 02 · What are you creating today?",
    "date": "2026-12-25",
    "format": "Single post",
    "hook": "WHAT ARE YOU MAKING TODAY?",
    "objective": "Interacción",
    "channels": [
      "Instagram",
      "Facebook"
    ],
    "sourceUrl": "https://app.notion.com/p/427a68f2ee6e8169bb09f77e4b8fca65",
    "hasArtwork": true,
    "status": "draft"
  },
  {
    "id": "notion-427a68f2ee6e81b08eebf33f05d9c17c",
    "title": "Post 01 · No rush, just one small plan",
    "date": "2026-12-26",
    "format": "Single post",
    "hook": "NO RUSH. ONE SMALL PLAN.",
    "objective": "Inspiración",
    "channels": [
      "Instagram",
      "Facebook",
      "Pinterest"
    ],
    "sourceUrl": "https://app.notion.com/p/427a68f2ee6e81b08eebf33f05d9c17c",
    "hasArtwork": true,
    "status": "draft"
  },
  {
    "id": "notion-427a68f2ee6e812088fad9aba87cfc1d",
    "title": "Post 02 · What is your December color?",
    "date": "2026-12-26",
    "format": "Single post",
    "hook": "WHAT COLOR WAS YOUR DECEMBER?",
    "objective": "Interacción",
    "channels": [
      "Instagram",
      "Facebook"
    ],
    "sourceUrl": "https://app.notion.com/p/427a68f2ee6e812088fad9aba87cfc1d",
    "hasArtwork": true,
    "status": "draft"
  },
  {
    "id": "notion-427a68f2ee6e81ae8ff9e8bbd8dce26d",
    "title": "Post 01 · Ready for a fresh week",
    "date": "2026-12-27",
    "format": "Single post",
    "hook": "READY FOR A FRESH WEEK?",
    "objective": "Tutorial",
    "channels": [
      "Instagram",
      "Facebook",
      "Pinterest"
    ],
    "sourceUrl": "https://app.notion.com/p/427a68f2ee6e81ae8ff9e8bbd8dce26d",
    "hasArtwork": true,
    "status": "draft"
  },
  {
    "id": "notion-427a68f2ee6e810b92d7d8b3f82109d2",
    "title": "Post 02 · Daily tasks, habits and notes",
    "date": "2026-12-27",
    "format": "Single post",
    "hook": "THREE LITTLE THINGS, ONE MINI PLAN",
    "objective": "Freebie",
    "channels": [
      "Instagram",
      "Facebook"
    ],
    "sourceUrl": "https://app.notion.com/p/427a68f2ee6e810b92d7d8b3f82109d2",
    "hasArtwork": true,
    "status": "draft"
  },
  {
    "id": "notion-427a68f2ee6e8114b7bcc5f48d98c16a",
    "title": "Post 01 · 23 editable pages for client content",
    "date": "2026-12-28",
    "format": "Single post",
    "hook": "CLIENT CONTENT, IN ONE PLACE",
    "objective": "Freebie",
    "channels": [
      "Instagram",
      "Facebook",
      "Pinterest"
    ],
    "sourceUrl": "https://app.notion.com/p/427a68f2ee6e8114b7bcc5f48d98c16a",
    "hasArtwork": true,
    "status": "draft"
  },
  {
    "id": "notion-427a68f2ee6e814f8ee2f7945fb1318b",
    "title": "Post 02 · What do you track for client content?",
    "date": "2026-12-28",
    "format": "Single post",
    "hook": "WHAT DO YOU TRACK FOR CLIENTS?",
    "objective": "Interacción",
    "channels": [
      "Instagram",
      "Facebook"
    ],
    "sourceUrl": "https://app.notion.com/p/427a68f2ee6e814f8ee2f7945fb1318b",
    "hasArtwork": true,
    "status": "draft"
  },
  {
    "id": "notion-427a68f2ee6e8155809bd17db69d74bd",
    "title": "Post 01 · Keep the good ideas close",
    "date": "2026-12-29",
    "format": "Single post",
    "hook": "KEEP THE GOOD IDEAS CLOSE",
    "objective": "Inspiración",
    "channels": [
      "Instagram",
      "Facebook",
      "Pinterest"
    ],
    "sourceUrl": "https://app.notion.com/p/427a68f2ee6e8155809bd17db69d74bd",
    "hasArtwork": true,
    "status": "draft"
  },
  {
    "id": "notion-427a68f2ee6e81719c4ddc79ae25b1ef",
    "title": "Post 02 · A little December page recap",
    "date": "2026-12-29",
    "format": "Single post",
    "hook": "YOUR DECEMBER, ONE PAGE",
    "objective": "Interacción",
    "channels": [
      "Instagram",
      "Facebook"
    ],
    "sourceUrl": "https://app.notion.com/p/427a68f2ee6e81719c4ddc79ae25b1ef",
    "hasArtwork": true,
    "status": "draft"
  },
  {
    "id": "notion-427a68f2ee6e814aa107dba118e3ca71",
    "title": "Post 01 · Give next month a little shape",
    "date": "2026-12-30",
    "format": "Single post",
    "hook": "MAP OUT YOUR CONTENT MONTH",
    "objective": "Freebie",
    "channels": [
      "Instagram",
      "Facebook",
      "Pinterest"
    ],
    "sourceUrl": "https://app.notion.com/p/427a68f2ee6e814aa107dba118e3ca71",
    "hasArtwork": true,
    "status": "draft"
  },
  {
    "id": "notion-427a68f2ee6e8144bc84d8bbcb85727a",
    "title": "Post 02 · One last content note",
    "date": "2026-12-30",
    "format": "Single post",
    "hook": "ONE LAST CONTENT NOTE",
    "objective": "Interacción",
    "channels": [
      "Instagram",
      "Facebook"
    ],
    "sourceUrl": "https://app.notion.com/p/427a68f2ee6e8144bc84d8bbcb85727a",
    "hasArtwork": true,
    "status": "draft"
  },
  {
    "id": "notion-427a68f2ee6e810cbf01e2faa1e90eaf",
    "title": "Post 01 · Cheers to a new creative page",
    "date": "2026-12-31",
    "format": "Single post",
    "hook": "CHEERS TO A NEW CREATIVE PAGE",
    "objective": "Temporada",
    "channels": [
      "Instagram",
      "Facebook",
      "Pinterest"
    ],
    "sourceUrl": "https://app.notion.com/p/427a68f2ee6e810cbf01e2faa1e90eaf",
    "hasArtwork": true,
    "status": "draft"
  },
  {
    "id": "notion-427a68f2ee6e81309b4eeb54aca1a7fc",
    "title": "Post 02 · Your first creative idea for 2027",
    "date": "2026-12-31",
    "format": "Single post",
    "hook": "WHAT WILL YOU MAKE IN 2027?",
    "objective": "Interacción",
    "channels": [
      "Instagram",
      "Facebook"
    ],
    "sourceUrl": "https://app.notion.com/p/427a68f2ee6e81309b4eeb54aca1a7fc",
    "hasArtwork": true,
    "status": "draft"
  }
];

const STORAGE_KEY = "pinpilot.instagram-drafts.pop-and-peel.v1";
export const readInstagramDrafts = (): InstagramDraft[] => {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) return POP_AND_PEEL_INSTAGRAM_IMPORT;
    const parsed: unknown = JSON.parse(saved);
    if (!Array.isArray(parsed)) return POP_AND_PEEL_INSTAGRAM_IMPORT;
    const savedById = new Map((parsed as InstagramDraft[]).map(post => [post.id, post]));
    return POP_AND_PEEL_INSTAGRAM_IMPORT.map(post => ({ ...post, ...savedById.get(post.id) }));
  } catch { return POP_AND_PEEL_INSTAGRAM_IMPORT; }
};
export const saveInstagramDrafts = (posts: InstagramDraft[]) => {
  try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(posts)); return true; }
  catch { return false; }
};
