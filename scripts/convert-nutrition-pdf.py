#!/usr/bin/env python3
"""
Convert Supergreen's "Nutritional & Allergen Information" PDF into the JSON
the app consumes.

    python3 scripts/convert-nutrition-pdf.py data/supergreen-nutrition-allergen.pdf \
        --out data/menu.json [--diff src/data.js]

Requires: pip install pdfplumber

How it works
------------
The PDF is a set of tables. Each data row has exactly five numeric cells
(serving g, kcal, carbs, fat, protein) followed by nine allergen columns.
Allergens are not text: a ticked cell is drawn as a dark-green filled square
(~13 pt) with a white tick on top. The script:

1. Finds every table header (the word "Servings") and reads the allergen
   column x-centres from the header labels to its right.
2. Groups numeric words by their vertical position into rows, and takes the
   words to the left of the first number as the item name (names wrap onto two
   lines, so any name word within the row band is included).
3. Assigns each dark-green square to the nearest row band and allergen column.
4. Names the section from the label in the table's top-left cell ("Bases",
   "Cold Toppings", ...) or "Signature Bowls" when that cell is empty.

Output shape mirrors DATA in src/data.js, minus emojis (those live in the app).
Numbers are kept as printed in the PDF (e.g. 1.2 g fat), not rounded.
"""

import argparse
import json
import re
import sys
from collections import defaultdict

try:
    import pdfplumber
except ImportError:  # pragma: no cover
    sys.exit("pdfplumber is required: pip install pdfplumber")

ALLERGEN_ORDER = ["Gluten", "Dairy", "Egg", "Fish", "Sesame", "Shellfish", "Soy", "Nuts", "Allium"]
SECTION_KEYS = {
    "signature bowls": "signatureBowls",
    "bases": "bases",
    "proteins": "proteins",
    "protein": "proteins",
    "hot toppings": "hotToppings",
    "cold toppings": "coldToppings",
    "dressing": "dressings",
    "dressings": "dressings",
}
NUMERIC = re.compile(r"^\d+(\.\d+)?$")
CHECK_FILL = (0.0, 0.2431, 0.149)  # Supergreen dark green as drawn in the PDF
ROW_BAND = 16  # pt: half-height tolerance for grouping words/marks into a row


def num(s):
    return float(s) if "." in s else int(s)


def is_check(curve):
    """A ticked allergen cell: small dark-green filled square."""
    if not curve.get("fill"):
        return False
    col = curve.get("non_stroking_color")
    if not col or len(col) < 3:
        return False
    if any(abs(a - b) > 0.02 for a, b in zip(col[:3], CHECK_FILL)):
        return False
    w, h = curve["x1"] - curve["x0"], curve["bottom"] - curve["top"]
    return 9 <= w <= 16 and 9 <= h <= 16


def parse_page(page, meta):
    words = page.extract_words(keep_blank_chars=False, use_text_flow=False)
    checks = [c for c in page.curves if is_check(c)]

    # Page-level metadata (only on the first page, harmless elsewhere).
    text = page.extract_text() or ""
    m = re.search(r"Last Updated\s+([A-Za-z]+\s+\d{4})", text)
    if m and not meta.get("lastUpdated"):
        meta["lastUpdated"] = m.group(1)

    # 1. Table headers: one per "Servings" word.
    headers = [w for w in words if w["text"] == "Servings"]
    tables = []
    for h in headers:
        hy = (h["top"] + h["bottom"]) / 2
        # Allergen labels sit on the same line (or slightly below) the "Servings" label.
        cols = {}
        for w in words:
            if w["text"] in ALLERGEN_ORDER and w["x0"] > h["x1"] and abs(((w["top"] + w["bottom"]) / 2) - hy) < 12:
                cols[w["text"]] = (w["x0"] + w["x1"]) / 2
        if len(cols) != len(ALLERGEN_ORDER):
            continue
        # Section label: words to the left of "Servings" within the header band.
        # The label cell spans the two header lines, so it is centred a little above "Servings".
        label_words = [w for w in words if w["x1"] < h["x0"] - 4 and -30 < (((w["top"] + w["bottom"]) / 2) - hy) < 6]
        label = " ".join(w["text"] for w in sorted(label_words, key=lambda w: (round(w["top"]), w["x0"])))
        section = SECTION_KEYS.get(label.strip().lower())
        if section is None:
            # No cell label → look for a heading above the table (e.g. "Signature Bowls").
            above = [w for w in words if w["bottom"] < h["top"] and w["bottom"] > h["top"] - 60]
            heading = " ".join(w["text"] for w in sorted(above, key=lambda w: (round(w["top"]), w["x0"])))
            for key, val in SECTION_KEYS.items():
                if key in heading.lower():
                    section = val
                    break
        if section is None:
            raise SystemExit(f"Could not name the table at y={hy:.0f} on page {page.page_number} (label={label!r})")
        tables.append({"section": section, "top": h["bottom"], "cols": cols, "servings_x": h["x0"]})

    # Table vertical extents: from its header down to the next header (or page end).
    tables.sort(key=lambda t: t["top"])
    for i, t in enumerate(tables):
        t["bottom"] = tables[i + 1]["top"] - 40 if i + 1 < len(tables) else page.height

    # 2. Rows: clusters of numeric words sharing a baseline.
    numeric = [w for w in words if NUMERIC.match(w["text"])]
    by_line = defaultdict(list)
    for w in numeric:
        by_line[round((w["top"] + w["bottom"]) / 2 / 4) * 4].append(w)

    items = []
    for cy, ws in by_line.items():
        ws.sort(key=lambda w: w["x0"])
        if len(ws) != 5:
            continue
        table = next((t for t in tables if t["top"] <= cy <= t["bottom"]), None)
        if table is None:
            continue
        first_x = ws[0]["x0"]
        name_words = [
            w for w in words
            if w["x1"] <= first_x - 2 and not NUMERIC.match(w["text"])
            and abs(((w["top"] + w["bottom"]) / 2) - cy) <= ROW_BAND
        ]  # note: names may legitimately contain allergen words ("Sesame Tofu", "Ginger Soy")
        name = " ".join(w["text"] for w in sorted(name_words, key=lambda w: (round(w["top"]), w["x0"])))
        name = re.sub(r"-\s+", "-", name)  # "Sous- Vide" → "Sous-Vide"
        serving, cal, carbs, fat, protein = (num(w["text"]) for w in ws)

        # 3. Allergens: checks in this row band, mapped to the nearest column.
        allergens = []
        for c in checks:
            ccy = (c["top"] + c["bottom"]) / 2
            if abs(ccy - cy) > ROW_BAND:
                continue
            ccx = (c["x0"] + c["x1"]) / 2
            col = min(table["cols"], key=lambda k: abs(table["cols"][k] - ccx))
            if abs(table["cols"][col] - ccx) < 20:
                allergens.append(col)
        allergens = [a for a in ALLERGEN_ORDER if a in allergens]

        items.append({
            "section": table["section"],
            "order": (page.page_number, cy),
            "item": {
                "name": name,
                "serving": serving,
                "cal": cal,
                "carbs": carbs,
                "fat": fat,
                "protein": protein,
                "allergens": allergens,
            },
        })
    return items


def convert(pdf_path):
    meta = {"source": pdf_path.split("/")[-1]}
    rows = []
    with pdfplumber.open(pdf_path) as pdf:
        for page in pdf.pages:
            rows.extend(parse_page(page, meta))
    data = {k: [] for k in ["signatureBowls", "bases", "proteins", "hotToppings", "coldToppings", "dressings"]}
    for r in sorted(rows, key=lambda r: r["order"]):
        data[r["section"]].append(r["item"])
    return {"meta": meta, "data": data}


def load_current(data_js_path):
    """Read DATA out of src/data.js without a JS runtime (it is a plain object literal)."""
    src = open(data_js_path, encoding="utf-8").read()
    start = src.index("export const DATA = ") + len("export const DATA = ")
    body = src[start:]
    body = body[: body.rindex("};") + 1]
    body = re.sub(r"//.*", "", body)                       # comments
    body = re.sub(r"(\w+):", r'"\1":', body)               # bare keys
    body = body.replace("'", '"')
    body = re.sub(r",(\s*[}\]])", r"\1", body)             # trailing commas
    return json.loads(body)


def diff(current, fresh):
    """Print what differs between the app's data and the PDF, per item and field."""
    changes = 0
    for section, new_items in fresh.items():
        old_by_name = {i["name"]: i for i in current.get(section, [])}
        new_by_name = {i["name"]: i for i in new_items}
        for name in old_by_name.keys() - new_by_name.keys():
            print(f"[{section}] REMOVED in PDF: {name}"); changes += 1
        for name in new_by_name.keys() - old_by_name.keys():
            print(f"[{section}] NEW in PDF: {name}"); changes += 1
        for name in new_by_name.keys() & old_by_name.keys():
            o, n = old_by_name[name], new_by_name[name]
            for f in ["serving", "cal", "carbs", "fat", "protein"]:
                if o[f] != n[f]:
                    print(f"[{section}] {name}: {f} {o[f]} → {n[f]}"); changes += 1
            oa, na = set(o.get("allergens", [])), set(n["allergens"])
            if oa != na:
                added, removed = sorted(na - oa), sorted(oa - na)
                print(f"[{section}] {name}: allergens +{added} -{removed}"); changes += 1
    print(f"\n{changes} difference(s)." if changes else "\nNo differences.")
    return changes


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("pdf")
    ap.add_argument("--out", help="write JSON here (default: stdout)")
    ap.add_argument("--diff", metavar="DATA_JS", help="compare against src/data.js and print differences")
    args = ap.parse_args()

    result = convert(args.pdf)
    counts = {k: len(v) for k, v in result["data"].items()}
    print(f"Parsed {sum(counts.values())} items {counts} (last updated {result['meta'].get('lastUpdated', '?')})", file=sys.stderr)

    if args.diff:
        diff(load_current(args.diff), result["data"])

    out = json.dumps(result, indent=2, ensure_ascii=False) + "\n"
    if args.out:
        open(args.out, "w", encoding="utf-8").write(out)
        print(f"Wrote {args.out}", file=sys.stderr)
    elif not args.diff:
        sys.stdout.write(out)


if __name__ == "__main__":
    main()
