"""Browser checks for the three custom blocks. Start `aem up --html-folder drafts` first."""
import os, sys
from playwright.sync_api import sync_playwright
URL = os.environ.get("URL", "http://localhost:3000/drafts/")
with sync_playwright() as p:
    b = p.chromium.launch(); fails = 0
    def ok(name, cond):
        global fails
        print("PASS" if cond else "FAIL", name); fails += not cond
    for w, h in ((390, 844), (1280, 900)):
        pg = b.new_page(viewport={"width": w, "height": h}); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.goto(URL); pg.wait_for_selector("footer .footer[data-block-status=loaded]"); pg.wait_for_selector(".faq details")
        ok(f"{w}: no script errors {errs}", not errs)
        ok(f"{w}: page does not scroll sideways", pg.evaluate("document.documentElement.scrollWidth<=innerWidth"))
        ok(f"{w}: days-left badge", pg.locator(".offer-badge").inner_text() != "")
        ok(f"{w}: empty cell filled", pg.locator(".compare td", has_text="Not available").count() == 1)
        ok(f"{w}: header scopes", pg.locator(".compare th[scope=col]").count() == 3 and pg.locator(".compare th[scope=row]").count() == 3)
        s = pg.locator(".faq summary").first; s.focus(); pg.keyboard.press("Enter")
        ok(f"{w}: question opens from keyboard", pg.locator(".faq details[open]").count() == 1)
        if len(sys.argv) > 1: pg.screenshot(path=f"{sys.argv[1]}/{w}.png", full_page=True)
    pg = b.new_page(); pg.goto(URL)
    r = pg.evaluate("""async()=>{const m=await import(window.hlx.codeBasePath+'/blocks/offer/offer.js');const n=new Date(2027,0,30,23,59);
      return [m.daysLeft('2027-01-30',n),m.daysLeft('2027-02-01',n),m.daysLeft('2027-01-29',n),Number.isNaN(m.daysLeft('soon',n))]}""")
    ok(f"daysLeft edge cases {r}", r == [0, 2, -1, True]); b.close()
sys.exit(bool(fails))
