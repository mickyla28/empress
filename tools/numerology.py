"""Empress numerology, Destiny Matrix and tarot birth cards (prototype).

Usage:
  python3 tools/numerology.py "SHAN MICKYLA CORPUZ REBOSO" 2005-12-28 [--year 2027] [--y-consonant]
  python3 tools/numerology.py --couple 2005-12-28 2006-08-16

Rules (approved, see CLAUDE.md):
- Pythagorean letter values, A=1 ... I=9, J=1 ...
- Reduce each component first, keep master numbers 11, 22, 33.
- Life Path = reduce(month) + reduce(day) + reduce(year).
- Y counts as a vowel by default (when it sounds like one); --y-consonant flips it.
- Destiny Matrix (Ladini method): A=day, B=month, C=digit-sum(year), D=A+B+C, E=A+B+C+D,
  each reduced to 1..22. Uses Marseille numbering: 8=Justice, 11=Strength.
- Tarot birth card (Mary Greer): month+day+year summed, digit-sum to <=21, then reduce again
  for the pair. Uses Rider-Waite numbering: 8=Strength, 11=Justice.
"""
import sys
from collections import Counter

VAL = {c: (i % 9) + 1 for i, c in enumerate("ABCDEFGHIJKLMNOPQRSTUVWXYZ")}
MASTER = (11, 22, 33)
RWS = ["The Fool", "The Magician", "The High Priestess", "The Empress", "The Emperor", "The Hierophant",
       "The Lovers", "The Chariot", "Strength", "The Hermit", "Wheel of Fortune", "Justice",
       "The Hanged Man", "Death", "Temperance", "The Devil", "The Tower", "The Star", "The Moon",
       "The Sun", "Judgement", "The World"]
MARSEILLE = RWS.copy()
MARSEILLE[8], MARSEILLE[11] = "Justice", "Strength"
MARSEILLE[22 % 22] = "The Fool"  # 22 in the matrix = The Fool


def digits(n):
    return sum(map(int, str(n)))


def red(n, keep_master=True):
    while n > 9 and not (keep_master and n in MASTER):
        n = digits(n)
    return n


def arcana(n):
    while n > 22:
        n = digits(n)
    return n


def name_numbers(name, y_vowel=True):
    vowels = set("AEIOU" + ("Y" if y_vowel else ""))
    words = [w for w in name.upper().split() if w]
    ex = red(sum(red(sum(VAL[c] for c in w if c in VAL)) for w in words))
    su = red(sum(red(sum(VAL[c] for c in w if c in vowels)) for w in words))
    pe = red(sum(red(sum(VAL[c] for c in w if c in VAL and c not in vowels)) for w in words))
    present = Counter(VAL[c] for w in words for c in w if c in VAL)
    lessons = [n for n in range(1, 10) if n not in present]
    return {"expression": ex, "soul_urge": su, "personality": pe, "karmic_lessons": lessons}


def date_numbers(date, year=None):
    y, m, d = map(int, date.split("-"))
    lp = red(red(m) + red(d) + red(y))
    out = {"life_path": lp, "birthday": red(d), "karmic_debt_day": d if d in (13, 14, 16, 19) else None}
    if year:
        out[f"personal_year_{year}"] = red(red(m) + red(d) + red(year), keep_master=False)
    return out


def matrix(date):
    y, m, d = map(int, date.split("-"))
    A, B, C = arcana(d), arcana(m), arcana(digits(y))
    D = arcana(A + B + C)
    E = arcana(A + B + C + D)
    return {k: f"{v} {MARSEILLE[v % 22]}" for k, v in
            {"A_personality_day": A, "B_talents_month": B, "C_material_year": C, "D_karmic_bottom": D, "E_center": E}.items()}


def birth_cards(date):
    y, m, d = map(int, date.split("-"))
    n = digits(y + m + d)
    while n > 21:
        n = digits(n)
    cards = [n]
    while cards[-1] > 9:
        cards.append(digits(cards[-1]))
    return [f"{c} {RWS[c]}" for c in cards]


def couple_matrix(d1, d2):
    a, b = matrix_raw(d1), matrix_raw(d2)
    A, B, C = (arcana(a[i] + b[i]) for i in range(3))
    D = arcana(A + B + C)
    E = arcana(A + B + C + D)
    return {"center": f"{E} {MARSEILLE[E % 22]}", "note": "One of several competing couple-matrix methods"}


def matrix_raw(date):
    y, m, d = map(int, date.split("-"))
    A, B, C = arcana(d), arcana(m), arcana(digits(y))
    return A, B, C


if __name__ == "__main__":
    args = sys.argv[1:]
    if args and args[0] == "--couple":
        print(couple_matrix(args[1], args[2]))
        sys.exit()
    if len(args) < 2:
        print(__doc__)
        sys.exit(1)
    name, date = args[0], args[1]
    year = int(args[args.index("--year") + 1]) if "--year" in args else None
    res = {**date_numbers(date, year), **name_numbers(name, "--y-consonant" not in args)}
    res["maturity"] = red(res["life_path"] + res["expression"])
    res["matrix"] = matrix(date)
    res["birth_cards"] = birth_cards(date)
    for k, v in res.items():
        print(f"{k}: {v}")
