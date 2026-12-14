#!/usr/bin/env python3
"""تحديث أسعار الذهب والعملات في prices.json

بيشتغل من GitHub Actions كل يوم. مفيش مفاتيح ولا أسرار:
- الأونصة: api.gold-api.com
- العملات: currency-api (jsDelivr)
- ذهب الصاغة في مصر: صفحات يومية ثابتة الرابط، ولو فشلت الأرقام بتتحسب من سعر الأونصة والدولار
  وبتتعلّم estimated=true.
"""

import datetime
import json
import re
import sys
import urllib.request

try:
    from zoneinfo import ZoneInfo
    CAIRO = ZoneInfo("Africa/Cairo")
except Exception:  # pragma: no cover
    CAIRO = datetime.timezone(datetime.timedelta(hours=2))

AR_DAYS = {0: "الاثنين", 1: "الثلاثاء", 2: "الأربعاء", 3: "الخميس", 4: "الجمعة", 5: "السبت", 6: "الأحد"}
AR_MONTHS = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"]
UA = {"User-Agent": "Mozilla/5.0 (compatible; masrofy-prices/1.0; +https://github.com/ahmedsaadawy2018/masrofy)"}
OUNCE_GRAMS = 31.1034768
EGYPT_PAGES = [
    ("dahabchart", "https://dahabchart.com/news/gold-price-today"),
    ("theprice1", "https://theprice1.com/gold-prices-today-in-egypt/"),
]
FX_KEYS = ["USD", "EUR", "SAR", "AED", "GBP"]


def fetch(url, timeout=30):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.read().decode("utf-8", "replace")


def norm_digits(text):
    return text.translate(str.maketrans("٠١٢٣٤٥٦٧٨٩", "0123456789")).replace("\u066c", "")


def to_num(raw):
    try:
        return float(raw.replace(",", "").replace("٬", ""))
    except (TypeError, ValueError):
        return None


def extract_egypt(html):
    text = norm_digits(re.sub(r"<[^>]+>", " ", html))
    out = {}
    for kar, lo, hi in ((24, 4000, 12000), (21, 3500, 10500), (18, 3000, 9000)):
        for m in re.finditer(r"عيار\s*" + str(kar) + r"\s*[^\d]{0,25}(\d[\d,\.]{3,})", text):
            v = to_num(m.group(1))
            if v and lo <= v <= hi:
                out[kar] = v
                break
    for m in re.finditer(r"الجنيه الذهب\s*[^\d]{0,40}(\d[\d,\.]{4,})", text):
        v = to_num(m.group(1))
        if v and 25000 <= v <= 90000:
            out["pound"] = v
            break
    return out


def load_previous():
    try:
        with open("prices.json", encoding="utf-8") as fh:
            return json.load(fh)
    except Exception as exc:
        print("no previous prices.json:", exc)
        return {}


def usd_change_block(prev, new_usd, today):
    """يقارن سعر الدولار الجديد بآخر سعر منشور، ويحفظه عشان يبقى هو الأساس بكرة.

    - لو الملف القديم اتنشر في يوم تاني: السعر القديم هو previous_close.
    - لو نفس اليوم (تشغيل تاني): بنسيب المقارنة زي ما هي عشان ما نضيّعش سعر امبارح.
    """
    prev_fx = (prev.get("fx") or {}).get("USD")
    prev_block = prev.get("usd_change") or {}
    prev_date = str(prev.get("updated_at") or "")[:10]
    threshold = prev_block.get("threshold")
    if not isinstance(threshold, (int, float)):
        threshold = 0.5
    if isinstance(prev_fx, (int, float)) and prev_date and prev_date != today:
        previous_close, previous_date = round(float(prev_fx), 2), prev_date
    elif isinstance(prev_block.get("previous_close"), (int, float)):
        previous_close = round(float(prev_block["previous_close"]), 2)
        previous_date = prev_block.get("previous_date") or ""
    else:
        previous_close, previous_date = round(float(new_usd), 2), ""
    return {
        "previous_close": previous_close,
        "previous_date": previous_date,
        "delta": round(round(float(new_usd), 2) - previous_close, 2),
        "threshold": threshold,
    }


def main():
    dry = "--dry-run" in sys.argv
    now = datetime.datetime.now(CAIRO)
    prev = load_previous()
    estimated = False
    sources = []

    ounce_usd = None
    try:
        data = json.loads(fetch("https://api.gold-api.com/price/XAU"))
        ounce_usd = round(float(data["price"]), 2)
        sources.append({"what": "الأونصة عالمي", "from": "gold-api.com", "url": "https://api.gold-api.com/price/XAU"})
    except Exception as exc:
        print("ounce failed:", exc)

    fx_usd = {}
    try:
        data = json.loads(fetch("https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.min.json"))
        fx_usd = data.get("usd") or {}
        sources.append({"what": "أسعار العملات", "from": "currency-api (jsDelivr)",
                        "url": "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.min.json"})
    except Exception as exc:
        print("fx failed:", exc)

    usd_egp = fx_usd.get("egp")
    if not usd_egp:
        print("no USD/EGP rate; keeping the previous prices.json")
        return 1

    # جمع ذهب الصاغة من أكتر من مصدر، وكل رقم بيتأكد إنه قريب من سعر الأونصة والدولار
    parity = {}
    if ounce_usd:
        base = ounce_usd * usd_egp / OUNCE_GRAMS
        parity = {24: base, 21: base * 0.875, 18: base * 0.75}

    gold = {}
    for name, url in EGYPT_PAGES:
        try:
            html = fetch(url)
        except Exception as exc:
            print("page failed", name, exc)
            continue
        found = extract_egypt(html)
        if not found:
            continue
        used = False
        for kar in (24, 21, 18):
            v = found.get(kar)
            if not v or kar in gold:
                continue
            if parity.get(kar) and abs(v - parity[kar]) / parity[kar] > 0.15:
                print("reject", name, kar, v, "parity", round(parity[kar]))
                continue
            gold[kar] = v
            used = True
        if found.get("pound") and "pound" not in gold:
            if not gold.get(21) or abs(found["pound"] - gold[21] * 8) / (gold[21] * 8) < 0.15:
                gold["pound"] = found["pound"]
                used = True
        if used:
            sources.append({"what": "ذهب الصاغة في مصر", "from": name, "url": url})

    # أي رقم ناقص يتحسب من الأرقام اللي معانا أو من الأونصة
    if 21 in gold:
        gold.setdefault(24, round(gold[21] / 0.875))
        gold.setdefault(18, round(gold[21] * (0.75 / 0.875)))
    if parity:
        for kar in (24, 21, 18):
            if kar not in gold:
                gold[kar] = round(parity[kar])
                estimated = True
    if "pound" not in gold and 21 in gold:
        gold["pound"] = round(gold[21] * 8)

    if not all(k in gold for k in (24, 21, 18, "pound")):
        print("not enough gold data; keeping the previous prices.json")
        return 1

    if not ounce_usd:
        ounce_usd = round(gold[24] * OUNCE_GRAMS / usd_egp, 2)
        estimated = True

    fx = {"USD": round(usd_egp, 2)}
    for code in FX_KEYS[1:]:
        rate = fx_usd.get(code.lower())
        if rate:
            fx[code] = round(usd_egp / rate, 2)

    hour = now.hour % 12 or 12
    suffix = "ص" if now.hour < 12 else "م"
    payload = {
        "updated_at": now.replace(microsecond=0).isoformat(),
        "updated_label": "%s %d %s %d · %d:%02d %s" % (
            AR_DAYS[now.weekday()], now.day, AR_MONTHS[now.month - 1], now.year, hour, now.minute, suffix),
        "stale_after_hours": 24,
        "estimated": estimated,
        "sources": sources,
        "gold": {
            "g24": gold[24],
            "g21": gold[21],
            "g18": gold[18],
            "pound": gold["pound"],
            "ounce_usd": ounce_usd,
        },
        "fx": fx,
        "usd_change": usd_change_block(prev, fx["USD"], now.date().isoformat()),
    }

    text = json.dumps(payload, ensure_ascii=False, indent=2) + "\n"
    if dry:
        print(text)
        return 0
    with open("prices.json", "w", encoding="utf-8") as fh:
        fh.write(text)
    uc = payload["usd_change"]
    print("prices.json updated:", payload["updated_label"], "estimated:", estimated,
          "| USD", fx["USD"], "prev", uc["previous_close"], "delta", uc["delta"])
    return 0


if __name__ == "__main__":
    sys.exit(main())
