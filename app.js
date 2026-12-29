(() => {
  "use strict";

  const STORAGE_KEY = "chromaflow_state_v1";

  const ROLES = [
    { key: "primary", label: "Primary Brand", hint: "CTAs & links" },
    { key: "accent", label: "Secondary / Accent", hint: "Badges & highlights" },
    { key: "bg", label: "Background", hint: "Page canvas" },
    { key: "surface", label: "Surface / Card", hint: "Cards & panels" },
    { key: "text", label: "Text", hint: "Headings & body" },
  ];

  const ICONS = {
    copy: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>`,
    check: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>`,
    lock: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>`,
    unlock: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 9.9-1"></path></svg>`,
    edit: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4Z"></path></svg>`,
  };

  /* ==================== Industry Profiles for URL Recommender ==================== */
  const INDUSTRY_PROFILES = {
    tech: {
      label: "Tech / SaaS",
      keywords: [
        "tech", "saas", "software", "app", "cloud", "ai", "ml", "dev", "api", "code",
        "data", "analytics", "platform", "dashboard", "cyber", "stripe", "linear",
        "vercel", "github", "notion", "slack", "figma", "digital", "automation", "io",
        "compute", "server", "hosting", "web", "bot", "workflow", "crm", "sdk",
      ],
      explanation:
        "Clean blues and crisp neutral whites build trust and clarity for a SaaS/Tech interface while keeping primary CTAs immediately prominent.",
      preview: {
        brand: "Northstar",
        tagline: "Modern cloud workspace",
        headline: "Simple software built for focused teams.",
        subtitle:
          "Ship faster with clean workflows, crisp readability, and focused calls to action designed for modern SaaS products.",
      },
      light: [
        { primary: "#2563EB", accent: "#0D9488", bg: "#F6F8FC", surface: "#FFFFFF", text: "#0F172A" },
        { primary: "#4F46E5", accent: "#06B6D4", bg: "#F7F8FC", surface: "#FFFFFF", text: "#111827" },
        { primary: "#0284C7", accent: "#6366F1", bg: "#F4F8FB", surface: "#FFFFFF", text: "#0C1A2B" },
      ],
      dark: [
        { primary: "#60A5FA", accent: "#2DD4BF", bg: "#0B1120", surface: "#131C31", text: "#F1F5F9" },
        { primary: "#818CF8", accent: "#38BDF8", bg: "#0F111A", surface: "#181C2A", text: "#F3F4F6" },
      ],
    },
    bakery: {
      label: "Bakery / Food",
      keywords: [
        "bakery", "bake", "bread", "cake", "pastry", "cafe", "coffee", "espresso",
        "roast", "food", "restaurant", "bistro", "kitchen", "recipe", "chef", "menu",
        "dine", "pizza", "burger", "sweet", "chocolate", "cookie", "tea", "matcha",
        "brunch", "deli", "culinary", "catering", "organicfood", "taste", "flavor",
      ],
      explanation:
        "Warm terracotta, toasted caramel, and creamy off-whites evoke freshly baked goods and cozy hospitality while keeping menus inviting and easy to read.",
      preview: {
        brand: "Hearth & Crumb",
        tagline: "Small-batch artisan bakery",
        headline: "Warm sourdough & seasonal pastries daily.",
        subtitle:
          "Soft cream surfaces paired with rich espresso ink and appetizing terracotta accents make menus and orders feel effortless.",
      },
      light: [
        { primary: "#B4532A", accent: "#D97706", bg: "#FBF7F2", surface: "#FFFDF9", text: "#2C1D16" },
        { primary: "#9A3412", accent: "#6B8E5B", bg: "#FAF5EE", surface: "#FFFFFF", text: "#291C14" },
        { primary: "#C2410C", accent: "#E09F3E", bg: "#FDF8F3", surface: "#FFFFFF", text: "#2B1B15" },
      ],
      dark: [
        { primary: "#F59E0B", accent: "#FB923C", bg: "#1C1410", surface: "#281D17", text: "#FAF3EB" },
        { primary: "#EA8A5D", accent: "#A3B18A", bg: "#191311", surface: "#251D19", text: "#F8F1E7" },
      ],
    },
    eco: {
      label: "Eco / Nature",
      keywords: [
        "eco", "green", "nature", "forest", "plant", "garden", "organic", "earth",
        "climate", "solar", "sustain", "sustainability", "leaf", "botanic", "farm",
        "fresh", "bio", "seed", "flora", "tree", "carbon", "cleanenergy", "outdoor",
        "compost", "zero", "reuse", "recycle", "meadow",
      ],
      explanation:
        "Grounded forest greens, soft sage tints, and warm natural whites reflect sustainability, balance, and authenticity without overwhelming the reader.",
      preview: {
        brand: "Verdant",
        tagline: "Low-impact everyday goods",
        headline: "Thoughtful essentials rooted in nature.",
        subtitle:
          "Calm botanical greens and airy off-white cards reinforce environmental trust while keeping stories crisp and legible.",
      },
      light: [
        { primary: "#2F6F4E", accent: "#C97A3D", bg: "#F4F7F4", surface: "#FFFFFF", text: "#16241B" },
        { primary: "#3A5A40", accent: "#A3B18A", bg: "#F6F7F2", surface: "#FFFEFB", text: "#1B261C" },
        { primary: "#15803D", accent: "#0E7490", bg: "#F2F8F4", surface: "#FFFFFF", text: "#122419" },
      ],
      dark: [
        { primary: "#4ADE80", accent: "#D4A373", bg: "#0E1712", surface: "#16241C", text: "#EFF6F1" },
        { primary: "#74C69D", accent: "#E9C46A", bg: "#111813", surface: "#1A251D", text: "#EDF4EF" },
      ],
    },
    healthcare: {
      label: "Healthcare",
      keywords: [
        "health", "care", "med", "medical", "clinic", "hospital", "dental", "doctor",
        "pharma", "wellness", "therapy", "mental", "patient", "nurse", "rehab",
        "nutrition", "vital", "diagnostic", "telehealth", "pediatric", "mind", "calm",
        "physio", "sleep", "mindful",
      ],
      explanation:
        "Soothing teals, calm sky blues, and generous light surfaces lower visual stress and communicate clinical reliability and care.",
      preview: {
        brand: "ClearCare",
        tagline: "Calm, connected healthcare",
        headline: "Modern care centered around every patient.",
        subtitle:
          "Serene teal actions and high-contrast slate typography make appointments, plans, and health guidance reassuring and simple.",
      },
      light: [
        { primary: "#0F766E", accent: "#0284C7", bg: "#F3F9F9", surface: "#FFFFFF", text: "#0F2629" },
        { primary: "#0369A1", accent: "#14B8A6", bg: "#F4F9FC", surface: "#FFFFFF", text: "#0D2130" },
      ],
      dark: [
        { primary: "#2DD4BF", accent: "#38BDF8", bg: "#091719", surface: "#112427", text: "#ECFDF9" },
        { primary: "#5EEAD4", accent: "#818CF8", bg: "#0B151E", surface: "#13212E", text: "#F0F9FF" },
      ],
    },
    finance: {
      label: "Finance",
      keywords: [
        "bank", "fin", "fintech", "pay", "payment", "invest", "wealth", "capital",
        "fund", "credit", "insure", "insurance", "money", "trade", "tax", "ledger",
        "vault", "treasury", "loan", "mortgage", "wallet", "finance", "accounting",
        "budget", "saving",
      ],
      explanation:
        "Deep navy and emerald accents convey stability, security, and clarity—ideal for dashboards, pricing tables, and high-trust financial flows.",
      preview: {
        brand: "Meridian",
        tagline: "Smart financial clarity",
        headline: "Manage cash flow with total confidence.",
        subtitle:
          "Structured navy anchors, crisp white surfaces, and restrained emerald highlights keep key numbers clear at a glance.",
      },
      light: [
        { primary: "#1E3A5F", accent: "#059669", bg: "#F5F7FA", surface: "#FFFFFF", text: "#0F172A" },
        { primary: "#0F4C5C", accent: "#D97706", bg: "#F6F8F9", surface: "#FFFFFF", text: "#101E26" },
      ],
      dark: [
        { primary: "#34D399", accent: "#60A5FA", bg: "#0B111B", surface: "#141D2B", text: "#F1F5F9" },
        { primary: "#93C5FD", accent: "#10B981", bg: "#0D131E", surface: "#161F2F", text: "#F3F6FA" },
      ],
    },
    creative: {
      label: "Portfolio / Creative",
      keywords: [
        "portfolio", "design", "creative", "art", "photo", "photography", "film",
        "video", "music", "agency", "brand", "studio", "gallery", "architect",
        "editorial", "type", "ux", "ui", "blog", "writer", "author", "illustrator",
        "artist", "craft", "ceramic", "minimalist",
      ],
      explanation:
        "Confident editorial contrast paired with an expressive brand accent gives creative work room to breathe while keeping navigation unmistakably refined.",
      preview: {
        brand: "Atelier",
        tagline: "Independent design studio",
        headline: "Interfaces, identity, and visual storytelling.",
        subtitle:
          "Balanced gallery neutrals keep case studies front and center while a single confident accent draws focus to key inquiries.",
      },
      light: [
        { primary: "#6D3B8E", accent: "#E06D53", bg: "#F8F6F8", surface: "#FFFFFF", text: "#1F1724" },
        { primary: "#18181B", accent: "#D94848", bg: "#F7F6F3", surface: "#FFFFFF", text: "#18181B" },
        { primary: "#3F4E6C", accent: "#D4845C", bg: "#F7F6F4", surface: "#FFFFFF", text: "#1B1F27" },
      ],
      dark: [
        { primary: "#C084FC", accent: "#FB7185", bg: "#120F17", surface: "#1D1824", text: "#F7F3FA" },
        { primary: "#F4F4F5", accent: "#F97316", bg: "#111112", surface: "#1B1B1E", text: "#F4F4F5" },
      ],
    },
    ecommerce: {
      label: "Retail / Fashion",
      keywords: [
        "shop", "store", "buy", "cart", "wear", "fashion", "boutique", "style",
        "beauty", "skin", "skincare", "glow", "luxe", "luxury", "home", "decor",
        "furniture", "market", "jewelry", "cosmetic", "product", "brandshop", "merch",
      ],
      explanation:
        "Warm alabaster backgrounds and refined rose-clay or espresso accents frame product photography cleanly and elevate add-to-cart buttons.",
      preview: {
        brand: "Solstice",
        tagline: "Curated everyday objects",
        headline: "Timeless pieces designed to live with you.",
        subtitle:
          "Soft neutral canvases let imagery shine while tasteful accent buttons guide shoppers seamlessly from browse to checkout.",
      },
      light: [
        { primary: "#9D4B5E", accent: "#C68B59", bg: "#FAF7F6", surface: "#FFFFFF", text: "#26181C" },
        { primary: "#292524", accent: "#B87D5B", bg: "#F8F6F2", surface: "#FFFFFF", text: "#1C1917" },
      ],
      dark: [
        { primary: "#F0ABBC", accent: "#E0B187", bg: "#161113", surface: "#221A1D", text: "#FAF5F6" },
        { primary: "#E5C1A1", accent: "#F472B6", bg: "#141211", surface: "#1F1C1A", text: "#F8F6F4" },
      ],
    },
    education: {
      label: "Education",
      keywords: [
        "edu", "learn", "learning", "course", "school", "academy", "tutor", "study",
        "book", "wiki", "docs", "university", "college", "class", "quiz", "lesson",
        "research", "training", "library", "read", "math", "science", "student",
      ],
      explanation:
        "Trustworthy cobalt blue with an optimistic amber accent encourages curiosity, highlights progress, and supports long-form reading comfort.",
      preview: {
        brand: "Brightpath",
        tagline: "Structured learning platform",
        headline: "Learn practical skills at your own pace.",
        subtitle:
          "Calm reading surfaces and lively progress accents keep lessons engaging across both desktop study sessions and mobile review.",
      },
      light: [
        { primary: "#1D4ED8", accent: "#D97706", bg: "#F7F8FC", surface: "#FFFFFF", text: "#141B2D" },
        { primary: "#3730A3", accent: "#0D9488", bg: "#F6F7FB", surface: "#FFFFFF", text: "#15162B" },
      ],
      dark: [
        { primary: "#60A5FA", accent: "#FBBF24", bg: "#0E1320", surface: "#171F33", text: "#F1F5F9" },
        { primary: "#A5B4FC", accent: "#2DD4BF", bg: "#101222", surface: "#191C33", text: "#F2F3FA" },
      ],
    },
    travel: {
      label: "Travel / Outdoors",
      keywords: [
        "travel", "trip", "hotel", "stay", "flight", "tour", "adventure", "camp",
        "coastal", "beach", "surf", "map", "explore", "mountain", "trail", "resort",
        "voyage", "booking", "airline", "island", "hiking", "journey", "guide",
      ],
      explanation:
        "Oceanic blues paired with sunlit coral capture a sense of adventure and openness while maintaining crisp legibility for dates and bookings.",
      preview: {
        brand: "Wayfinder",
        tagline: "Effortless trip planning",
        headline: "Discover coastal escapes & hidden trails.",
        subtitle:
          "Breezy horizon blues and crisp sunlit highlights give itineraries and travel cards a fresh, open atmosphere.",
      },
      light: [
        { primary: "#0E7490", accent: "#E06D47", bg: "#F4F9FA", surface: "#FFFFFF", text: "#10242B" },
        { primary: "#0284C7", accent: "#F59E0B", bg: "#F4F8FB", surface: "#FFFFFF", text: "#0F2233" },
      ],
      dark: [
        { primary: "#22D3EE", accent: "#FB923C", bg: "#091519", surface: "#112229", text: "#ECFAFD" },
        { primary: "#38BDF8", accent: "#FCD34D", bg: "#0A1520", surface: "#132333", text: "#F0F9FF" },
      ],
    },
  };

  /* ==================== Colour Math Helpers ==================== */
  const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
  const wrapHue = (h) => ((h % 360) + 360) % 360;
  const rand = (min, max) => min + Math.random() * (max - min);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  function normalizeHex(hex) {
    if (typeof hex !== "string") return "#000000";
    let clean = hex.trim().replace(/^#/, "");
    if (clean.length === 3) {
      clean = clean
        .split("")
        .map((c) => c + c)
        .join("");
    }
    if (!/^[0-9a-fA-F]{6}$/.test(clean)) return "#000000";
    return "#" + clean.toUpperCase();
  }

  function hexToRgb(hex) {
    const h = normalizeHex(hex).slice(1);
    return {
      r: parseInt(h.slice(0, 2), 16),
      g: parseInt(h.slice(2, 4), 16),
      b: parseInt(h.slice(4, 6), 16),
    };
  }

  function rgbToHex(r, g, b) {
    const toHex = (v) => clamp(Math.round(v), 0, 255).toString(16).padStart(2, "0");
    return ("#" + toHex(r) + toHex(g) + toHex(b)).toUpperCase();
  }

  function rgbToHsl(r, g, b) {
    const rn = r / 255;
    const gn = g / 255;
    const bn = b / 255;
    const max = Math.max(rn, gn, bn);
    const min = Math.min(rn, gn, bn);
    const l = (max + min) / 2;
    let h = 0;
    let s = 0;

    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case rn:
          h = (gn - bn) / d + (gn < bn ? 6 : 0);
          break;
        case gn:
          h = (bn - rn) / d + 2;
          break;
        case bn:
          h = (rn - gn) / d + 4;
          break;
      }
      h *= 60;
    }

    return { h: Math.round(h), s: Math.round(s * 100), l: Math.round(l * 100) };
  }

  function hslToRgb(h, s, l) {
    const hn = wrapHue(h) / 360;
    const sn = clamp(s, 0, 100) / 100;
    const ln = clamp(l, 0, 100) / 100;

    if (sn === 0) {
      const val = Math.round(ln * 255);
      return { r: val, g: val, b: val };
    }

    const q = ln < 0.5 ? ln * (1 + sn) : ln + sn - ln * sn;
    const p = 2 * ln - q;
    const hue2rgb = (t) => {
      let tt = t;
      if (tt < 0) tt += 1;
      if (tt > 1) tt -= 1;
      if (tt < 1 / 6) return p + (q - p) * 6 * tt;
      if (tt < 1 / 2) return q;
      if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
      return p;
    };

    return {
      r: Math.round(hue2rgb(hn + 1 / 3) * 255),
      g: Math.round(hue2rgb(hn) * 255),
      b: Math.round(hue2rgb(hn - 1 / 3) * 255),
    };
  }

  function hslToHex(h, s, l) {
    const { r, g, b } = hslToRgb(h, s, l);
    return rgbToHex(r, g, b);
  }

  function hexToHsl(hex) {
    const { r, g, b } = hexToRgb(hex);
    return rgbToHsl(r, g, b);
  }

  function hexToRgba(hex, alpha) {
    const { r, g, b } = hexToRgb(hex);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  function mixHex(hexA, hexB, weightB) {
    const a = hexToRgb(hexA);
    const b = hexToRgb(hexB);
    const w = clamp(weightB, 0, 1);
    return rgbToHex(
      a.r + (b.r - a.r) * w,
      a.g + (b.g - a.g) * w,
      a.b + (b.b - a.b) * w
    );
  }

  function getLuminance(hex) {
    const { r, g, b } = hexToRgb(hex);
    const channel = (v) => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
  }

  function getContrastRatio(hexA, hexB) {
    const l1 = getLuminance(hexA);
    const l2 = getLuminance(hexB);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  }

  function getReadableOnColor(bgHex) {
    return getContrastRatio(bgHex, "#FFFFFF") >= getContrastRatio(bgHex, "#111318")
      ? "#FFFFFF"
      : "#111318";
  }

  function isLightColor(hex) {
    return getLuminance(hex) > 0.35;
  }

  /* ==================== Harmony Generator ==================== */
  function generateHarmonyColors(harmony, mode, currentColors, locked) {
    const isDark = mode === "dark";

    // Pick base hue, anchored around locked primary/accent if available
    let baseHue = Math.floor(Math.random() * 360);
    if (harmony === "earthy") {
      baseHue = pick([rand(16, 42), rand(92, 146), rand(180, 206)]);
    }
    if (locked.primary) {
      baseHue = hexToHsl(currentColors.primary).h;
    } else if (locked.accent) {
      baseHue = wrapHue(hexToHsl(currentColors.accent).h - 140);
    }

    let accentHue;
    let primary;
    let accent;
    let bg;
    let surface;
    let text;

    switch (harmony) {
      case "analogous":
        accentHue = wrapHue(baseHue + pick([28, 36, -28, -36]));
        primary = isDark ? hslToHex(baseHue, rand(68, 86), rand(62, 72)) : hslToHex(baseHue, rand(62, 82), rand(40, 50));
        accent = isDark ? hslToHex(accentHue, rand(60, 80), rand(58, 68)) : hslToHex(accentHue, rand(58, 78), rand(44, 54));
        bg = isDark ? hslToHex(baseHue, 24, rand(7, 10)) : hslToHex(baseHue, 26, rand(95, 98));
        surface = isDark ? hslToHex(baseHue, 20, rand(12, 16)) : "#FFFFFF";
        text = isDark ? hslToHex(baseHue, 16, 95) : hslToHex(baseHue, 30, 12);
        break;

      case "complementary":
        accentHue = wrapHue(baseHue + 180 + rand(-10, 10));
        primary = isDark ? hslToHex(baseHue, rand(68, 88), rand(62, 72)) : hslToHex(baseHue, rand(64, 84), rand(40, 50));
        accent = isDark ? hslToHex(accentHue, rand(62, 84), rand(58, 68)) : hslToHex(accentHue, rand(60, 82), rand(44, 54));
        bg = isDark ? hslToHex(baseHue, 20, rand(7, 10)) : hslToHex(baseHue, 20, rand(95, 98));
        surface = isDark ? hslToHex(baseHue, 18, rand(12, 16)) : "#FFFFFF";
        text = isDark ? hslToHex(baseHue, 12, 95) : hslToHex(baseHue, 26, 12);
        break;

      case "triadic":
        accentHue = wrapHue(baseHue + pick([120, 240]) + rand(-8, 8));
        primary = isDark ? hslToHex(baseHue, rand(66, 86), rand(62, 72)) : hslToHex(baseHue, rand(60, 80), rand(40, 50));
        accent = isDark ? hslToHex(accentHue, rand(62, 82), rand(58, 68)) : hslToHex(accentHue, rand(58, 78), rand(44, 54));
        bg = isDark ? hslToHex(baseHue, 18, rand(7, 10)) : hslToHex(baseHue, 18, rand(96, 98));
        surface = isDark ? hslToHex(baseHue, 16, rand(12, 16)) : "#FFFFFF";
        text = isDark ? hslToHex(baseHue, 12, 95) : hslToHex(baseHue, 24, 12);
        break;

      case "monochromatic":
        accentHue = wrapHue(baseHue + rand(-6, 6));
        primary = isDark ? hslToHex(baseHue, rand(60, 82), rand(66, 76)) : hslToHex(baseHue, rand(56, 76), rand(34, 44));
        accent = isDark ? hslToHex(accentHue, rand(36, 54), rand(52, 62)) : hslToHex(accentHue, rand(36, 54), rand(52, 62));
        bg = isDark ? hslToHex(baseHue, 22, rand(7, 10)) : hslToHex(baseHue, 26, rand(95, 97));
        surface = isDark ? hslToHex(baseHue, 18, rand(12, 16)) : "#FFFFFF";
        text = isDark ? hslToHex(baseHue, 14, 95) : hslToHex(baseHue, 34, 12);
        break;

      case "pastel":
        accentHue = wrapHue(baseHue + pick([45, 130, 180, -45]));
        primary = isDark ? hslToHex(baseHue, rand(58, 74), rand(76, 84)) : hslToHex(baseHue, rand(52, 68), rand(62, 70));
        accent = isDark ? hslToHex(accentHue, rand(52, 68), rand(74, 82)) : hslToHex(accentHue, rand(50, 66), rand(66, 74));
        bg = isDark ? hslToHex(baseHue, 20, rand(9, 12)) : hslToHex(baseHue, 36, rand(95, 98));
        surface = isDark ? hslToHex(baseHue, 18, rand(14, 18)) : "#FFFFFF";
        text = isDark ? hslToHex(baseHue, 18, 94) : hslToHex(baseHue, 26, 17);
        break;

      case "earthy":
      default: {
        const earthyPairs = [
          [22, 118],
          [32, 148],
          [136, 26],
          [18, 186],
          [104, 34],
        ];
        const pair = pick(earthyPairs);
        const h1 = locked.primary ? baseHue : pair[0] + rand(-8, 8);
        const h2 = pair[1] + rand(-10, 10);
        primary = isDark ? hslToHex(h1, rand(38, 56), rand(62, 72)) : hslToHex(h1, rand(36, 54), rand(34, 44));
        accent = isDark ? hslToHex(h2, rand(34, 52), rand(58, 68)) : hslToHex(h2, rand(30, 48), rand(44, 54));
        bg = isDark ? hslToHex(30, 16, rand(8, 11)) : hslToHex(36, rand(24, 38), rand(95, 97));
        surface = isDark ? hslToHex(30, 14, rand(13, 17)) : "#FFFDF9";
        text = isDark ? hslToHex(36, 22, 93) : hslToHex(24, 28, 14);
        break;
      }
    }

    const next = { primary, accent, bg, surface, text };
    for (const role of ROLES) {
      if (locked[role.key]) {
        next[role.key] = normalizeHex(currentColors[role.key]);
      }
    }

    // Guarantee accessible readability for unlocked Text against Background
    if (!locked.text && getContrastRatio(next.text, next.bg) < 7) {
      next.text = isLightColor(next.bg)
        ? hslToHex(baseHue, 24, 11)
        : hslToHex(baseHue, 14, 95);
    }

    return next;
  }

  /* ==================== App State ==================== */
  const state = {
    colors: {
      primary: "#3B82F6",
      accent: "#14B8A6",
      bg: "#F8FAFC",
      surface: "#FFFFFF",
      text: "#0F172A",
    },
    locked: { primary: false, accent: false, bg: false, surface: false, text: false },
    mode: "light",
    harmony: "analogous",
    viewport: "desktop",
    mobileTab: "palette",
    exportFormat: "css",
    history: [],
    historyIndex: -1,
    previewCopy: {
      url: "yourbrand.design",
      brand: "Northstar",
      tagline: "Clean, balanced design system",
      headline: "Simple software built for focused teams.",
      subtitle:
        "Preview how your Background, Surface, Text, Primary Brand, and Secondary Accent work together across real buttons, cards, typography, and layout dividers.",
    },
    rec: {
      categoryKey: "tech",
      variantIndex: 0,
      source: "fallback",
      displayUrl: "",
      extractedTitle: "",
      themeColor: null,
      colors: null,
    },
  };

  /* ==================== DOM References ==================== */
  const els = {
    urlForm: document.getElementById("urlForm"),
    urlInput: document.getElementById("urlInput"),
    analyzeUrlBtn: document.getElementById("analyzeUrlBtn"),
    modeLightBtn: document.getElementById("modeLightBtn"),
    modeDarkBtn: document.getElementById("modeDarkBtn"),
    generateBtn: document.getElementById("generateBtn"),
    harmonyPills: document.getElementById("harmonyPills"),
    harmonyButtons: Array.from(document.querySelectorAll("[data-harmony]")),
    swatchList: document.getElementById("swatchList"),
    contrastSample: document.getElementById("contrastSample"),
    wcagBadge: document.getElementById("wcagBadge"),
    contrastDesc: document.getElementById("contrastDesc"),
    contrastMiniRow: document.getElementById("contrastMiniRow"),
    undoBtn: document.getElementById("undoBtn"),
    redoBtn: document.getElementById("redoBtn"),
    copyAllHexBtn: document.getElementById("copyAllHexBtn"),
    exportBtn: document.getElementById("exportBtn"),
    previewExportBtn: document.getElementById("previewExportBtn"),
    openRecommenderBtn: document.getElementById("openRecommenderBtn"),
    swapBrandBtn: document.getElementById("swapBrandBtn"),
    viewportButtons: Array.from(document.querySelectorAll("[data-viewport]")),
    browserFrame: document.getElementById("browserFrame"),
    chromePaletteDots: document.getElementById("chromePaletteDots"),
    previewUrlDisplay: document.getElementById("previewUrlDisplay"),
    previewBrandName: document.getElementById("previewBrandName"),
    previewFooterBrand: document.getElementById("previewFooterBrand"),
    previewTagline: document.getElementById("previewTagline"),
    previewHeadline: document.getElementById("previewHeadline"),
    previewSubtitle: document.getElementById("previewSubtitle"),
    workspace: document.querySelector(".workspace"),
    mobileTabs: Array.from(document.querySelectorAll("[data-view-tab]")),
    // Recommender Panel
    recommenderPanel: document.getElementById("recommenderPanel"),
    closeRecBtn: document.getElementById("closeRecBtn"),
    recSourceBadge: document.getElementById("recSourceBadge"),
    recSiteLabel: document.getElementById("recSiteLabel"),
    recCategoryPill: document.getElementById("recCategoryPill"),
    recNote: document.getElementById("recNote"),
    recExplanation: document.getElementById("recExplanation"),
    recCategoryChips: document.getElementById("recCategoryChips"),
    recDescribeForm: document.getElementById("recDescribeForm"),
    recDescribeInput: document.getElementById("recDescribeInput"),
    recSwatches: document.getElementById("recSwatches"),
    recShuffleBtn: document.getElementById("recShuffleBtn"),
    applyRecBtn: document.getElementById("applyRecBtn"),
    // Export Modal
    exportModal: document.getElementById("exportModal"),
    closeModalBtn: document.getElementById("closeModalBtn"),
    modalCloseFooterBtn: document.getElementById("modalCloseFooterBtn"),
    exportTabs: Array.from(document.querySelectorAll("[data-export-format]")),
    exportCode: document.getElementById("exportCode"),
    copyExportBtn: document.getElementById("copyExportBtn"),
    // Toast
    toast: document.getElementById("toast"),
    toastSwatch: document.getElementById("toastSwatch"),
    toastText: document.getElementById("toastText"),
  };

  /* ==================== Toast & Clipboard ==================== */
  let toastTimer = null;

  function showToast(message, swatchHex = null) {
    els.toastText.textContent = message;
    if (swatchHex) {
      els.toastSwatch.style.display = "inline-block";
      els.toastSwatch.style.backgroundColor = swatchHex;
    } else {
      els.toastSwatch.style.display = "none";
    }
    els.toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.classList.remove("is-visible");
    }, 1900);
  }

  async function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) {
        // Fallback below
      }
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (_) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  /* ==================== History & Persistence ==================== */
  function pushHistory() {
    const snap = {
      colors: { ...state.colors },
      mode: state.mode,
      harmony: state.harmony,
      previewCopy: { ...state.previewCopy },
    };
    if (state.historyIndex < state.history.length - 1) {
      state.history = state.history.slice(0, state.historyIndex + 1);
    }
    state.history.push(snap);
    if (state.history.length > 40) {
      state.history.shift();
    } else {
      state.historyIndex += 1;
    }
    updateHistoryButtons();
    saveState();
  }

  function updateHistoryButtons() {
    els.undoBtn.disabled = state.historyIndex <= 0;
    els.redoBtn.disabled = state.historyIndex >= state.history.length - 1;
  }

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          colors: state.colors,
          locked: state.locked,
          mode: state.mode,
          harmony: state.harmony,
          previewCopy: state.previewCopy,
        })
      );
    } catch (_) {
      // Ignore storage errors
    }
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return false;
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.colors) return false;
      for (const r of ROLES) {
        if (parsed.colors[r.key]) {
          state.colors[r.key] = normalizeHex(parsed.colors[r.key]);
        }
      }
      if (parsed.locked) state.locked = { ...state.locked, ...parsed.locked };
      if (parsed.mode === "light" || parsed.mode === "dark") state.mode = parsed.mode;
      if (parsed.harmony) state.harmony = parsed.harmony;
      if (parsed.previewCopy) state.previewCopy = { ...state.previewCopy, ...parsed.previewCopy };
      return true;
    } catch (_) {
      return false;
    }
  }

  /* ==================== Rendering ==================== */
  function applyPreviewVariables() {
    const { primary, accent, bg, surface, text } = state.colors;
    const root = document.documentElement;
    const muted = mixHex(text, bg, 0.36);
    const borderAlpha = isLightColor(bg) ? 0.11 : 0.14;

    root.style.setProperty("--p-primary", primary);
    root.style.setProperty("--p-on-primary", getReadableOnColor(primary));
    root.style.setProperty("--p-primary-soft", hexToRgba(primary, isLightColor(bg) ? 0.12 : 0.2));
    root.style.setProperty("--p-accent", accent);
    root.style.setProperty("--p-on-accent", getReadableOnColor(accent));
    root.style.setProperty("--p-accent-soft", hexToRgba(accent, isLightColor(bg) ? 0.14 : 0.22));
    root.style.setProperty("--p-bg", bg);
    root.style.setProperty("--p-surface", surface);
    root.style.setProperty("--p-text", text);
    root.style.setProperty("--p-muted", muted);
    root.style.setProperty("--p-border", hexToRgba(text, borderAlpha));
  }

  function renderPreviewCopy() {
    els.previewUrlDisplay.textContent = state.previewCopy.url;
    els.previewBrandName.textContent = state.previewCopy.brand;
    els.previewFooterBrand.textContent = state.previewCopy.brand;
    els.previewTagline.textContent = state.previewCopy.tagline;
    els.previewHeadline.textContent = state.previewCopy.headline;
    els.previewSubtitle.textContent = state.previewCopy.subtitle;
  }

  function renderContrastBox() {
    const { primary, bg, surface, text } = state.colors;
    const ratio = getContrastRatio(text, bg);
    const cardRatio = getContrastRatio(text, surface);
    const btnRatio = getContrastRatio(primary, getReadableOnColor(primary));

    els.contrastSample.style.backgroundColor = bg;
    els.contrastSample.style.color = text;

    let badgeText = `Low · ${ratio.toFixed(1)}:1`;
    let badgeClass = "is-fail";
    let desc = "Too low for comfortable reading — darken Text or lighten Background.";

    if (ratio >= 7) {
      badgeText = `AAA · ${ratio.toFixed(1)}:1`;
      badgeClass = "is-aaa";
      desc = "Excellent contrast — passes WCAG AAA for all text sizes.";
    } else if (ratio >= 4.5) {
      badgeText = `AA · ${ratio.toFixed(1)}:1`;
      badgeClass = "is-aa";
      desc = "Good contrast — passes WCAG AA for normal body text.";
    } else if (ratio >= 3) {
      badgeText = `AA Large · ${ratio.toFixed(1)}:1`;
      badgeClass = "is-aa-large";
      desc = "Readable for large headings, consider stronger contrast for body copy.";
    }

    els.wcagBadge.className = `wcag-badge ${badgeClass}`;
    els.wcagBadge.textContent = badgeText;
    els.contrastDesc.textContent = desc;

    const dotClass = (r) => (r >= 4.5 ? "pass" : r >= 3 ? "warn" : "fail");
    const grade = (r) => (r >= 7 ? "AAA" : r >= 4.5 ? "AA" : r >= 3 ? "AA+" : "Low");

    els.contrastMiniRow.innerHTML = `
      <span class="mini-ratio-pill">
        <span class="ratio-dot ${dotClass(cardRatio)}"></span>
        Text/Card <strong>${cardRatio.toFixed(1)}:1</strong> ${grade(cardRatio)}
      </span>
      <span class="mini-ratio-pill">
        <span class="ratio-dot ${dotClass(btnRatio)}"></span>
        CTA Label <strong>${btnRatio.toFixed(1)}:1</strong> ${grade(btnRatio)}
      </span>
    `;
  }

  function renderChromeDots() {
    els.chromePaletteDots.innerHTML = ROLES.map(
      (r) => `<span style="background:${normalizeHex(state.colors[r.key])}" title="${r.label}: ${state.colors[r.key]}"></span>`
    ).join("");
  }

  function renderSwatches() {
    els.swatchList.innerHTML = "";

    for (const role of ROLES) {
      const hex = normalizeHex(state.colors[role.key]);
      const onColor = getReadableOnColor(hex);
      const isLocked = Boolean(state.locked[role.key]);

      const row = document.createElement("div");
      row.className = `swatch-row${isLocked ? " is-locked" : ""}`;
      row.dataset.role = role.key;

      row.innerHTML = `
        <button
          type="button"
          class="swatch-tile"
          style="background-color: ${hex}; color: ${onColor};"
          data-action="copy"
          title="Click to copy ${hex}"
          aria-label="Copy ${role.label} color ${hex}"
        >
          <span class="swatch-tile-hint">COPY</span>
        </button>

        <div class="swatch-details">
          <div class="swatch-role">
            <span>${role.label}</span>
            <span class="swatch-subrole">${role.hint}</span>
          </div>
          <button
            type="button"
            class="hex-btn"
            data-action="copy"
            title="Copy HEX code ${hex}"
          >
            <span class="hex-value">${hex}</span>
            <span class="copy-icon">${ICONS.copy}</span>
          </button>
        </div>

        <div class="swatch-controls">
          <label class="tile-action" title="Fine-tune ${role.label} color" aria-label="Edit ${role.label} color">
            ${ICONS.edit}
            <input type="color" class="color-input-hidden" value="${hex.toLowerCase()}" data-action="pick" aria-label="Pick ${role.label} color" />
          </label>
          <button
            type="button"
            class="tile-action${isLocked ? " is-locked" : ""}"
            data-action="lock"
            aria-label="${isLocked ? "Unlock" : "Lock"} ${role.label}"
            aria-pressed="${isLocked}"
            title="${isLocked ? "Unlock swatch" : "Lock swatch"}"
          >
            ${isLocked ? ICONS.lock : ICONS.unlock}
          </button>
        </div>
      `;

      const hexBtn = row.querySelector(".hex-btn");
      row.querySelectorAll('[data-action="copy"]').forEach((btn) => {
        btn.addEventListener("click", () => handleCopyHex(role.key, hexBtn));
      });

      row.querySelector('[data-action="lock"]').addEventListener("click", () => {
        state.locked[role.key] = !state.locked[role.key];
        renderSwatches();
        saveState();
        showToast(
          state.locked[role.key] ? `Locked ${role.label}` : `Unlocked ${role.label}`,
          hex
        );
      });

      const picker = row.querySelector('[data-action="pick"]');
      picker.addEventListener("input", (e) => {
        const picked = normalizeHex(e.target.value);
        state.colors[role.key] = picked;
        const onPicked = getReadableOnColor(picked);
        const tile = row.querySelector(".swatch-tile");
        tile.style.backgroundColor = picked;
        tile.style.color = onPicked;
        tile.title = `Click to copy ${picked}`;
        row.querySelector(".hex-value").textContent = picked;
        applyPreviewVariables();
        renderContrastBox();
        renderChromeDots();
      });
      picker.addEventListener("change", () => {
        pushHistory();
      });

      els.swatchList.appendChild(row);
    }
  }

  async function handleCopyHex(roleKey, hexBtn) {
    const hex = normalizeHex(state.colors[roleKey]);
    await copyToClipboard(hex);
    showToast(`Copied ${hex}!`, hex);

    if (hexBtn) {
      hexBtn.classList.add("is-copied");
      const iconWrap = hexBtn.querySelector(".copy-icon");
      if (iconWrap) iconWrap.innerHTML = ICONS.check;
      clearTimeout(hexBtn._timer);
      hexBtn._timer = setTimeout(() => {
        hexBtn.classList.remove("is-copied");
        if (iconWrap) iconWrap.innerHTML = ICONS.copy;
      }, 1250);
    }
  }

  function updateControls() {
    els.modeLightBtn.classList.toggle("is-active", state.mode === "light");
    els.modeDarkBtn.classList.toggle("is-active", state.mode === "dark");
    els.harmonyButtons.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.harmony === state.harmony);
    });
    els.viewportButtons.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.viewport === state.viewport);
    });
    els.browserFrame.classList.toggle("is-mobile", state.viewport === "mobile");
    els.workspace.dataset.activeTab = state.mobileTab;
    els.mobileTabs.forEach((tab) => {
      const active = tab.dataset.viewTab === state.mobileTab;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    updateHistoryButtons();
  }

  function render() {
    applyPreviewVariables();
    renderPreviewCopy();
    renderSwatches();
    renderContrastBox();
    renderChromeDots();
    updateControls();
  }

  /* ==================== Core Palette Actions ==================== */
  function generatePalette() {
    if (ROLES.every((r) => state.locked[r.key])) {
      showToast("All colors are locked — unlock one to regenerate");
      return;
    }
    state.colors = generateHarmonyColors(state.harmony, state.mode, state.colors, state.locked);
    pushHistory();
    render();
  }

  function setMode(nextMode) {
    if (state.mode === nextMode) return;
    state.mode = nextMode;

    const bgHsl = hexToHsl(state.colors.bg);
    const priHsl = hexToHsl(state.colors.primary);
    const accHsl = hexToHsl(state.colors.accent);

    if (nextMode === "dark") {
      if (!state.locked.bg) state.colors.bg = hslToHex(bgHsl.h, clamp(bgHsl.s, 14, 26), 8);
      if (!state.locked.surface) state.colors.surface = hslToHex(bgHsl.h, clamp(bgHsl.s, 14, 22), 13);
      if (!state.locked.text) state.colors.text = hslToHex(bgHsl.h, clamp(bgHsl.s, 10, 18), 94);
      if (!state.locked.primary && priHsl.l < 48) {
        state.colors.primary = hslToHex(priHsl.h, priHsl.s, 64);
      }
      if (!state.locked.accent && accHsl.l < 44) {
        state.colors.accent = hslToHex(accHsl.h, accHsl.s, 60);
      }
    } else {
      if (!state.locked.bg) state.colors.bg = hslToHex(bgHsl.h, clamp(bgHsl.s, 12, 28), 97);
      if (!state.locked.surface) state.colors.surface = "#FFFFFF";
      if (!state.locked.text) state.colors.text = hslToHex(bgHsl.h, clamp(bgHsl.s, 18, 30), 12);
      if (!state.locked.primary && priHsl.l > 58) {
        state.colors.primary = hslToHex(priHsl.h, priHsl.s, 44);
      }
      if (!state.locked.accent && accHsl.l > 58) {
        state.colors.accent = hslToHex(accHsl.h, accHsl.s, 46);
      }
    }

    pushHistory();
    render();
    // Refresh recommendation colors if recommender is open
    if (!els.recommenderPanel.hidden) {
      updateRecommendationPalette();
    }
  }

  function swapBrandColors() {
    const tmp = state.colors.primary;
    state.colors.primary = state.colors.accent;
    state.colors.accent = tmp;
    pushHistory();
    render();
    showToast("Swapped Primary & Accent", state.colors.primary);
  }

  function undo() {
    if (state.historyIndex <= 0) return;
    state.historyIndex -= 1;
    const snap = state.history[state.historyIndex];
    state.colors = { ...snap.colors };
    state.mode = snap.mode;
    state.harmony = snap.harmony;
    state.previewCopy = { ...snap.previewCopy };
    render();
    saveState();
  }

  function redo() {
    if (state.historyIndex >= state.history.length - 1) return;
    state.historyIndex += 1;
    const snap = state.history[state.historyIndex];
    state.colors = { ...snap.colors };
    state.mode = snap.mode;
    state.harmony = snap.harmony;
    state.previewCopy = { ...snap.previewCopy };
    render();
    saveState();
  }

  /* ==================== Website URL Palette Recommender ==================== */
  function normalizeUrlInput(raw) {
    const trimmed = (raw || "").trim();
    if (!trimmed) return null;
    const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    try {
      const parsed = new URL(withProtocol);
      return parsed;
    } catch (_) {
      return null;
    }
  }

  function classifyText(text) {
    const hay = (text || "").toLowerCase();
    let bestKey = "tech";
    let bestScore = 0;

    for (const [key, profile] of Object.entries(INDUSTRY_PROFILES)) {
      let score = 0;
      for (const kw of profile.keywords) {
        if (hay.includes(kw)) {
          // Bonus for word boundary match
          const re = new RegExp(`\\b${kw}\\b`, "i");
          score += re.test(hay) ? 3 : 1;
        }
      }
      if (score > bestScore) {
        bestScore = score;
        bestKey = key;
      }
    }

    return { key: bestKey, confidence: bestScore };
  }

  async function fetchWithTimeout(url, timeoutMs = 2600) {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const res = await fetch(url, { signal: controller.signal });
      clearTimeout(id);
      if (!res.ok) return null;
      return res;
    } catch (_) {
      clearTimeout(id);
      return null;
    }
  }

  function parseHtmlMetadata(htmlText) {
    try {
      const doc = new DOMParser().parseFromString(htmlText, "text/html");
      const title =
        doc.querySelector('meta[property="og:title"]')?.content ||
        doc.querySelector("title")?.textContent ||
        "";
      const description =
        doc.querySelector('meta[name="description"]')?.content ||
        doc.querySelector('meta[property="og:description"]')?.content ||
        "";
      const keywords = doc.querySelector('meta[name="keywords"]')?.content || "";
      const themeColorRaw = doc.querySelector('meta[name="theme-color"]')?.content || "";
      const themeColor = /^#?[0-9a-fA-F]{3,6}$/.test(themeColorRaw.trim())
        ? normalizeHex(themeColorRaw.trim())
        : null;

      return {
        title: title.trim().slice(0, 90),
        description: description.trim().slice(0, 220),
        keywords: keywords.trim(),
        themeColor,
      };
    } catch (_) {
      return null;
    }
  }

  async function tryFetchSiteMetadata(fullUrl) {
    // 1. Attempt direct CORS fetch (succeeds on CORS-open sites)
    const directRes = await fetchWithTimeout(fullUrl, 2200);
    if (directRes) {
      const html = await directRes.text();
      if (html && html.includes("<")) return parseHtmlMetadata(html);
    }

    // 2. Clean CORS-safe proxy attempt (silently ignored if blocked/offline)
    const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(fullUrl)}`;
    const proxyRes = await fetchWithTimeout(proxyUrl, 2800);
    if (proxyRes) {
      const data = await proxyRes.json();
      if (data && typeof data.contents === "string" && data.contents.includes("<")) {
        return parseHtmlMetadata(data.contents);
      }
    }

    return null;
  }

  function buildRecPalette(categoryKey, variantIndex, mode, themeColorOverride = null) {
    const profile = INDUSTRY_PROFILES[categoryKey] || INDUSTRY_PROFILES.tech;
    const pool = mode === "dark" ? profile.dark : profile.light;
    const base = pool[variantIndex % pool.length];
    const palette = { ...base };

    if (themeColorOverride && variantIndex === 0) {
      const tc = normalizeHex(themeColorOverride);
      const tcHsl = hexToHsl(tc);
      // Only adopt theme-color as primary if it has reasonable saturation & isn't pure white/black
      if (tcHsl.s >= 18 && tcHsl.l >= 14 && tcHsl.l <= 82) {
        palette.primary = tc;
      }
    }

    return palette;
  }

  function renderCategoryChips() {
    els.recCategoryChips.innerHTML = Object.entries(INDUSTRY_PROFILES)
      .map(
        ([key, profile]) => `
        <button
          type="button"
          class="rec-chip${state.rec.categoryKey === key ? " is-active" : ""}"
          data-rec-cat="${key}"
        >${profile.label}</button>`
      )
      .join("");

    els.recCategoryChips.querySelectorAll("[data-rec-cat]").forEach((chip) => {
      chip.addEventListener("click", () => {
        state.rec.categoryKey = chip.dataset.recCat;
        state.rec.variantIndex = 0;
        state.rec.themeColor = null;
        state.rec.source = "category";
        updateRecommendationPalette();
      });
    });
  }

  function updateRecommendationPalette() {
    const profile = INDUSTRY_PROFILES[state.rec.categoryKey] || INDUSTRY_PROFILES.tech;
    const colors = buildRecPalette(
      state.rec.categoryKey,
      state.rec.variantIndex,
      state.mode,
      state.rec.themeColor
    );
    state.rec.colors = colors;

    els.recCategoryPill.textContent = profile.label;
    els.recExplanation.textContent = profile.explanation;
    els.recSiteLabel.textContent = state.rec.displayUrl || "";

    if (state.rec.source === "live") {
      els.recSourceBadge.textContent = "Live Metadata Analyzed";
      els.recSourceBadge.className = "rec-source-badge is-live";
      els.recNote.textContent = state.rec.extractedTitle
        ? `Detected from “${state.rec.extractedTitle}”`
        : state.rec.themeColor
        ? `Includes site theme-color ${state.rec.themeColor}`
        : "";
    } else if (state.rec.source === "category") {
      els.recSourceBadge.textContent = "Category Preset";
      els.recSourceBadge.className = "rec-source-badge";
      els.recNote.textContent = "Tailored palette ready to preview";
    } else {
      els.recSourceBadge.textContent = "Smart Domain Analyzer";
      els.recSourceBadge.className = "rec-source-badge";
      els.recNote.textContent = state.rec.displayUrl
        ? "Inferred cleanly from URL keywords (override anytime below)"
        : "Pick a category or enter any website URL above";
    }

    renderCategoryChips();

    els.recSwatches.innerHTML = ROLES.map((r) => {
      const hex = normalizeHex(colors[r.key]);
      return `
        <button type="button" class="rec-swatch" data-rec-hex="${hex}" title="Copy ${hex}">
          <div class="rec-swatch-fill" style="background-color: ${hex};"></div>
          <div class="rec-swatch-info">
            <span class="rec-swatch-role">${r.label}</span>
            <span class="rec-swatch-hex">${hex}</span>
          </div>
        </button>`;
    }).join("");

    els.recSwatches.querySelectorAll("[data-rec-hex]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const hex = btn.dataset.recHex;
        await copyToClipboard(hex);
        showToast(`Copied ${hex}!`, hex);
      });
    });
  }

  async function analyzeWebsiteUrl(rawInput) {
    const parsed = normalizeUrlInput(rawInput);
    els.recommenderPanel.hidden = false;

    if (!parsed) {
      state.rec.displayUrl = "";
      state.rec.source = "fallback";
      state.rec.extractedTitle = "";
      state.rec.themeColor = null;
      updateRecommendationPalette();
      showToast("Pick a category or describe your site below");
      return;
    }

    const hostLabel = parsed.hostname.replace(/^www\./i, "");
    state.rec.displayUrl = hostLabel;
    state.rec.variantIndex = 0;
    state.rec.extractedTitle = "";
    state.rec.themeColor = null;

    // Immediate friendly loading state on Analyze button
    els.analyzeUrlBtn.classList.add("is-loading");
    els.analyzeUrlBtn.disabled = true;
    els.analyzeUrlBtn.querySelector("span").textContent = "Analyzing…";

    // Domain keyword baseline so we always have a smart fallback ready
    const domainGuess = classifyText(`${parsed.hostname} ${parsed.pathname}`);
    state.rec.categoryKey = domainGuess.key;
    state.rec.source = "fallback";
    updateRecommendationPalette();

    // Try live metadata fetch cleanly (never throws visible errors on CORS block)
    const meta = await tryFetchSiteMetadata(parsed.href);

    if (meta && (meta.title || meta.description || meta.keywords || meta.themeColor)) {
      const combined = `${parsed.hostname} ${meta.title} ${meta.description} ${meta.keywords}`;
      const match = classifyText(combined);
      state.rec.categoryKey = match.key;
      state.rec.extractedTitle = meta.title;
      state.rec.themeColor = meta.themeColor;
      state.rec.source = "live";
    } else {
      state.rec.source = "fallback";
    }

    updateRecommendationPalette();

    els.analyzeUrlBtn.classList.remove("is-loading");
    els.analyzeUrlBtn.disabled = false;
    els.analyzeUrlBtn.querySelector("span").textContent = "Analyze URL";
  }

  function applyRecommendationToPreview() {
    if (!state.rec.colors) return;
    const profile = INDUSTRY_PROFILES[state.rec.categoryKey] || INDUSTRY_PROFILES.tech;
    state.colors = { ...state.rec.colors };
    // Unlock so the recommended palette applies cohesively
    state.locked = { primary: false, accent: false, bg: false, surface: false, text: false };
    state.previewCopy = {
      url: state.rec.displayUrl || `${state.rec.categoryKey}.example.com`,
      brand: state.rec.displayUrl
        ? state.rec.displayUrl.split(".")[0].replace(/[-_]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
        : profile.preview.brand,
      tagline: profile.preview.tagline,
      headline: profile.preview.headline,
      subtitle: profile.preview.subtitle,
    };
    pushHistory();
    render();
    // Switch to preview tab on mobile so user immediately sees it in action
    if (window.innerWidth <= 980) {
      state.mobileTab = "preview";
      updateControls();
    }
    showToast(`Applied ${profile.label} palette to preview`, state.colors.primary);
  }

  /* ==================== Export Modal ==================== */
  function renderExportCode() {
    const { primary, accent, bg, surface, text } = state.colors;
    let out = "";
    if (state.exportFormat === "css") {
      out = `:root {\n  --color-primary: ${primary};\n  --color-accent: ${accent};\n  --color-bg: ${bg};\n  --color-surface: ${surface};\n  --color-text: ${text};\n}`;
    } else if (state.exportFormat === "tailwind") {
      out = `@theme {\n  --color-primary: ${primary};\n  --color-accent: ${accent};\n  --color-bg: ${bg};\n  --color-surface: ${surface};\n  --color-text: ${text};\n}`;
    } else {
      out = JSON.stringify(
        {
          mode: state.mode,
          harmony: state.harmony,
          colors: { primary, accent, bg, surface, text },
        },
        null,
        2
      );
    }
    els.exportCode.textContent = out;
    els.exportTabs.forEach((t) => {
      t.classList.toggle("is-active", t.dataset.exportFormat === state.exportFormat);
    });
  }

  function openExportModal() {
    renderExportCode();
    els.exportModal.hidden = false;
  }

  function closeExportModal() {
    els.exportModal.hidden = true;
  }

  /* ==================== Event Bindings ==================== */
  els.generateBtn.addEventListener("click", generatePalette);

  els.modeLightBtn.addEventListener("click", () => setMode("light"));
  els.modeDarkBtn.addEventListener("click", () => setMode("dark"));

  els.harmonyButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.harmony = btn.dataset.harmony;
      generatePalette();
    });
  });

  els.undoBtn.addEventListener("click", undo);
  els.redoBtn.addEventListener("click", redo);

  els.swapBrandBtn.addEventListener("click", swapBrandColors);

  els.copyAllHexBtn.addEventListener("click", async () => {
    const hexes = ROLES.map((r) => normalizeHex(state.colors[r.key])).join(", ");
    await copyToClipboard(hexes);
    showToast("Copied all 5 HEX codes!", state.colors.primary);
  });

  els.viewportButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.viewport = btn.dataset.viewport;
      updateControls();
    });
  });

  els.mobileTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      state.mobileTab = tab.dataset.viewTab;
      updateControls();
    });
  });

  // URL Recommender events
  els.urlForm.addEventListener("submit", (e) => {
    e.preventDefault();
    analyzeWebsiteUrl(els.urlInput.value);
  });

  els.openRecommenderBtn.addEventListener("click", () => {
    const willOpen = els.recommenderPanel.hidden;
    els.recommenderPanel.hidden = !willOpen;
    if (willOpen) {
      if (!state.rec.colors) updateRecommendationPalette();
      els.urlInput.focus();
    }
  });

  els.closeRecBtn.addEventListener("click", () => {
    els.recommenderPanel.hidden = true;
  });

  els.recDescribeForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const desc = els.recDescribeInput.value.trim();
    if (!desc) return;
    const match = classifyText(desc);
    state.rec.categoryKey = match.key;
    state.rec.variantIndex = 0;
    state.rec.themeColor = null;
    state.rec.source = "category";
    updateRecommendationPalette();
    showToast(`Matched ${INDUSTRY_PROFILES[match.key].label}`, state.rec.colors.primary);
  });

  els.recShuffleBtn.addEventListener("click", () => {
    state.rec.variantIndex += 1;
    state.rec.themeColor = null;
    updateRecommendationPalette();
  });

  els.applyRecBtn.addEventListener("click", applyRecommendationToPreview);

  // Export modal events
  els.exportBtn.addEventListener("click", openExportModal);
  els.previewExportBtn.addEventListener("click", openExportModal);
  els.closeModalBtn.addEventListener("click", closeExportModal);
  els.modalCloseFooterBtn.addEventListener("click", closeExportModal);
  els.exportModal.addEventListener("click", (e) => {
    if (e.target === els.exportModal) closeExportModal();
  });

  els.exportTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      state.exportFormat = tab.dataset.exportFormat;
      renderExportCode();
    });
  });

  els.copyExportBtn.addEventListener("click", async () => {
    await copyToClipboard(els.exportCode.textContent);
    showToast(`Copied ${state.exportFormat.toUpperCase()} snippet!`, state.colors.primary);
  });

  // Global keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    const tag = (e.target && e.target.tagName) || "";
    const isTyping = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";

    if (e.key === "Escape") {
      if (!els.exportModal.hidden) closeExportModal();
      return;
    }

    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z" && !e.shiftKey) {
      e.preventDefault();
      undo();
      return;
    }

    if (
      (e.ctrlKey || e.metaKey) &&
      (e.key.toLowerCase() === "y" || (e.shiftKey && e.key.toLowerCase() === "z"))
    ) {
      e.preventDefault();
      redo();
      return;
    }

    if (e.code === "Space" && !isTyping && tag !== "BUTTON" && els.exportModal.hidden) {
      e.preventDefault();
      generatePalette();
    }
  });

  /* ==================== Initialize ==================== */
  loadState();
  pushHistory();
  render();
  updateRecommendationPalette();
})();
