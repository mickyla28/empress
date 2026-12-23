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
  A3: { label: "Heart, personal side", text: "How you open your heart: what you need to feel safe enough to love." },
  B: { label: "Talents", text: MATRIX_POINT.B.text },
  B1: { label: "Talents, developed", text: "Gifts that grow with practice, and with teaching them." },
  B2: { label: "Source of talent", text: "The energy your gifts draw on." },
  B3: { label: "Heart, gifted side", text: "What you give from the heart without being asked." },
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

// Daily reading (/today). Plain and reflective: "astrology reads today as", never a forecast.
export const MOON_DAY: Record<Sign, string> = {
  Aries: "The Moon is in Aries: moods run quick and hot. Good for starting something small; slow down before you snap.",
  Taurus: "The Moon is in Taurus: a steadier, slower day. Comfort, food and finishing things feel good.",
  Gemini: "The Moon is in Gemini: restless and chatty. Messages, errands and short conversations flow.",
  Cancer: "The Moon is in Cancer: feelings sit closer to the surface. Home, family and rest matter more today.",
  Leo: "The Moon is in Leo: you want to be seen. Play, create, and give the praise you'd like to get.",
  Virgo: "The Moon is in Virgo: a tidy-up day. Lists, health and small fixes feel satisfying.",
  Libra: "The Moon is in Libra: you lean towards other people. Good for making peace and making plans together.",
  Scorpio: "The Moon is in Scorpio: feelings run deep and private. Honest talks land; grudges grow if you let them.",
  Sagittarius: "The Moon is in Sagittarius: you want space and something new. Learn, move, get outside.",
  Capricorn: "The Moon is in Capricorn: serious and focused. Work and long-term plans get traction.",
  Aquarius: "The Moon is in Aquarius: cooler, more detached. Friends, groups and odd ideas feel right.",
  Pisces: "The Moon is in Pisces: soft and dreamy. Rest, art and quiet time help more than pushing.",
};

export const PERSONAL_DAY: Record<number, string> = {
  1: "Personal day 1: begin. Start the thing you've been putting off.",
  2: "Personal day 2: cooperate. Listen more than you push.",
  3: "Personal day 3: express. Talk, write, make something.",
  4: "Personal day 4: build. Steady work pays off today.",
  5: "Personal day 5: change. Say yes to something different.",
  6: "Personal day 6: care. Home, family and the people who need you.",
  7: "Personal day 7: reflect. Time alone, study, rest.",
  8: "Personal day 8: act on goals. Money, work and decisions.",
  9: "Personal day 9: let go. Finish, clear out, forgive.",
};

// Transit aspect wording: "transiting X [verb] your natal Y".
export const TRANSIT_TEXT: Record<string, string> = {
  conjunct: "joins", sextile: "opens a door for", square: "presses on", trine: "supports", opposite: "pulls against",
};
export const TRANSIT_TONE: Record<string, string> = {
  conjunct: "This is the loudest theme: it's switched on, for better or worse.",
  sextile: "A small opening. It helps if you act on it.",
  square: "Some friction here. Treat it as a nudge to adjust, not a sign that something's wrong.",
  trine: "This flows easily. A good area to lean into.",
  opposite: "Other people or outside events may mirror this back to you. Look for the middle ground.",
};

// Number pages (/numbers/[n]): fuller numerology text for the core numbers.
export const NUMBER_DEEP: Record<number, { gifts: string; watch: string; love: string; work: string }> = {
  1: { gifts: "Initiative, independence, the nerve to go first.", watch: "Stubbornness, impatience, doing everything alone.", love: "Needs a partner who respects their space and doesn't compete for the lead.", work: "Founding, leading, any role where they set the direction." },
  2: { gifts: "Tact, patience, reading a room before anyone speaks.", watch: "People-pleasing, over-sensitivity, losing themselves in others.", love: "Devoted and attentive; needs gentleness and reassurance back.", work: "Mediation, support, partnerships, counselling, design." },
  3: { gifts: "Words, humour, creativity, lifting a room.", watch: "Scattered energy, starting more than they finish, hiding hurt behind jokes.", love: "Playful and affectionate; needs fun and conversation to stay close.", work: "Writing, performing, teaching, social media, anything creative." },
  4: { gifts: "Discipline, loyalty, building things that last.", watch: "Rigidity, overwork, resisting change.", love: "Steady and dependable; shows love through effort more than words.", work: "Building, planning, finance, engineering, systems." },
  5: { gifts: "Adaptability, curiosity, courage to try new things.", watch: "Restlessness, excess, avoiding commitment.", love: "Needs freedom and variety; feels trapped by routine.", work: "Travel, sales, media, anything fast-moving." },
  6: { gifts: "Care, responsibility, making a place feel like home.", watch: "Over-giving, control, carrying everyone else's problems.", love: "Warm and protective; needs to feel appreciated, not just needed.", work: "Teaching, healing, design, family business, hospitality." },
  7: { gifts: "Depth, analysis, intuition, a love of truth.", watch: "Isolation, suspicion, living in their head.", love: "Slow to open up; needs a partner who respects their quiet.", work: "Research, writing, spirituality, technology, investigation." },
  8: { gifts: "Ambition, judgement, handling money and power.", watch: "Workaholism, control, measuring worth by success.", love: "Loyal and providing; needs to learn that softness isn't weakness.", work: "Business, management, law, finance, leadership." },
  9: { gifts: "Compassion, wisdom, a wide view of the world.", watch: "Martyrdom, holding on to the past, scattered giving.", love: "Generous and idealistic; needs a partner who also cares about the bigger picture.", work: "Humanitarian work, the arts, teaching, healing." },
  11: { gifts: "Intuition, inspiration, sensing what others miss.", watch: "Nervous tension, self-doubt, feeling everything at once.", love: "Deeply connected; needs a calm partner who grounds them.", work: "Counselling, spiritual work, art, teaching, anything that inspires." },
  22: { gifts: "Turning big visions into real, practical results.", watch: "Pressure, perfectionism, feeling the dream is too big.", love: "Committed builders; need a partner who shares the long-term plan.", work: "Large projects, organisations, architecture, leadership." },
  33: { gifts: "Compassion and teaching on a large scale.", watch: "Self-sacrifice, taking on too much responsibility.", love: "Nurturing and devoted; must learn to receive as well as give.", work: "Teaching, healing, service, creative work that helps others." },
};
