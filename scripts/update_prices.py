#!/usr/bin/env python3
"""تحديث أسعار الذهب والعملات في prices.json

بيشتغل من GitHub Actions كل ساعة. مفيش مفاتيح ولا أسرار.
- الدهب: eدهب (edahabapp.com) - سعر البيع للجرام عيار 24/21/18 والجنيه الذهب والأونصة.
- العملات: QNB مصر - سعر البيع (Sell) للدولار واليورو والريال والدرهم والجنيه الإسترليني.
- لو مصدر فشل، بنرجع للمصدر القديم وبنكتب في الملف إن الرقم من المصدر الاحتياطي.

قواعد مهمة:
- مفيش كتابة ولا كوميت لو الأرقام ما اتغيرتش، إلا لو عدّى ساعة (نبضة) عشان
  وقت التحديث في التطبيق يفضل حقيقي (آخر مرة اتشيكت الأسعار).
- تنبيه "الأسعار قديمة" في التطبيق ليه حد لوحده (STALE_AFTER_HOURS = 5) ومش مربوط
  بالنبضة، عشان ما يطلعش والخط شغال.
- usd_change.previous_close هو سعر الدولار وقت آخر تغيير يوم، مش آخر ساعة.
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

UA = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36")

EDAHAB_URL = "https://edahabapp.com/prices-dashboard"
QNB_URL = "https://www.qnb.com.eg/sites/qnb/qnbegypt/page/en/enexchangerates.html"
QNB_ENDPOINTS = [
    "https://www.qnb.com.eg/QNBAAFXRatesApp/ExchangeRates",
    "https://rates.bebasata.qnb.com.eg/BeRestApi/services/getCurrencyRate",
]
TA3WEEM_QNB = "https://ta3weem.com/en/banks/qatar-national-bank-alahli-qnb-alahli"
CURRENCY_API = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.min.json"
OLD_GOLD_PAGES = [
    ("dahabchart", "https://dahabchart.com/news/gold-price-today"),
    ("theprice1", "https://theprice1.com/gold-prices-today-in-egypt/"),
]

OUNCE_GRAMS = 31.1034768
FX_KEYS = ["USD", "EUR", "SAR", "AED", "GBP"]
HEARTBEAT_HOURS = 1      # نكتب الملف كل ساعة على الأقل حتى لو الأرقام ما اتغيرتش
STALE_AFTER_HOURS = 5    # التطبيق يعتبر الأسعار قديمة بعد 5 ساعات (جيتهَب بيتأخر، فالتحذير للعطل الحقيقي)


def fetch(url, timeout=30, accept="text/html,application/xhtml+xml"):
    req = urllib.request.Request(url, headers={
        "User-Agent": UA,
        "Accept": accept,
        "Accept-Language": "en-US,en;q=0.9,ar;q=0.8",
    })
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.read().decode("utf-8", "replace")


def norm(text):
    text = text.translate(str.maketrans("٠١٢٣٤٥٦٧٨٩", "0123456789"))
    text = re.sub(r"<style.*?</style>", " ", text, flags=re.S)
    text = re.sub(r"<script.*?</script>", " ", text, flags=re.S)
    text = re.sub(r"<[^>]+>", " ", text)
    text = text.replace("\u066c", "").replace("\u060c", " ")
    return re.sub(r"\s+", " ", text)


def to_num(raw):
    try:
        return float(raw.replace(",", "").replace("\u066c", ""))
    except (TypeError, ValueError):
        return None


# ---------------------------------------------------------------- gold: eDahab

def parse_edahab(html):
    text = norm(html)
    out = {}

    def grab(pattern):
        m = re.search(pattern, text)
        return to_num(m.group(1)) if m else None

    out["g24"] = grab(r"عيار 24 بيع ([\d,\.]+)")
    out["g21"] = grab(r"عيار 21 بيع ([\d,\.]+)")
    out["g18"] = grab(r"عيار 18 بيع ([\d,\.]+)")
    out["pound"] = grab(r"الجنيه الذهب \(بدون مصنعية\) ([\d,\.]+)")
    out["ounce_usd"] = grab(r"الأونصة ([\d,\.]+)")
    m = re.search(r"آخر تحديث: ?(\d{1,2})/(\d{1,2})/(\d{4}) ?(\d{1,2}):(\d{2}) ?([AP]M)", text)
    if m:
        d, mo, y, hh, mi, ap = m.groups()
        hour = int(hh) % 12 + (12 if ap == "PM" else 0)
        out["stamp"] = "%s-%02d-%02dT%02d:%s:00+02:00" % (y, int(mo), int(d), hour, mi)
    else:
        out["stamp"] = ""

    if not all(out.get(k) for k in ("g24", "g21", "g18")):
        return {}
    if not (3000 <= out["g24"] <= 20000 and 2500 <= out["g21"] <= 18000 and 2000 <= out["g18"] <= 16000):
        print("edahab: karat values out of range", out)
        return {}
    if out["g24"] < out["g21"] < out["g18"]:
        print("edahab: karats not ordered", out)
        return {}
    return out


def fetch_edahab():
    html = fetch(EDAHAB_URL)
    return parse_edahab(html)


# ------------------------------------------------------------- fx: QNB Egypt

def parse_qnb_payload(body):
    """QNB بيرجّع JSON فيه currencyCode و fxSellRate، أو جدول HTML."""
    rates = {}
    try:
        data = json.loads(body)
    except Exception:
        data = None
    if isinstance(data, dict):
        rows = data.get("row") or data.get("rows") or data.get("data") or []
        if isinstance(rows, dict):
            rows = [rows]
        for row in rows:
            code = (row.get("currencyCode") or row.get("code") or "").upper()
            sell = row.get("fxBuyRate") or row.get("buyRate") or row.get("buy")
            try:
                sell = float(sell)
            except (TypeError, ValueError):
                continue
            if code:
                rates[code] = sell
        return rates
    if isinstance(data, list):
        for row in data:
            if not isinstance(row, dict):
                continue
            code = (row.get("currencyCode") or row.get("code") or "").upper()
            try:
                sell = float(row.get("fxBuyRate") or row.get("buyRate") or row.get("buy"))
            except (TypeError, ValueError):
                continue
            if code:
                rates[code] = sell
        return rates
    # جدول HTML: Code | Buy | Sell
    text = norm(body)
    for code in FX_KEYS:
        m = re.search(code + r"\s+([\d,\.]+)\s+([\d,\.]+)", text)
        if m:
            rates[code] = to_num(m.group(1))
    return rates


def qnb_sane(rates):
    usd = rates.get("USD")
    if not usd or not (20 <= usd <= 200):
        return False
    eur, sar, aed, gbp = rates.get("EUR"), rates.get("SAR"), rates.get("AED"), rates.get("GBP")
    if not all([eur, sar, aed, gbp]):
        return False
    if not (usd * 1.02 <= eur <= usd * 1.4):
        return False
    if not (usd / 4.1 <= sar <= usd / 3.45):
        return False
    if not (usd / 4.1 <= aed <= usd / 3.35):
        return False
    if not (usd * 1.05 <= gbp <= usd * 1.6):
        return False
    return True


def parse_ta3weem(html):
    """جدول QNB على ta3weem: (USD) شراء نسبة بيع نسبة وقت تاريخ"""
    text = norm(html)
    rates, stamp = {}, ""
    for code in FX_KEYS:
        rx = (r"\(" + code + r"\) ([\d,\.]+) [\d\.]+% ([\d,\.]+) [\d\.]+% "
              r"(\d{1,2}:\d{2}) (\d{1,2})/(\d{1,2})/(\d{4})")
        m = re.search(rx, text)
        if not m:
            continue
        rates[code] = to_num(m.group(1))  # سعر الشراء
        if not stamp:
            stamp = "%s-%02d-%02dT%s:00+02:00" % (m.group(6), int(m.group(5)), int(m.group(4)), m.group(3))
    return rates, stamp


def fetch_ta3weem():
    try:
        html = fetch(TA3WEEM_QNB)
    except Exception as exc:
        print("ta3weem failed", exc)
        return None, ""
    rates, stamp = parse_ta3weem(html)
    if qnb_sane(rates):
        return {k: round(rates[k], 2) for k in FX_KEYS}, stamp
    print("ta3weem unusable", sorted(rates.items())[:6])
    return None, ""


def fetch_qnb():
    for url in QNB_ENDPOINTS:
        try:
            body = fetch(url, accept="application/json, text/html;q=0.9, */*;q=0.8")
        except Exception as exc:
            print("qnb failed", url, exc)
            continue
        rates = parse_qnb_payload(body)
        if qnb_sane(rates):
            return {k: round(rates[k], 2) for k in FX_KEYS}, url
        print("qnb unusable", url, sorted(rates.items())[:6])
    return None, ""


# --------------------------------------------------------- fallbacks (old)

def fetch_fx_fallback():
    data = json.loads(fetch(CURRENCY_API, accept="application/json"))
    usd = data["usd"]
    egp = usd["egp"]
    fx = {"USD": round(egp, 2)}
    for code in FX_KEYS[1:]:
        rate = usd.get(code.lower())
        if rate:
            fx[code] = round(egp / rate, 2)
    return fx, CURRENCY_API


def fetch_gold_fallback(usd_egp, ounce_usd):
    """لو eدهب وقع: صفحات ذهب الصاغة القديمة، ولو فشلت نحسب من الأونصة والدولار."""
    parity = {}
    if ounce_usd:
        base = ounce_usd * usd_egp / OUNCE_GRAMS
        parity = {24: base, 21: base * 0.875, 18: base * 0.75}

    gold = {}
    used = ""
    for name, url in OLD_GOLD_PAGES:
        try:
            text = norm(fetch(url))
        except Exception as exc:
            print("gold page failed", name, exc)
            continue
        found = {}
        for kar, lo, hi in ((24, 4000, 12000), (21, 3500, 10500), (18, 3000, 9000)):
            for m in re.finditer(r"عيار\s*" + str(kar) + r"\s*[^\d]{0,25}(\d[\d,\.]{3,})", text):
                v = to_num(m.group(1))
                if v and lo <= v <= hi:
                    found[kar] = v
                    break
        for m in re.finditer(r"الجنيه الذهب\s*[^\d]{0,40}(\d[\d,\.]{4,})", text):
            v = to_num(m.group(1))
            if v and 25000 <= v <= 90000:
                found["pound"] = v
                break
        for kar in (24, 21, 18):
            v = found.get(kar)
            if not v or kar in gold:
                continue
            if parity.get(kar) and abs(v - parity[kar]) / parity[kar] > 0.15:
                continue
            gold[kar] = v
            used = url
        if found.get("pound") and "pound" not in gold:
            if not gold.get(21) or abs(found["pound"] - gold[21] * 8) / (gold[21] * 8) < 0.15:
                gold["pound"] = found["pound"]
                used = url
        if len(gold) >= 4:
            break

    estimated = False
    if len(gold) >= 3:
        gold.setdefault(24, round(gold[21] / 0.875) if gold.get(21) else None)
        gold.setdefault(18, round(gold[21] * (0.75 / 0.875)) if gold.get(21) else None)
    if parity and not all(gold.get(k) for k in (24, 21, 18)):
        for kar in (24, 21, 18):
            gold.setdefault(kar, round(parity[kar]))
        estimated = True
    if "pound" not in gold and gold.get(21):
        gold["pound"] = round(gold[21] * 8)
    if not all(gold.get(k) for k in (24, 21, 18, "pound")):
        return None, ""
    if not ounce_usd:
        ounce_usd = round(gold[24] * OUNCE_GRAMS / usd_egp, 2)
        estimated = True
    gold["ounce_usd"] = ounce_usd
    return gold, (used or CURRENCY_API), estimated


# ------------------------------------------------------------ price history

def load_previous():
    try:
        with open("prices.json", encoding="utf-8") as fh:
            return json.load(fh)
    except Exception as exc:
        print("no previous prices.json:", exc)
        return {}


def hours_since(stamp):
    if not stamp:
        return 999.0
    try:
        then = datetime.datetime.fromisoformat(stamp)
    except Exception:
        return 999.0
    now = datetime.datetime.now(CAIRO)
    if then.tzinfo is None:
        then = then.replace(tzinfo=CAIRO)
    return (now - then).total_seconds() / 3600.0


def usd_change_block(prev, new_usd, today):
    """previous_close = سعر الدولار وقت آخر تغيير في اليوم، مش آخر ساعة."""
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
        "last_hour_value": round(float(prev_fx), 2) if isinstance(prev_fx, (int, float)) else None,
        "last_hour_at": prev.get("updated_at") or "",
    }


def arabic_label(now):
    hour = now.hour % 12 or 12
    suffix = "ص" if now.hour < 12 else "م"
    return "%s %d %s %d · %d:%02d %s" % (
        AR_DAYS[now.weekday()], now.day, AR_MONTHS[now.month - 1], now.year, hour, now.minute, suffix)


def same_prices(prev, gold, fx):
    pg = prev.get("gold") or {}
    pf = prev.get("fx") or {}
    for k in ("g24", "g21", "g18", "pound"):
        if pg.get(k) != gold.get(k):
            return False
    if abs((pf.get("USD") or 0) - fx["USD"]) > 0.004:
        return False
    for k in FX_KEYS[1:]:
        if abs((pf.get(k) or 0) - fx.get(k, 0)) > 0.004:
            return False
    return True


def main():
    dry = "--dry-run" in sys.argv
    now = datetime.datetime.now(CAIRO)
    prev = load_previous()
    sources = []

    # ---- gold
    gold, gold_source, gold_note, estimated = None, "", "", False
    try:
        gold = fetch_edahab()
        if gold:
            gold_source, gold_note = "eDahab", "سعر البيع"
            sources.append({"what": "ذهب الصاغة (24/21/18 والجنيه)", "from": "eDahab", "url": EDAHAB_URL, "used": True})
    except Exception as exc:
        print("edahab failed:", exc)

    # ---- fx
    fx, fx_source, fx_url, fx_note, fx_stamp = None, "", "", "", ""
    fx, qnb_url = fetch_qnb()
    if fx:
        fx_source, fx_url = "QNB", QNB_URL
        fx_note = "سعر الشراء من بنك QNB مباشرة"
        sources.append({"what": "أسعار العملات", "from": "QNB", "url": QNB_URL, "used": True})
    else:
        fx, fx_stamp = fetch_ta3weem()
        if fx:
            fx_source, fx_url = "QNB", TA3WEEM_QNB
            fx_note = "سعر الشراء · الرقم عن طريق ta3weem"
            sources.append({"what": "أسعار العملات", "from": "QNB (عبر ta3weem)", "url": TA3WEEM_QNB, "used": True})
    if not fx:
        try:
            fx, api_url = fetch_fx_fallback()
            fx_source, fx_url = "currency-api (احتياطي)", api_url
            fx_note = "سعر السوق، QNB مش متاح دلوقتي"
            sources.append({"what": "أسعار العملات", "from": "currency-api", "url": api_url, "used": True})
        except Exception as exc:
            print("fx failed completely:", exc)
            return 1

    if gold is None:
        try:
            gold, old_url, estimated = fetch_gold_fallback(fx["USD"], None)
        except Exception as exc:
            print("gold fallback failed:", exc)
            gold = None
        if gold:
            gold_source = "احتياطي"
            gold_note = "سعر احتياطي، eDahab مش متاح دلوقتي"
            sources.append({"what": "ذهب الصاغة", "from": "احتياطي", "url": old_url, "used": True})
        else:
            print("no gold data; keeping the previous prices.json")
            return 1
    elif not gold.get("ounce_usd"):
        gold["ounce_usd"] = round(gold["g24"] * OUNCE_GRAMS / fx["USD"], 2)
        estimated = True

    if not dry and "--force" not in sys.argv and same_prices(prev, gold, fx) and hours_since(prev.get("updated_at")) < HEARTBEAT_HOURS:
        print("no price change and last update is fresh; nothing to commit")
        return 0

    payload = {
        "updated_at": now.replace(microsecond=0).isoformat(),
        "updated_label": arabic_label(now),
        "stale_after_hours": STALE_AFTER_HOURS,
        "estimated": estimated,
        "source_gold": {"name": gold_source,
                        "url": EDAHAB_URL if gold_source == "eDahab" else "",
                        "note": gold_note,
                        "updated_at": gold.get("stamp") or ""},
        "source_fx": {"name": fx_source, "url": fx_url, "note": fx_note, "updated_at": fx_stamp},
        "sources": sources,
        "gold": {
            "g24": gold["g24"],
            "g21": gold["g21"],
            "g18": gold["g18"],
            "pound": gold["pound"],
            "ounce_usd": gold["ounce_usd"],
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
    print("prices.json updated:", payload["updated_label"],
          "| gold from", gold_source, "| fx from", fx_source,
          "| USD", fx["USD"], "prev", uc["previous_close"], "delta", uc["delta"])
    return 0


if __name__ == "__main__":
    sys.exit(main())
