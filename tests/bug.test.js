import { test, expect } from "@playwright/test"


test("bug", async ({ page, browserName }) => {
    await page.goto("https://google.com")
    await page.evaluate(() => {
        document.body.onpointermove = (event) => {
            console.log("pointermove with pointertype:", event.pointerType)
        }
    })
    page.on("console", (msg) => console.log(`On ${browserName}: ${msg.text()}`))
    await page.locator("body").hover()
})