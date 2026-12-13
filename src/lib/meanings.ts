// Pre-written meanings (approved approach: pre-written library text; AI-written readings come later).
// Plain, reflective tone. Traditional meanings, stated as "astrology/numerology says", never as fact.
import type { Sign } from "@/lib/calc/astro";

export const SIGN: Record<Sign, { element: string; words: string; text: string }> = {
  Aries: { element: "Fire", words: "bold, direct, starting", text: "Aries energy moves first and asks later. It's about courage, independence and the drive to begin things." },
  Taurus: { element: "Earth", words: "steady, sensual, loyal", text: "Taurus energy builds slowly and lasts. It values comfort, security, beauty and things you can touch." },
  Gemini: { element: "Air", words: "curious, quick, talkative", text: "Gemini energy collects ideas and people. It thrives on variety, conversation and learning a little about everything." },
  Cancer: { element: "Water", words: "protective, tender, intuitive", text: "Cancer energy builds a shell around what it loves. It's about home, family, memory and emotional safety." },
  Leo: { element: "Fire", words: "warm, proud, expressive", text: "Leo energy wants to shine and be seen. It's generous, creative and loyal, and it needs appreciation to thrive." },
  Virgo: { element: "Earth", words: "precise, helpful, analytical", text: "Virgo energy improves things. It notices details, likes being useful and can be hard on itself." },
  Libra: { element: "Air", words: "fair, charming, relational", text: "Libra energy seeks balance and harmony. It's drawn to beauty and partnership and dislikes conflict." },
  Scorpio: { element: "Water", words: "intense, private, transformative", text: "Scorpio energy goes deep. It's about trust, power, intimacy and the willingness to change completely." },
  Sagittarius: { element: "Fire", words: "free, honest, searching", text: "Sagittarius energy aims far. It wants meaning, travel, truth and room to explore." },
  Capricorn: { element: "Earth", words: "ambitious, patient, responsible", text: "Capricorn energy climbs. It respects effort, structure and long-term goals, and matures with age." },
  Aquarius: { element: "Air", words: "original, detached, future-minded", text: "Aquarius energy thinks differently. It cares about ideas, groups and freedom more than convention." },
  Pisces: { element: "Water", words: "dreamy, compassionate, imaginative", text: "Pisces energy dissolves edges. It's empathic, artistic and spiritual, and needs time alone to recharge." },
};

export const BIG3 = {
  Sun: "Your Sun is your core self: what you're here to grow into and what makes you feel alive.",
  Moon: "Your Moon is your emotional self: what you need to feel safe and how you react when no one's watching.",
  Rising: "Your Rising sign is your outer style: how people first read you and how you meet new situations.",
};

export const PLANET: Record<string, string> = {
  Sun: "identity, vitality", Moon: "emotions, needs", Mercury: "thinking, talking", Venus: "love, taste, money",
  Mars: "drive, anger, desire", Jupiter: "growth, luck", Saturn: "discipline, lessons", Uranus: "change, rebellion",
  Neptune: "dreams, intuition", Pluto: "power, transformation", Node: "life direction",
};

export const HOUSE: Record<number, string> = {
  1: "self, body and first impressions", 2: "money, possessions and self-worth", 3: "communication, siblings and daily learning",
  4: "home, family and roots", 5: "creativity, romance, fun and children", 6: "work routines, health and service",
  7: "partnerships and marriage", 8: "intimacy, shared money and transformation", 9: "travel, beliefs and higher learning",
  10: "career, reputation and public life", 11: "friends, communities and hopes", 12: "solitude, the unconscious and spirituality",
};

// North Node by sign: the direction of growth. The South Node (opposite sign) is the comfort zone.
export const NODE_SIGN: Record<Sign, string> = {
  Aries: "Learn to act for yourself, trust your instincts and stop waiting for permission. The pull back is over-accommodating others (South Node in Libra).",
  Taurus: "Learn to slow down, build simple stability and trust your own values. The pull back is crisis and intensity (South Node in Scorpio).",
  Gemini: "Learn to ask questions, listen and stay curious instead of preaching. The pull back is being sure you already know (South Node in Sagittarius).",
  Cancer: "Learn to let people in and build emotional home, not just status. The pull back is over-control and constant achievement (South Node in Capricorn).",
  Leo: "Learn to take the spotlight, create and lead from the heart. The pull back is hiding in the group (South Node in Aquarius).",
  Virgo: "Learn practical routines, boundaries and grounded service. The pull back is escaping or drifting (South Node in Pisces).",
  Libra: "Learn partnership, diplomacy and considering other people. The pull back is going it alone (South Node in Aries).",
  Scorpio: "Learn to share deeply, let go and allow change. The pull back is clinging to comfort and possessions (South Node in Taurus).",
  Sagittarius: "Learn to trust a bigger meaning and follow your own truth. The pull back is endless information and second-guessing (South Node in Gemini).",
  Capricorn: "Learn to take responsibility, set goals and step into authority. The pull back is staying in the family comfort zone (South Node in Cancer).",
  Aquarius: "Learn to belong to something bigger and share the stage. The pull back is needing personal applause (South Node in Leo).",
  Pisces: "Learn to surrender control, trust intuition and rest. The pull back is perfectionism and over-analysing (South Node in Virgo).",
};

export const NUMBER: Record<number, string> = {
  1: "The leader: independent, original, driven to start things.",
  2: "The partner: sensitive, cooperative, a natural peacemaker.",
  3: "The creator: expressive, social, playful with words and ideas.",
  4: "The builder: practical, loyal, steady and hardworking.",
  5: "The explorer: restless, adaptable, needs freedom and change.",
  6: "The nurturer: caring, responsible, devoted to home and people.",
  7: "The seeker: inward, analytical, drawn to truth and spirituality.",
  8: "The achiever: ambitious, capable with money, power and authority.",
  9: "The humanitarian: compassionate, wise, here to give and let go.",
  11: "Master number 11, the intuitive: highly sensitive, inspiring, with a strong inner voice. Also carries the lessons of 2.",
  22: "Master number 22, the master builder: big practical visions brought into reality. Also carries the lessons of 4.",
  33: "Master number 33, the master teacher: compassion and service on a large scale. Also carries the lessons of 6.",
};

export const KARMIC_DEBT: Record<number, string> = {
  13: "Karmic debt 13: the lesson is steady effort; shortcuts tend to backfire.",
  14: "Karmic debt 14: the lesson is moderation and using freedom responsibly.",
  16: "Karmic debt 16: the lesson is humility; sudden endings make room for a truer self.",
  19: "Karmic debt 19: the lesson is accepting help instead of doing everything alone.",
};

export const NUMBER_ROLE = {
  lifePath: "Your main life lesson and path, from your full birth date.",
  birthday: "A specific talent, from your birth day.",
  expression: "Your natural abilities, from your full birth name.",
  soulUrge: "What your heart wants, from the vowels in your name.",
  personality: "How others see you, from the consonants in your name.",
  personalYear: "The theme of this calendar year for you.",
};

// Major Arcana by name (same meaning whichever numbering system places it).
export const ARCANA: Record<string, string> = {
  "The Fool": "Beginnings, trust, a leap into the unknown.",
  "The Magician": "Skill, willpower, making things happen with what you have.",
  "The High Priestess": "Intuition, secrets, inner knowing.",
  "The Empress": "Abundance, nurture, beauty, creativity.",
  "The Emperor": "Structure, authority, stability, protection.",
  "The Hierophant": "Tradition, teaching, belonging to something larger.",
  "The Lovers": "Love, union, choices made from the heart.",
  "The Chariot": "Willpower, direction, victory through focus.",
  Strength: "Quiet courage, patience, gentle control.",
  "The Hermit": "Solitude, reflection, inner guidance.",
  "Wheel of Fortune": "Cycles, turning points, fate.",
  Justice: "Fairness, truth, cause and effect.",
  "The Hanged Man": "Pause, surrender, seeing from a new angle.",
  Death: "Endings that clear space for something new.",
  Temperance: "Balance, healing, moderation.",
  "The Devil": "Attachments, temptation, facing your shadow.",
  "The Tower": "Sudden change, breakthroughs, truth revealed.",
  "The Star": "Hope, healing, renewed faith.",
  "The Moon": "Dreams, illusions, the subconscious.",
  "The Sun": "Joy, success, clarity, vitality.",
  Judgement: "Awakening, a calling, second chances.",
  "The World": "Completion, wholeness, arrival.",
};

export const MATRIX_POINT = {
  A: { label: "Personality (A)", from: "your birth day", text: "How you show up and express yourself." },
  B: { label: "Talents (B)", from: "your birth month", text: "Gifts that come naturally to you." },
  C: { label: "Material world (C)", from: "your birth year", text: "Your relationship with work, money and the physical world." },
  D: { label: "Karmic task (D)", from: "A + B + C", text: "The lesson your soul is here to work through." },
  E: { label: "Center (E)", from: "A + B + C + D", text: "Your core energy: what everything else revolves around." },
};

export const MOON_PHASE: Record<string, string> = {
  "New Moon": "Born at a new moon: instinctive, a starter, often ahead of your time.",
  "Waxing Crescent": "Born at a waxing crescent: driven to break from the past and build your own way.",
  "First Quarter": "Born at a first quarter: a doer who grows through challenge and decisive action.",
  "Waxing Gibbous": "Born at a waxing gibbous: a refiner who keeps improving and perfecting.",
  "Full Moon": "Born at a full moon: aware of others, relationship-focused, seeks balance between opposites.",
  "Waning Gibbous": "Born at a waning gibbous: a sharer and teacher who passes on what you learn.",
  "Last Quarter": "Born at a last quarter: questions old systems and reorients toward what matters.",
  "Waning Crescent": "Born at a waning crescent: wise, intuitive, often finishing something old.",
};

// Compatibility (synastry)
export const ASPECT_TEXT: Record<string, { how: string; fix?: string }> = {
  conjunct: { how: "These blend into one. A strong link that amplifies both, for better or worse." },
  trine: { how: "These flow together easily. Natural comfort between you." },
  sextile: { how: "An easy opening. It works when you both choose to use it." },
  square: { how: "These rub against each other. Friction that pushes you both to grow.", fix: "Name it out loud when it shows up. It's a pattern to work with, not a verdict." },
  opposite: { how: "These pull from opposite ends: attraction and tension at once.", fix: "Take turns. Each of you holds half of the balance." },
};

export const OVERLAY_VERB: Record<string, string> = {
  Sun: "lights up", Moon: "feels at home in", Venus: "brings affection to", Mars: "energises, and sometimes stirs up,",
};

// Every point on the Destiny Matrix wheel (MatrixWheel.tsx). The five main points reuse MATRIX_POINT.
export const MATRIX_WHEEL: Record<string, { label: string; text: string }> = {
  A: { label: "Personality", text: MATRIX_POINT.A.text },
  A1: { label: "Personality, deeper", text: "The layer under your first impression, seen once people know you." },
  A2: { label: "Inner self", text: "Who you are when no one is watching." },
  B: { label: "Talents", text: MATRIX_POINT.B.text },
  B1: { label: "Talents, developed", text: "Gifts that grow with practice, and with teaching them." },
  B2: { label: "Source of talent", text: "The energy your gifts draw on." },
  C: { label: "Material world", text: MATRIX_POINT.C.text },
  C1: { label: "Money flow", text: "How money tends to come in and move through your life." },
  C2: { label: "Way into money and love", text: "Where the material line meets relationships." },
  D: { label: "Karmic task", text: MATRIX_POINT.D.text },
  D1: { label: "Karmic task, deeper", text: "The specific lesson inside the karmic task." },
  D2: { label: "Way into relationships", text: "Where the karmic lesson shows up between you and others." },
  E: { label: "Center", text: MATRIX_POINT.E.text },
  F: { label: "Father's line, spiritual", text: "What your father's side passes down in values and beliefs." },
  G: { label: "Mother's line, spiritual", text: "What your mother's side passes down in values and beliefs." },
  H: { label: "Father's line, material", text: "What your father's side passes down in work and money." },
  I: { label: "Mother's line, material", text: "What your mother's side passes down in home and family." },
  K: { label: "Love and money crossroads", text: "Where partnership and money meet. Changes in one tend to move the other." },
  money: { label: "Money", text: "The work and attitude that help money come to you." },
  love: { label: "Love", text: "What you look for in a partner, and what you bring." },
};
for (const k of ["F", "G", "H", "I"]) {
  MATRIX_WHEEL[`${k}1`] = { label: `${MATRIX_WHEEL[k].label}, carried`, text: "A trait from this side of the family that you carry outward." };
  MATRIX_WHEEL[`${k}2`] = { label: `${MATRIX_WHEEL[k].label}, inner`, text: "How this side of the family lives inside you." };
}

export const MATRIX_PURPOSE: Record<string, { label: string; text: string }> = {
  sky: { label: "Sky line", text: "The spiritual half of your personal purpose (talents + karmic task)." },
  earth: { label: "Earth line", text: "The material half of your personal purpose (personality + material world)." },
  personal: { label: "Personal purpose", text: "Often read as the theme of roughly 20 to 40: finding yourself." },
  male: { label: "Father's side", text: "Both father's-line corners added together." },
  female: { label: "Mother's side", text: "Both mother's-line corners added together." },
  social: { label: "Social purpose", text: "Often read as the theme of roughly 40 to 60: your place among others." },
  spiritual: { label: "Spiritual purpose", text: "Personal and social purpose together: the wider lesson." },
  planetary: { label: "Planetary purpose", text: "The broadest theme, beyond your own life." },
};
