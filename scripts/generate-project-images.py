"""
Generates the stylised phone-mockup images in public/projects/ as WebP.

Requires: rsvg-convert (librsvg) and cwebp (libwebp) on PATH.
Run:      python3 scripts/generate-project-images.py
"""

import pathlib
import subprocess
import tempfile

# Brand palette
WW = "#FDFBF7"  # Warm White
CH = "#181818"  # Charcoal
OR = "#C2410C"  # Burnt Orange
SA = "#D6C9B8"  # Sand
SG = "#78716C"  # Stone Gray
BG = "#E7E2D9"  # Beige Gray

FONT = "Helvetica, Arial, sans-serif"
W, H = 1200, 900
SW, SH = 336, 716  # phone screen size
OUT = pathlib.Path(__file__).resolve().parent.parent / "public" / "projects"


def t(x, y, s, size=16, fill=CH, weight=400, anchor="start"):
    s = str(s).replace("&", "&amp;")
    return (
        f'<text x="{x}" y="{y}" font-family="{FONT}" font-size="{size}" '
        f'font-weight="{weight}" fill="{fill}" text-anchor="{anchor}">{s}</text>'
    )


def r(x, y, w, h, fill, rx=12, stroke=None):
    st = f' stroke="{stroke}" stroke-width="2"' if stroke else ""
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}"{st}/>'


def bar(x, y, w, fill=BG, h=10):
    return r(x, y, w, h, fill, rx=h / 2)


def header(title, subtitle):
    return t(24, 92, subtitle, 14, SG) + t(24, 122, title, 26, CH, 700)


def button(label, y=630, fill=CH, color=WW):
    return r(24, y, SW - 48, 54, fill, 27) + t(SW / 2, y + 33, label, 17, color, 700, "middle")


# ---------- screens (coordinates inside the 336x716 phone screen) ----------

def yazdan():
    s = header("Floor 2 · Open space", "Book a desk")
    # floor plan
    s += r(24, 150, 288, 300, BG, 20)
    s += r(40, 166, 110, 80, SA, 10) + t(95, 212, "Room A", 13, CH, 700, "middle")
    s += r(186, 166, 110, 80, WW, 10, SA) + t(241, 212, "Room B", 13, SG, 700, "middle")
    states = [WW, SA, WW, OR, SA, WW, WW, SA, WW, WW, SA, WW]
    for i, c in enumerate(states):
        x = 44 + (i % 4) * 64
        y = 270 + (i // 4) * 56
        s += r(x, y, 48, 38, c, 8, None if c != WW else SA)
    # legend
    for i, (c, label) in enumerate([(WW, "Free"), (SA, "Booked"), (OR, "Yours")]):
        x = 24 + i * 100
        s += r(x, 470, 16, 16, c, 4, SA if c == WW else None) + t(x + 24, 483, label, 13, SG)
    # booking card
    s += r(24, 510, 288, 96, WW, 16, BG)
    s += t(44, 544, "Desk D4 · Today", 16, CH, 700)
    s += t(44, 572, "10:00 – 14:00 · 4 hours", 14, SG)
    s += r(232, 532, 60, 52, CH, 14)
    s += (  # lock icon
        f'<rect x="250" y="557" width="24" height="18" rx="4" fill="{WW}"/>'
        f'<path d="M254 557 v-6 a8 8 0 0 1 16 0 v6" fill="none" stroke="{WW}" stroke-width="3"/>'
    )
    s += button("Unlock door")
    return s, ("Desk D4", "Booked · 10:00")


def san():
    s = header("My fleet", "Good morning")
    s += r(24, 150, 288, 170, BG, 20)
    s += f'<path d="M50 290 C 110 250, 120 200, 180 210 S 260 180, 290 168" fill="none" stroke="{OR}" stroke-width="5" stroke-linecap="round"/>'
    s += f'<circle cx="50" cy="290" r="9" fill="{CH}"/><circle cx="290" cy="168" r="9" fill="{OR}"/>'
    s += r(36, 162, 120, 28, WW, 14) + t(96, 181, "ETA 18 min", 13, CH, 700, "middle")
    for i, (name, status, c) in enumerate(
        [("Vehicle 1 · Sedan", "Oil service · Today", OR), ("Vehicle 2 · SUV", "Tyres · Scheduled", SG), ("Vehicle 3 · Van", "Up to date", SG)]
    ):
        y = 340 + i * 88
        s += r(24, y, 288, 76, WW, 16, BG)
        s += r(40, y + 16, 64, 44, SA, 10)
        s += f'<circle cx="56" cy="{y + 60}" r="7" fill="{CH}"/><circle cx="88" cy="{y + 60}" r="7" fill="{CH}"/>'
        s += t(120, y + 34, name, 15, CH, 700) + t(120, y + 56, status, 13, c)
    s += button("Order a service")
    return s, ("Service order", "Driver on the way")


def smat():
    s = header("Checkout", "Your cart")
    for i, (name, extra, price) in enumerate([("Item 1", "Large · 2 add-ons", "48.00"), ("Item 2", "Regular", "22.00")]):
        y = 150 + i * 84
        s += r(24, y, 288, 72, WW, 16, BG) + r(36, y + 12, 48, 48, SA, 10)
        s += t(98, y + 32, name, 15, CH, 700) + t(98, y + 54, extra, 13, SG) + t(296, y + 32, price, 15, CH, 700, "end")
    lines = [("Subtotal", "70.00", CH), ("Coupon (10%)", "−7.00", OR), ("Tax", "9.45", CH), ("Loyalty points", "−5.00", OR)]
    s += r(24, 330, 288, 200, BG, 16)
    for i, (k, v, c) in enumerate(lines):
        y = 366 + i * 36
        s += t(44, y, k, 15, SG) + t(292, y, v, 15, c, 700, "end")
    s += f'<line x1="44" y1="506" x2="292" y2="506" stroke="{SA}" stroke-width="2" stroke-dasharray="6 6"/>'
    s += t(44, 576, "Total", 18, CH, 700) + t(292, 576, "67.45", 22, CH, 700, "end")
    s += button("Pay now", fill=OR)
    return s, ("+120 points", "Reward earned")


def salonat():
    s = header("Today's bookings", "Salon dashboard")
    for i, (d, n) in enumerate([("Mon", "12"), ("Tue", "13"), ("Wed", "14"), ("Thu", "15"), ("Fri", "16")]):
        x = 24 + i * 58
        active = i == 2
        s += r(x, 150, 50, 66, CH if active else BG, 14)
        s += t(x + 25, 176, d, 12, WW if active else SG, 400, "middle") + t(x + 25, 202, n, 18, WW if active else CH, 700, "middle")
    for i, hour in enumerate(["10:00", "11:00", "12:00", "13:00", "14:00"]):
        y = 250 + i * 64
        s += t(24, y + 18, hour, 13, SG) + f'<line x1="80" y1="{y + 14}" x2="312" y2="{y + 14}" stroke="{BG}" stroke-width="2"/>'
    s += r(92, 254, 210, 104, SA, 14) + t(108, 284, "Haircut & styling", 15, CH, 700) + t(108, 306, "Stylist 1 · 90 min", 13, CH)
    s += r(92, 384, 210, 56, OR, 14) + t(108, 418, "New request · Colour", 14, WW, 700)
    s += r(92, 466, 210, 82, BG, 14) + t(108, 498, "Manicure", 15, CH, 700) + t(108, 520, "Stylist 2 · 60 min", 13, SG)
    for i in range(4):
        s += f'<circle cx="{44 + i * 40}" cy="590" r="16" fill="{[SA, BG, SA, BG][i]}" stroke="{WW}" stroke-width="3"/>'
    s += t(212, 595, "4 staff on shift", 13, SG)
    s += button("Accept request")
    return s, ("New request", "Synced just now")


def leukemia():
    s = header("Patient profile", "Welcome back")
    s += r(24, 150, 288, 120, CH, 18)
    s += f'<circle cx="74" cy="210" r="28" fill="{SA}"/>'
    s += t(118, 200, "Patient record", 16, WW, 700) + t(118, 224, "Last check-up · 2 weeks ago", 13, SA)
    s += t(24, 306, "Nearby hospitals", 17, CH, 700)
    s += r(24, 320, 288, 190, BG, 18)
    for x, y in [(90, 380), (200, 420), (250, 360)]:
        s += f'<path d="M{x} {y} c-12 -16 -12 -30 0 -30 c12 0 12 14 0 30z" fill="{OR}"/>'
    s += f'<circle cx="150" cy="460" r="10" fill="{CH}"/><circle cx="150" cy="460" r="22" fill="{CH}" fill-opacity="0.15"/>'
    s += r(24, 526, 288, 84, WW, 16, BG) + t(44, 560, "Latest articles", 15, CH, 700) + bar(44, 578, 200) + bar(44, 594, 140)
    s += button("Book appointment")
    return s, ("3 hospitals", "within 5 km")


def jobsoque():
    s = header("Find your next job", "Search")
    s += r(24, 150, 288, 50, BG, 25) + f'<circle cx="54" cy="175" r="9" fill="none" stroke="{SG}" stroke-width="3"/>' + t(76, 181, "Flutter developer", 15, SG)
    for i, (c, w) in enumerate([("Remote", 86), ("Full-time", 92), ("Senior", 74)]):
        x = 24 + sum([86, 92, 74][:i]) + i * 10
        active = i == 0
        s += r(x, 216, w, 36, CH if active else WW, 18, None if active else SA) + t(x + w / 2, 239, c, 13, WW if active else CH, 700, "middle")
    for i in range(3):
        y = 272 + i * 112
        s += r(24, y, 288, 98, WW, 16, BG) + r(40, y + 18, 44, 44, SA, 12)
        s += t(98, y + 36, f"Job title {i + 1}", 15, CH, 700) + t(98, y + 58, "Company · Remote", 13, SG)
        s += bar(40, y + 76, 64, BG, 12) + bar(112, y + 76, 52, BG, 12)
        fill = OR if i == 0 else "none"
        s += f'<path d="M282 {y + 20} h16 v22 l-8 -6 l-8 6z" fill="{fill}" stroke="{OR}" stroke-width="2"/>'
    s += button("Apply now")
    return s, ("Saved", "3 new matches")


def odc():
    s = header("My courses", "Keep learning")
    for i, (name, pct) in enumerate([("Course 1", 0.75), ("Course 2", 0.4), ("Course 3", 0.15)]):
        y = 150 + i * 132
        s += r(24, y, 288, 116, WW, 18, BG) + r(40, y + 16, 72, 84, SA if i != 1 else BG, 12)
        s += t(128, y + 40, name, 16, CH, 700) + t(128, y + 62, f"{int(pct * 100)}% complete", 13, SG)
        s += bar(128, y + 80, 160, BG) + bar(128, y + 80, 160 * pct, OR)
        s += f'<path d="M292 {y + 22} v14 m-7 -6 l7 7 l7 -7 M284 {y + 42} h16" stroke="{CH}" stroke-width="2.5" fill="none" stroke-linecap="round"/>'
    s += r(24, 560, 288, 52, BG, 16) + t(SW / 2, 592, "Available offline", 14, CH, 700, "middle")
    s += button("Continue learning")
    return s, ("Lesson 4", "Downloaded")


# ---------- composition ----------

def compose(screen_svg, chip, seed):
    title, sub = chip
    px, py = 640, 80  # phone position
    blobs = [
        (300 + seed * 40, 260, 230, SA, 0.55),
        (980, 700 - seed * 20, 200, BG, 0.9),
        (170, 720, 120, BG, 0.8),
    ]
    bg = "".join(f'<circle cx="{x}" cy="{y}" r="{rad}" fill="{c}" fill-opacity="{o}"/>' for x, y, rad, c, o in blobs)
    grid = "".join(
        f'<circle cx="{x}" cy="{y}" r="2" fill="{SA}"/>' for x in range(80, 560, 40) for y in range(420, 880, 40)
    )
    phone = (
        f'<g filter="url(#shadow)"><rect x="{px - 12}" y="{py - 12}" width="{SW + 24}" height="{SH + 24}" rx="54" fill="{CH}"/></g>'
        f'<svg x="{px}" y="{py}" width="{SW}" height="{SH}" viewBox="0 0 {SW} {SH}">'
        f'<clipPath id="scr"><rect width="{SW}" height="{SH}" rx="42"/></clipPath>'
        f'<g clip-path="url(#scr)"><rect width="{SW}" height="{SH}" fill="{WW}"/>'
        f'{t(28, 38, "9:41", 14, CH, 700)}<rect x="{SW / 2 - 50}" y="16" width="100" height="28" rx="14" fill="{CH}"/>'
        f'{screen_svg}</g></svg>'
    )
    cx, cy = 360, 300
    chip_svg = (
        f'<g filter="url(#shadow)"><rect x="{cx}" y="{cy}" width="250" height="88" rx="22" fill="{WW}"/></g>'
        f'<circle cx="{cx + 44}" cy="{cy + 44}" r="22" fill="{OR}"/>'
        f'<path d="M{cx + 34} {cy + 44} l7 7 l13 -14" stroke="{WW}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
        + t(cx + 80, cy + 40, title, 18, CH, 700)
        + t(cx + 80, cy + 64, sub, 14, SG)
    )
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">'
        f'<defs><filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">'
        f'<feDropShadow dx="0" dy="18" stdDeviation="22" flood-color="{CH}" flood-opacity="0.18"/></filter></defs>'
        f'<rect width="{W}" height="{H}" fill="{WW}"/>{bg}{grid}{phone}{chip_svg}</svg>'
    )


SCREENS = {
    "yazdan": yazdan,
    "san": san,
    "smat": smat,
    "salonat": salonat,
    "leukemia-detection": leukemia,
    "jobsoque": jobsoque,
    "odc-elearning": odc,
}


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        for i, (slug, fn) in enumerate(SCREENS.items()):
            screen, chip = fn()
            svg = pathlib.Path(tmp) / f"{slug}.svg"
            png = pathlib.Path(tmp) / f"{slug}.png"
            svg.write_text(compose(screen, chip, i % 3))
            subprocess.run(["rsvg-convert", "-o", str(png), str(svg)], check=True)
            subprocess.run(["cwebp", "-quiet", "-q", "82", str(png), "-o", str(OUT / f"{slug}.webp")], check=True)
            print("wrote", OUT / f"{slug}.webp")


if __name__ == "__main__":
    main()
