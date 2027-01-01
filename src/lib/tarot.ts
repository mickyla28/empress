// Ask the cards: the full 78-card deck (Shan, 2027-01-01). Pictures are the 1909 Pamela Colman Smith drawings,
// recoloured to the Empress palette (public/tarot/SOURCE.md). Major cards carry the site's Marseille numbers
// (8 Justice, 11 Strength), so they match the matrix and /numbers. The Fool is 0 here and 22 in the Matrix.
// Each meaning is three plain sentences: what the card shows, what it says about the question, one thing to do.
// Upright only, by design (Shan: no reversed cards).

export type Tarot = { id: string; name: string; label: string; img: string; matrix?: number; text: [string, string, string] };

const M = (n: number, file: number, name: string, text: [string, string, string]): Tarot => ({
  id: `m${n}`, name, label: n === 0 ? "0" : String(n), img: `/tarot/major-${String(file).padStart(2, "0")}.webp`, matrix: n === 0 ? 22 : n, text,
});

const MAJOR: Tarot[] = [
  M(0, 0, "The Fool", ["A young traveller steps toward a cliff edge, eyes on the sky, a small dog at their heels.", "Your question is asking you to begin before you feel ready. Not knowing the whole path is part of the point.", "Take the first small step today and let the next one show itself."]),
  M(1, 1, "The Magician", ["A figure points one hand up and one down, with every tool they need on the table.", "You already have what this situation needs. What's missing is a clear decision to use it.", "Name what you want in one sentence, then do one thing toward it."]),
  M(2, 2, "The High Priestess", ["A quiet woman sits between a dark and a light pillar, a half-hidden scroll in her lap.", "The answer isn't out there yet. You know more than you're admitting to yourself.", "Stop asking others for a moment. Notice what your gut said first."]),
  M(3, 3, "The Empress", ["A woman rests on soft cushions in a field of ripe wheat, a stream running past.", "This grows through care, not force. Comfort and patience are doing real work here.", "Feed it: give this your time, your attention, and some rest."]),
  M(4, 4, "The Emperor", ["A stern ruler sits on a stone throne carved with rams, mountains behind him.", "This needs structure. Clear rules and steady boundaries will help more than feelings right now.", "Make a plan with dates in it, and hold to it."]),
  M(5, 5, "The Hierophant", ["A teacher raises his hand in blessing over two students kneeling before him.", "Tradition, advice or a proven path has something useful for you here.", "Ask someone who has done this before, and listen to the whole answer."]),
  M(6, 6, "The Lovers", ["Two people stand under an angel, one tree of fruit and one of flame behind them.", "This is about a real choice, and about what you value. Pleasing everyone isn't an option.", "Choose the one that matches who you are, not who you're expected to be."]),
  M(7, 7, "The Chariot", ["A driver stands in a chariot pulled by a black and a white sphinx facing different ways.", "You can move forward, but only if you stop letting two wants pull you apart.", "Pick a direction and commit to it for the next week."]),
  M(8, 11, "Justice", ["A crowned figure holds a raised sword in one hand and balanced scales in the other.", "What happens here follows from what has been done. Honesty will serve you better than strategy.", "Look at the facts without excuses, yours included, then act fairly."]),
  M(9, 9, "The Hermit", ["An old man stands alone on a peak, holding up a lantern with a star inside.", "You need space to hear yourself. The answer comes in quiet, not in a crowd.", "Take an evening alone, offline, and write down what you find."]),
  M(10, 10, "Wheel of Fortune", ["A great wheel turns in the sky, with creatures rising and falling around it.", "Things are shifting and not all of it is yours to control. A turn is coming either way.", "Stay flexible, and be ready to say yes when the timing opens."]),
  M(11, 8, "Strength", ["A calm woman gently closes a lion's jaws, a sign of infinity above her head.", "This is won with patience and softness, not force. Your calm is your power here.", "Respond slowly and kindly, especially to the part of you that wants to roar."]),
  M(12, 12, "The Hanged Man", ["A man hangs upside down by one foot from a living tree, peaceful, a glow around his head.", "Pushing won't work right now. Waiting and looking from another angle will.", "Pause one decision on purpose and see it from the other side."]),
  M(13, 13, "Death", ["A skeleton in armour rides a white horse while a king falls and a sun rises behind.", "Something is ending so something else can start. It's a change, not a punishment.", "Let go of one thing that's already over, and say so out loud."]),
  M(14, 14, "Temperance", ["An angel pours water between two cups, one foot on land and one in a stream.", "Balance and mixing are the answer, not extremes. Go for the middle path.", "Slow down and blend: a little of both, done steadily."]),
  M(15, 15, "The Devil", ["Two figures stand chained to a dark throne, though the chains hang loose around their necks.", "Something has a grip on you: a habit, a fear, a person. It's looser than it feels.", "Name the chain honestly. Then take one step away from it."]),
  M(16, 16, "The Tower", ["Lightning strikes a tall tower, its crown flies off and people fall from the windows.", "Something built on a shaky base is coming down, or needs to. The shock clears the way.", "Don't rebuild the same thing. Ask what was false, and keep what's true."]),
  M(17, 17, "The Star", ["A woman kneels by a pool under a great star, pouring water onto land and back into the water.", "After a hard stretch, hope is real again. Healing is already under way.", "Do one small thing that gives back to you, and trust it's enough."]),
  M(18, 18, "The Moon", ["A path winds between two towers under a moon, a dog and wolf howling, a crayfish crawling out of the water.", "Not everything is what it seems right now. Fear and imagination may be filling in the gaps.", "Don't decide in the dark. Wait for clearer information."]),
  M(19, 19, "The Sun", ["A child rides a white horse under a bright sun, sunflowers over the wall behind.", "This is open, warm and likely to go well. You don't need to hide anything.", "Say it plainly and enjoy it. Good things can stay simple."]),
  M(20, 20, "Judgement", ["An angel sounds a trumpet and people rise from their coffins, arms open.", "You're being called to wake up to something and answer it. It's a fresh start with your eyes open.", "Forgive the old version of you, then make the decision you keep putting off."]),
  M(21, 21, "The World", ["A dancer floats inside a wreath, with a figure watching from each corner.", "A chapter is finishing well. You've learned what this was here to teach.", "Celebrate the finish before you start the next thing."]),
];

// Minors: suit themes and a per-rank sentence pair, written per card below.
type Suit = "wands" | "cups" | "swords" | "pentacles";
const SUIT_NAME: Record<Suit, string> = { wands: "Wands", cups: "Cups", swords: "Swords", pentacles: "Pentacles" };
const RANK = ["Ace", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Page", "Knight", "Queen", "King"];

const MINOR_TEXT: Record<Suit, [string, string, string][]> = {
  wands: [
    ["A hand reaches from a cloud holding a living, sprouting staff.", "A new spark of energy or a fresh idea is here. It wants action, not more planning.", "Start it this week while the fire is still hot."],
    ["A man on a castle wall holds a small globe, looking out to sea.", "You've outgrown where you are and you're weighing what's next.", "Write down the bigger plan you keep dreaming about."],
    ["A figure on a cliff watches three ships sail out to sea.", "What you started is moving. Now it's about looking further ahead.", "Think one step beyond the current goal and prepare for it."],
    ["Two people raise flowers under a garland strung between four staffs, a castle behind.", "There's something to celebrate: a milestone, a home, a welcome.", "Mark the moment with the people who helped you get here."],
    ["Five young men swing staffs at each other, more messy than dangerous.", "There's friction or competition, mostly noise. Everyone wants to be heard.", "Say your piece once, clearly, and stop arguing about the rest."],
    ["A rider wearing a wreath is cheered by a crowd on foot.", "Recognition is close, or deserved. Your effort is being seen.", "Accept the praise without shrinking it."],
    ["A man on high ground holds off six staffs rising from below.", "You're defending something you believe in. You have the better position.", "Hold your ground, but pick which fights are worth it."],
    ["Eight staffs fly through open air over a quiet landscape.", "Things are about to move fast. News or progress is on its way.", "Clear your desk and be ready to respond quickly."],
    ["A bandaged man leans on a staff, eight more standing behind him.", "You're tired but nearly through. One more push is needed.", "Rest where you can, and don't give up this close to the end."],
    ["A man struggles forward carrying ten heavy staffs toward a town.", "You're carrying too much, and some of it isn't yours.", "Put down one responsibility or hand it to someone else."],
    ["A young person in a patterned tunic studies a staff with curiosity.", "A new interest or message is arriving. Keep it playful.", "Try the thing you're curious about, badly, just to start."],
    ["A knight charges forward on a rearing horse, staff in hand.", "There's energy and courage here, and some impatience.", "Act boldly, but check you're heading the right way first."],
    ["A queen sits with a sunflower and a staff, a black cat at her feet.", "Confidence and warmth are your best tools in this.", "Walk in like you belong there, because you do."],
    ["A king sits forward on his throne, ready to rise, a small lizard beside him.", "This needs vision and leadership. Someone has to set the direction.", "Make the call, and explain the bigger picture to others."],
  ],
  cups: [
    ["A hand holds a cup overflowing with five streams, a dove dropping a wafer in.", "New feeling is opening: love, kindness, or a softer heart.", "Let someone in a little more than usual."],
    ["Two people exchange cups under a winged lion's head.", "This is about a real connection, a match, or making up.", "Reach out first and say what the person means to you."],
    ["Three women dance in a garden, raising their cups together.", "Friendship and shared joy are the answer here.", "Call your people and make a plan to see them."],
    ["A young man sits under a tree, arms crossed, ignoring a cup offered from a cloud.", "You may be so stuck on what's missing that you can't see what's offered.", "Look again at the option you've been brushing off."],
    ["A cloaked figure mourns three spilled cups, two full ones still behind them.", "There's grief or regret here, and it's real. Not everything is lost.", "Let yourself feel it, then turn around and see what's still standing."],
    ["A child gives a cup of flowers to a smaller child in an old courtyard.", "The past or a simple kindness has something to offer.", "Reconnect with someone from before, or with something you loved as a kid."],
    ["A figure faces seven cups floating in clouds, each holding a different vision.", "There are many options, and some are fantasies.", "Pick the one that's real and possible, and drop the rest."],
    ["A figure walks away from eight stacked cups toward the mountains at night.", "You're ready to leave something that no longer feeds you.", "Be honest about what you've outgrown, even if it looks fine on paper."],
    ["A content man sits with arms folded, nine cups lined up behind him.", "This looks like a wish coming true, or satisfaction within reach.", "Enjoy what you have, and say thank you for it."],
    ["A family raises their arms under a rainbow of ten cups, children dancing.", "This points to lasting happiness and belonging.", "Invest in the relationships that feel like home."],
    ["A young page looks with surprise at a fish poking out of his cup.", "An unexpected feeling, message or creative idea is arriving.", "Stay open to the strange little thing. It might matter."],
    ["A knight rides slowly forward, holding out a cup like an offering.", "Romance, an invitation, or following your heart is in play.", "Make the gentle offer, and mean it."],
    ["A queen on the shore gazes at an ornate, closed cup.", "This needs empathy and trust in your intuition.", "Listen fully before you respond, to them and to yourself."],
    ["A king sits calmly on a throne floating on a rough sea.", "Emotional steadiness is needed. Stay kind and keep your head.", "Don't react in the moment. Answer tomorrow, calmer."],
  ],
  swords: [
    ["A hand from a cloud holds a sword up through a crown.", "Clarity is here. The truth, said plainly, cuts through the confusion.", "Say exactly what you mean, in the fewest words."],
    ["A blindfolded woman sits by the sea, two swords crossed over her chest.", "You're avoiding a decision to keep the peace.", "Take off the blindfold: list what each choice really costs."],
    ["Three swords pierce a red heart under rain clouds.", "There's hurt here, and it needs to be felt, not hidden.", "Be gentle with yourself and let someone know it hurts."],
    ["A knight lies still on a tomb, hands in prayer, one sword beneath him.", "You need rest and recovery before the next move.", "Take a real break, and don't decide anything big tired."],
    ["A man smiles, holding three swords, while two others walk away defeated.", "Winning the argument may cost more than it's worth.", "Ask yourself whether being right is worth losing them."],
    ["A boatman ferries a mother and child across the water toward calmer land.", "You're moving away from a hard time toward something better.", "Keep going. The quieter shore is close."],
    ["A man sneaks away from a camp carrying five swords, two left behind.", "Something isn't fully honest here, maybe on your side.", "Check your own plan for shortcuts, then choose the straight path."],
    ["A bound, blindfolded woman stands among eight swords, the way out open.", "You feel trapped, but much of the trap is in how you see it.", "Name one small way out, and take it."],
    ["A woman sits up in bed with her face in her hands, nine swords on the wall.", "Worry is keeping you up, and it's bigger at night than by day.", "Write the fear down and look at it again in the morning."],
    ["A figure lies face down with ten swords in their back, a dawn on the horizon.", "Something has hit bottom and is over. It can't get worse from here.", "Let it end fully, and notice the light coming back."],
    ["A young person holds a sword up, watching the wind-blown clouds.", "Curiosity and sharp questions will help you here.", "Ask the awkward question you've been holding back."],
    ["A knight charges at full speed into the wind, sword raised.", "There's urgency here, and a risk of rushing in.", "Move fast only after you've thought it through once."],
    ["A queen holds her sword upright and raises her other hand toward the sky.", "This needs clear boundaries and honest words.", "Say no where you mean no, without over-explaining."],
    ["A king sits facing forward, sword held straight, clouds behind him.", "Logic and fairness should lead this, not mood.", "Decide by the facts, then stand behind it."],
  ],
  pentacles: [
    ["A hand from a cloud offers a golden coin above a garden gate.", "A real, practical opportunity is appearing: money, work or health.", "Take the opportunity seriously and plant the first seed."],
    ["A young man juggles two coins linked by an endless ribbon, ships riding the waves behind.", "You're balancing several things, and it's working, just about.", "Keep it flexible, and drop the ball that matters least."],
    ["A stonemason works in a church while two others look over the plans.", "Teamwork and skill will build this. Your work is being noticed.", "Ask for feedback and put it into the next version."],
    ["A man sits hugging one coin, one under each foot and one on his head.", "Security matters, but holding too tight may be blocking what's next.", "Loosen your grip on one thing: money, control or a plan."],
    ["Two poor figures walk through snow past a glowing church window.", "You may feel left out in the cold, but help is closer than it looks.", "Ask for help. You don't have to do this alone."],
    ["A merchant weighs coins on a scale and hands them to two people kneeling.", "This is about giving and receiving fairly.", "Give where you can, and accept help without shame."],
    ["A farmer leans on his hoe, looking at the coins growing on a bush.", "Your effort is growing, slowly. The harvest isn't here yet.", "Be patient, and check you're tending the right crop."],
    ["A craftsman carves coins at his bench, finished ones on display.", "Steady practice and focus are the path here.", "Put in one focused hour on the skill that matters."],
    ["A well-dressed woman stands in a rich garden, a falcon on her hand.", "You've earned independence and comfort through your own work.", "Enjoy what you've built without needing anyone's approval."],
    ["An old man sits with dogs under an archway while a family lives around him.", "This is about long-term security, family and legacy.", "Think in years, not weeks, and build for them."],
    ["A young person stands in a field, gazing at a coin held up in both hands.", "A new practical lesson or offer deserves your attention.", "Study it properly before you say yes or no."],
    ["A knight sits still on a heavy horse, holding a coin, fields behind him.", "Slow, steady and reliable will get you there.", "Do the boring next step well, then the next."],
    ["A queen sits in a flowering garden, holding a coin in her lap, a rabbit nearby.", "Practical care and a steady home life are the answer.", "Look after the basics: food, sleep, money, home."],
    ["A king sits among vines and grapes, a coin on his knee, a castle behind.", "Success comes from patience, good sense and generosity.", "Make a decision a wise, grounded version of you would make."],
  ],
};

const MINOR: Tarot[] = (Object.keys(MINOR_TEXT) as Suit[]).flatMap((s) =>
  MINOR_TEXT[s].map((text, i) => ({
    id: `${s}-${i + 1}`, name: `${RANK[i]} of ${SUIT_NAME[s]}`, label: "", img: `/tarot/${s}-${String(i + 1).padStart(2, "0")}.webp`, text,
  })),
);

export const DECK: Tarot[] = [...MAJOR, ...MINOR];
