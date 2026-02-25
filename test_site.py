from playwright.sync_api import sync_playwright

def main():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        
        # Listen for console events
        page.on("console", lambda msg: print(f"Browser Console: {msg.type}: {msg.text}"))
        page.on("pageerror", lambda err: print(f"Browser Error: {err}"))
        
        print("Navigating to http://localhost:3000...")
        response = page.goto("http://localhost:3000")
        print(f"Status: {response.status}")
        
        print("Waiting for network idle...")
        page.wait_for_load_state("networkidle")
        
        print("Taking screenshot...")
        page.screenshot(path="/Users/dracoseven/vieen.std/debug_screenshot.png", full_page=True)
        
        print("Done.")
        browser.close()

if __name__ == "__main__":
    main()
