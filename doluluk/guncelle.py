#!/usr/bin/env python3
"""Iki odanin Google Takvim'inden doluluk verisini hesaplar.

Takvimlerin herkese acik "serbest/mesgul" ICS adresinden yalnizca
BASLANGIC ve BITIS saatleri okunur. Musteri adi, telefon, not gibi hicbir
bilgi veri.json'a yazilmaz: sadece her gunun her saat dilimi dolu (1) / bos (0).

Kullanim:
  python guncelle.py                 # takvimleri indirip veri.json'u gunceller
  python guncelle.py --tohum r1 x.json   # elle verilen [[bas, bit], ...] listesiyle oda doldur
"""
import json
import sys
import urllib.request
from datetime import date, datetime, timedelta
from pathlib import Path
from zoneinfo import ZoneInfo

TZ = ZoneInfo("Europe/Istanbul")
KLASOR = Path(__file__).resolve().parent
VERI = KLASOR / "veri.json"

ODALAR = {
    "r1": {"ad": "Ritüel Masajlar", "takvim": "hseraygulhatun@gmail.com"},
    "r2": {"ad": "Klasik Vücut Masajları", "takvim": "klasikmasajseraysahin@gmail.com"},
}
# Pazartesi-Cumartesi ve Pazar randevu baslangiclari (90 dk)
SLOTLAR = {"hafta": ["10:00", "12:00", "14:00", "16:00"], "pazar": ["13:00", "15:00"]}
SLOT_DK = 90
BASLANGIC = date(2026, 12, 1)   # takibin basladigi gun
ILERI_GUN = 70                  # bugunden sonra kac gun ileri hesaplanir
EN_UZUN_SAAT = 5                # bundan uzun etkinlikler randevu sayilmaz (izin/kapali gun vb.)


def gun_slotlari(g: date):
    liste = SLOTLAR["pazar"] if g.weekday() == 6 else SLOTLAR["hafta"]
    out = []
    for s in liste:
        h, m = map(int, s.split(":"))
        bas = datetime(g.year, g.month, g.day, h, m, tzinfo=TZ)
        out.append((bas, bas + timedelta(minutes=SLOT_DK)))
    return out


def hesapla(etkinlikler, bas_gun: date, bit_gun: date):
    """etkinlikler: [(bas_dt, bit_dt), ...] -> {gun: {"s": [0/1...], "e": slot_disi_sayisi}}"""
    sonuc = {}
    g = bas_gun
    while g <= bit_gun:
        sonuc[g.isoformat()] = {"s": [0] * len(gun_slotlari(g)), "e": 0}
        g += timedelta(days=1)
    for eb, ee in etkinlikler:
        if (ee - eb) > timedelta(hours=EN_UZUN_SAAT) or ee <= eb:
            continue
        gun = eb.astimezone(TZ).date()
        k = gun.isoformat()
        if k not in sonuc:
            continue
        cakisti = False
        for i, (sb, se) in enumerate(gun_slotlari(gun)):
            if eb < se and ee > sb:
                sonuc[k]["s"][i] = 1
                cakisti = True
        if not cakisti:
            sonuc[k]["e"] += 1
    return sonuc


def ics_indir(takvim: str):
    url = "https://calendar.google.com/calendar/ical/%s/public/basic.ics" % takvim.replace("@", "%40")
    req = urllib.request.Request(url, headers={"User-Agent": "doluluk-takip"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read()


def ics_etkinlikler(ics_bytes, bas_gun: date, bit_gun: date):
    import icalendar
    import recurring_ical_events

    cal = icalendar.Calendar.from_ical(ics_bytes)
    bas = datetime(bas_gun.year, bas_gun.month, bas_gun.day, tzinfo=TZ)
    bit = datetime(bit_gun.year, bit_gun.month, bit_gun.day, tzinfo=TZ) + timedelta(days=1)
    out = []
    for ev in recurring_ical_events.of(cal).between(bas, bit):
        if str(ev.get("STATUS", "")).upper() == "CANCELLED":
            continue
        if str(ev.get("TRANSP", "")).upper() == "TRANSPARENT":
            continue
        s = ev.get("DTSTART").dt
        e = ev.get("DTEND").dt if ev.get("DTEND") else None
        if not isinstance(s, datetime) or not isinstance(e, datetime):
            continue  # tum gun etkinlikleri sayilmaz
        if s.tzinfo is None:
            s = s.replace(tzinfo=TZ)
        if e.tzinfo is None:
            e = e.replace(tzinfo=TZ)
        out.append((s, e))
    return out


def veri_oku():
    if VERI.exists():
        return json.loads(VERI.read_text(encoding="utf-8"))
    return {}


def veri_yaz(veri, odalar_gunler, durum):
    eski = veri.get("gunler", {})
    gunler = {}
    tum = sorted(set(eski) | set().union(*[set(v) for v in odalar_gunler.values()]))
    for k in tum:
        satir = {}
        for oda in ODALAR:
            if oda in odalar_gunler and k in odalar_gunler[oda]:
                v = odalar_gunler[oda][k]
            elif k in eski and oda in eski[k]:
                v = {"s": eski[k][oda], "e": eski[k].get("e" + oda[1], 0)}
            else:
                v = {"s": [0] * len(gun_slotlari(date.fromisoformat(k))), "e": 0}
            satir[oda] = v["s"]
            satir["e" + oda[1]] = v["e"]
        gunler[k] = satir
    yeni = {
        "guncelleme": datetime.now(TZ).isoformat(timespec="minutes"),
        "baslangic": BASLANGIC.isoformat(),
        "slotlar": SLOTLAR,
        "odalar": {k: v["ad"] for k, v in ODALAR.items()},
        "durum": {**veri.get("durum", {}), **durum},
        "gunler": gunler,
    }
    VERI.write_text(json.dumps(yeni, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")


def main():
    bugun = datetime.now(TZ).date()
    bit_gun = bugun + timedelta(days=ILERI_GUN)
    veri = veri_oku()

    if len(sys.argv) == 4 and sys.argv[1] == "--tohum":
        oda, dosya = sys.argv[2], sys.argv[3]
        liste = json.loads(Path(dosya).read_text())
        ev = [(datetime.fromisoformat(a), datetime.fromisoformat(b)) for a, b in liste]
        veri_yaz(veri, {oda: hesapla(ev, BASLANGIC, bit_gun)}, {oda: "elle"})
        return

    odalar_gunler, durum = {}, {}
    for oda, bilgi in ODALAR.items():
        try:
            ics = ics_indir(bilgi["takvim"])
            ev = ics_etkinlikler(ics, BASLANGIC, bit_gun)
            odalar_gunler[oda] = hesapla(ev, BASLANGIC, bit_gun)
            durum[oda] = "ok"
            print(f"{oda}: {len(ev)} randevu okundu")
        except Exception as hata:  # takvim herkese acik degilse eski veri korunur
            durum[oda] = "erisilemedi"
            print(f"{oda}: takvim okunamadi ({type(hata).__name__}); eski veri korunuyor")
    veri_yaz(veri, odalar_gunler, durum)


if __name__ == "__main__":
    main()
