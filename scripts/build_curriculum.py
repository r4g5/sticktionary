"""
Sticktionary Master Curriculum Builder

Enriches curated, silhouette-safe visual vocabulary pools with real ESL metadata
from the local Lingevo vocab collections:
  - NGSL (New General Service List)
  - CEFR-J v1.5 (A1-B2) + Octanove C1-C2
  - OANC Spoken Frequency (per million words)

Outputs:
  curriculum/master_curriculum.json
  curriculum/CURRICULUM.md
"""

import csv
import json
import os

RESOURCES_DIR = r"C:\Users\plrmx\Documents\APPS\resources\vocab collections"
REPO_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(REPO_ROOT, "curriculum")
os.makedirs(OUT_DIR, exist_ok=True)

CEFR_ORDER = {"A1": 1, "A2": 2, "B1": 3, "B2": 4, "C1": 5, "C2": 6}

# Already live in assets/stickers/indie-vinyl/
LIVE_PACKS = {
    "fruit-and-veg",
    "fruit-and-veg-2",
    "fruit-and-veg-3",
    "cafe-and-bakery",
    "meals-and-street-food",
    "kitchen-gear",
    "exotic-fruit",
    "pets-and-farm",
    "wild-and-forest",
    "safari-and-zoo",
    "ocean-and-bugs",
    "weather-and-sky",
    "exotic-wildlife",
    "everyday-wear",
    "weather-and-accessories",
    "parts-of-clothing",
    "living-and-bedroom",
    "bathroom-and-care",
    "tools-and-diy",
    "desk-and-school",
    "gadgets-and-tech",
    "science-lab",
    "vehicles",
    "around-town",
    "airport-and-adventure",
    "sports-gear",
    "music-and-art",
    "rare-instruments",
    "body-and-face",
    "health-and-medical",
    "garden-and-plants",
    "space-and-cosmos",
    "everyday-actions",
    "daily-routine-verbs",
    "outdoor-actions",
    "desserts-and-sweets",
    "dinosaurs-and-prehistoric",
    "jobs-and-uniforms",
    "emotions-and-feelings",
}

# Curated, 100% visually distinct, silhouette-safe ESL categories.
# Every pack is an exact multiple of 9 words (matching our 3x3 sticker sheet pipeline).
CATEGORIES_SPEC = [
    {
        "id": "food",
        "title": "Food & Drink",
        "emoji": "🍎",
        "accentColor": "#FF6B4A",
        "packs": [
            {
                "id": "fruit-and-veg",
                "title": "Fruit & Veg (Part 1)",
                "words": ["apple", "banana", "carrot", "broccoli", "strawberry", "avocado", "grapes", "corn", "watermelon"],
            },
            {
                "id": "fruit-and-veg-2",
                "title": "Fruit & Veg (Part 2)",
                "words": ["orange", "lemon", "tomato", "potato", "onion", "pepper", "cucumber", "mushroom", "pear"],
            },
            {
                "id": "fruit-and-veg-3",
                "title": "Fruit & Veg (Part 3)",
                "words": ["cherry", "peach", "pumpkin", "eggplant", "garlic", "lettuce", "radish", "pea", "celery"],
            },
            {
                "id": "cafe-and-bakery",
                "title": "Café & Bakery",
                "words": ["coffee", "tea", "croissant", "donut", "cupcake", "milk", "juice", "bread", "cheese"],
            },
            {
                "id": "meals-and-street-food",
                "title": "Meals & Street Food",
                "words": ["pizza", "burger", "sushi", "taco", "noodles", "salad", "sandwich", "soup", "fries"],
            },
            {
                "id": "kitchen-gear",
                "title": "Kitchen Gear",
                "words": ["fork", "spoon", "knife", "mug", "teapot", "pan", "blender", "kettle", "whisk"],
            },
            {
                "id": "desserts-and-sweets",
                "title": "Desserts & Sweets",
                "words": ["cake", "icecream", "cookie", "pancake", "waffle", "chocolate", "lollipop", "honey", "popcorn"],
            },
            {
                "id": "exotic-fruit",
                "title": "Exotic Fruit",
                "isBonusAdvanced": True,
                "words": ["dragonfruit", "pomegranate", "papaya", "kiwi", "mango", "pineapple", "coconut", "fig", "lychee"],
            },
        ],
    },
    {
        "id": "animals",
        "title": "Animals & Nature",
        "emoji": "🦊",
        "accentColor": "#22C55E",
        "packs": [
            {
                "id": "pets-and-farm",
                "title": "Pets & Farm",
                "words": ["dog", "cat", "rabbit", "goldfish", "parrot", "cow", "pig", "chicken", "horse"],
            },
            {
                "id": "wild-and-forest",
                "title": "Wild & Forest",
                "words": ["fox", "bear", "owl", "deer", "squirrel", "wolf", "hedgehog", "raccoon", "frog"],
            },
            {
                "id": "safari-and-zoo",
                "title": "Safari & Zoo",
                "words": ["lion", "elephant", "giraffe", "zebra", "monkey", "tiger", "penguin", "kangaroo", "panda"],
            },
            {
                "id": "ocean-and-bugs",
                "title": "Ocean & Bugs",
                "words": ["whale", "octopus", "shark", "turtle", "crab", "butterfly", "bee", "ladybug", "snail"],
            },
            {
                "id": "weather-and-sky",
                "title": "Weather & Sky",
                "words": ["sun", "rainbow", "cloud", "lightning", "snowflake", "tornado", "moon", "volcano", "comet"],
            },
            {
                "id": "exotic-wildlife",
                "title": "Exotic Wildlife",
                "isBonusAdvanced": True,
                "words": ["flamingo", "chameleon", "toucan", "platypus", "sloth", "peacock", "jellyfish", "seahorse", "axolotl"],
            },
        ],
    },
    {
        "id": "clothes",
        "title": "Clothes & Style",
        "emoji": "👟",
        "accentColor": "#6366F1",
        "packs": [
            {
                "id": "everyday-wear",
                "title": "Everyday Wear",
                "words": ["shirt", "jeans", "dress", "jacket", "sweater", "shorts", "skirt", "socks", "sneakers"],
            },
            {
                "id": "weather-and-accessories",
                "title": "Accessories & Cold Gear",
                "words": ["hat", "scarf", "gloves", "boots", "sunglasses", "watch", "umbrella", "belt", "backpack"],
            },
            {
                "id": "parts-of-clothing",
                "title": "Parts of Clothing",
                "isBonusAdvanced": True,
                "words": ["zipper", "button", "collar", "pocket", "sleeve", "shoelace", "buckle", "hood", "heel"],
            },
        ],
    },
    {
        "id": "home",
        "title": "Home & Everyday Objects",
        "emoji": "🛋️",
        "accentColor": "#14B8A6",
        "packs": [
            {
                "id": "living-and-bedroom",
                "title": "Living & Bedroom",
                "words": ["sofa", "bed", "lamp", "chair", "pillow", "clock", "rug", "bookshelf", "candle"],
            },
            {
                "id": "bathroom-and-care",
                "title": "Bathroom & Self-Care",
                "words": ["toothbrush", "soap", "towel", "comb", "mirror", "bathtub", "shampoo", "sponge", "hairdryer"],
            },
            {
                "id": "tools-and-diy",
                "title": "Tools & DIY",
                "isBonusAdvanced": True,
                "words": ["hammer", "wrench", "screwdriver", "saw", "ladder", "flashlight", "padlock", "drill", "paintroller"],
            },
        ],
    },
    {
        "id": "school-office",
        "title": "School & Tech",
        "emoji": "💻",
        "accentColor": "#3B82F6",
        "packs": [
            {
                "id": "desk-and-school",
                "title": "Desk & Classroom",
                "words": ["pencil", "notebook", "scissors", "ruler", "eraser", "globe", "calculator", "stapler", "crayon"],
            },
            {
                "id": "gadgets-and-tech",
                "title": "Gadgets & Tech",
                "words": ["laptop", "smartphone", "headphones", "camera", "keyboard", "mouse", "battery", "charger", "printer"],
            },
            {
                "id": "science-lab",
                "title": "Science Lab",
                "isBonusAdvanced": True,
                "words": ["microscope", "telescope", "magnet", "beaker", "thermometer", "compass", "prism", "fossil", "DNA"],
            },
        ],
    },
    {
        "id": "travel",
        "title": "City & Travel",
        "emoji": "✈️",
        "accentColor": "#0EA5E9",
        "packs": [
            {
                "id": "vehicles",
                "title": "Vehicles",
                "words": ["car", "bus", "bicycle", "train", "airplane", "boat", "taxi", "motorcycle", "helicopter"],
            },
            {
                "id": "around-town",
                "title": "Around Town",
                "words": ["bridge", "fountain", "bench", "mailbox", "lighthouse", "tent", "castle", "skyscraper", "signpost"],
            },
            {
                "id": "airport-and-adventure",
                "title": "Travel & Adventure",
                "isBonusAdvanced": True,
                "words": ["suitcase", "passport", "map", "binoculars", "ticket", "anchor", "snorkel", "lantern", "hammock"],
            },
        ],
    },
    {
        "id": "hobbies",
        "title": "Sports, Music & Art",
        "emoji": "🎸",
        "accentColor": "#8B5CF6",
        "packs": [
            {
                "id": "sports-gear",
                "title": "Sports Gear",
                "words": ["basketball", "football", "tennis", "skateboard", "helmet", "trophy", "dumbbell", "surfboard", "whistle"],
            },
            {
                "id": "music-and-art",
                "title": "Music & Art",
                "words": ["guitar", "piano", "drum", "violin", "microphone", "palette", "paintbrush", "easel", "trumpet"],
            },
            {
                "id": "rare-instruments",
                "title": "Rare Instruments",
                "isBonusAdvanced": True,
                "words": ["accordion", "harp", "banjo", "saxophone", "xylophone", "tambourine", "bagpipes", "cello", "ukulele"],
            },
        ],
    },
    {
        "id": "body-health",
        "title": "Body & Health",
        "emoji": "🩺",
        "accentColor": "#EC4899",
        "packs": [
            {
                "id": "body-and-face",
                "title": "Body & Face",
                "words": ["eye", "ear", "nose", "hand", "foot", "tooth", "heart", "brain", "bone"],
            },
            {
                "id": "health-and-medical",
                "title": "Doctor & First Aid",
                "isBonusAdvanced": True,
                "words": ["stethoscope", "bandage", "syringe", "firstaid", "crutch", "wheelchair", "capsule", "ambulance", "mask"],
            },
        ],
    },
    {
        "id": "garden-space",
        "title": "Garden, Plants & Space",
        "emoji": "🌻",
        "accentColor": "#10B981",
        "packs": [
            {
                "id": "garden-and-plants",
                "title": "Garden & Flowers",
                "words": ["sunflower", "rose", "cactus", "tulip", "daisy", "acorn", "leaf", "pinecone", "clover"],
            },
            {
                "id": "space-and-cosmos",
                "title": "Space & Cosmos",
                "isBonusAdvanced": True,
                "words": ["rocket", "astronaut", "satellite", "planet", "asteroid", "ufo", "rover", "nebula", "eclipse"],
            },
            {
                "id": "dinosaurs-and-prehistoric",
                "title": "Dinosaurs & Prehistoric",
                "isBonusAdvanced": True,
                "words": ["trex", "triceratops", "stegosaurus", "pterodactyl", "mammoth", "sabertooth", "amber", "footprint", "skeleton"],
            },
        ],
    },
    {
        "id": "actions",
        "title": "Visual Action Verbs",
        "emoji": "🏃",
        "accentColor": "#EF4444",
        "packs": [
            {
                "id": "everyday-actions",
                "title": "Everyday Actions",
                "words": ["run", "jump", "swim", "cook", "read", "sleep", "paint", "sing", "dance"],
            },
            {
                "id": "daily-routine-verbs",
                "title": "Daily Routine Verbs",
                "words": ["brush", "wash", "eat", "drink", "write", "draw", "laugh", "cry", "wave"],
            },
            {
                "id": "outdoor-actions",
                "title": "Active Verbs",
                "isBonusAdvanced": True,
                "words": ["climb", "ski", "surf", "juggle", "kayak", "hike", "skate", "knit", "garden"],
            },
        ],
    },
    {
        "id": "people",
        "title": "People, Jobs & Feelings",
        "emoji": "🧑‍⚕️",
        "accentColor": "#F59E0B",
        "packs": [
            {
                "id": "jobs-and-uniforms",
                "title": "Jobs & Uniforms",
                "words": ["chef", "doctor", "firefighter", "pilot", "detective", "farmer", "teacher", "police", "mechanic"],
            },
            {
                "id": "emotions-and-feelings",
                "title": "Emotions & Feelings",
                "words": ["happy", "sad", "angry", "surprised", "scared", "sleepy", "proud", "confused", "excited"],
            },
        ],
    },
]


def load_resources():
    with open(os.path.join(RESOURCES_DIR, "ngsl.json"), encoding="utf-8") as f:
        ngsl = json.load(f)

    with open(os.path.join(RESOURCES_DIR, "cefrj", "cefrj_levels.json"), encoding="utf-8") as f:
        cefrj = json.load(f).get("words", {})

    with open(os.path.join(RESOURCES_DIR, "cefrj", "octanove_c1c2_levels.json"), encoding="utf-8") as f:
        octanove = json.load(f).get("words", {})

    spoken_freq = {}
    with open(os.path.join(RESOURCES_DIR, "oanc_wordfreq_spoken.csv"), encoding="utf-8") as f:
        reader = csv.DictReader(f)
        for row in reader:
            w = row["word"].strip().lower()
            try:
                spoken_freq[w] = float(row["per_million"])
            except ValueError:
                pass

    return ngsl, cefrj, octanove, spoken_freq


def get_word_meta(word: str, ngsl, cefrj, octanove, spoken_freq):
    key = word.lower()
    in_ngsl = key in ngsl
    cefr = None
    if key in cefrj:
        cefr = cefrj[key].get("level")
    elif key in octanove:
        cefr = octanove[key].get("level")

    freq = round(spoken_freq.get(key, 0.0), 2)
    ngsl_entry = ngsl.get(key, {})
    return {
        "id": key,
        "word": word if word.isupper() else word.capitalize(),
        "cefr": cefr or ("B1" if not in_ngsl else "A2"),
        "inNgsl": in_ngsl,
        "spokenPerMillion": freq,
        "ngslDefinition": ngsl_entry.get("definition"),
        "ngslExample": ngsl_entry.get("example"),
    }


def main():
    ngsl, cefrj, octanove, spoken_freq = load_resources()

    total_words = 0
    total_packs = 0
    live_words = 0
    ngsl_hits = 0

    output_categories = []
    md_lines = [
        "# Sticktionary Master Curriculum",
        "",
        "Data-enriched visual vocabulary syllabus grounded in **NGSL**, **CEFR-J v1.5**, **Octanove C1-C2**, and **OANC Spoken Frequency**.",
        "",
    ]

    for cat in CATEGORIES_SPEC:
        cat_packs = []
        cat_word_count = 0
        for p in cat["packs"]:
            enriched_words = [
                get_word_meta(w, ngsl, cefrj, octanove, spoken_freq)
                for w in p["words"]
            ]
            # Compute pack level from median CEFR of its words
            levels = sorted(CEFR_ORDER.get(w["cefr"], 2) for w in enriched_words)
            median_num = levels[len(levels) // 2]
            pack_level = next((k for k, v in CEFR_ORDER.items() if v == median_num), "A2")
            if p.get("isBonusAdvanced") and CEFR_ORDER[pack_level] < 3:
                pack_level = "B1"

            is_live = p["id"] in LIVE_PACKS
            total_packs += 1
            total_words += len(enriched_words)
            cat_word_count += len(enriched_words)
            if is_live:
                live_words += len(enriched_words)
            ngsl_hits += sum(1 for w in enriched_words if w["inNgsl"])

            cat_packs.append({
                "id": p["id"],
                "title": p["title"],
                "level": pack_level,
                "isBonusAdvanced": bool(p.get("isBonusAdvanced", False)),
                "status": "live" if is_live else "queued",
                "wordCount": len(enriched_words),
                "words": enriched_words,
            })

        output_categories.append({
            "id": cat["id"],
            "title": cat["title"],
            "emoji": cat["emoji"],
            "accentColor": cat["accentColor"],
            "wordCount": cat_word_count,
            "packs": cat_packs,
        })

    master = {
        "summary": {
            "categories": len(output_categories),
            "packs": total_packs,
            "totalWords": total_words,
            "liveWords": live_words,
            "queuedWords": total_words - live_words,
            "ngslMatchedWords": ngsl_hits,
        },
        "categories": output_categories,
    }

    json_path = os.path.join(OUT_DIR, "master_curriculum.json")
    with open(json_path, "w", encoding="utf-8") as f:
        json.dump(master, f, indent=2, ensure_ascii=False)

    # Write human-readable Markdown syllabus
    md_lines.append(
        f"**Totals:** {len(output_categories)} Categories • {total_packs} Packs (3×3 sheets) • "
        f"**{total_words} visual words** ({live_words} live, {total_words - live_words} queued • {ngsl_hits} in NGSL)"
    )
    md_lines.append("")

    for cat in output_categories:
        md_lines.append(f"## {cat['emoji']} {cat['title']} ({cat['wordCount']} words)")
        md_lines.append("")
        md_lines.append("| Pack | Status | Level | Words (CEFR) |")
        md_lines.append("| :--- | :--- | :--- | :--- |")
        for p in cat["packs"]:
            badge = "✅ LIVE" if p["status"] == "live" else "⏳ Queued"
            title = f"**{p['title']}** *(Bonus)*" if p["isBonusAdvanced"] else p["title"]
            wlist = ", ".join(f"{w['word']} ({w['cefr']})" for w in p["words"])
            md_lines.append(f"| {title} | {badge} | {p['level']} | {wlist} |")
        md_lines.append("")

    md_path = os.path.join(OUT_DIR, "CURRICULUM.md")
    with open(md_path, "w", encoding="utf-8") as f:
        f.write("\n".join(md_lines))

    print(json.dumps(master["summary"], indent=2))
    print(f"Wrote {json_path} and {md_path}")


if __name__ == "__main__":
    main()
