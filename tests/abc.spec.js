


import test from '@playwright/test'







test("updated",async({browser})=>{
    const page =await browser.newPage()
    await page.goto("https://www.google.com")
    await  page.waitForTimeout(4000)
})