


import test from '@playwright/test'

test("window Handling",async ({browser,page})=>{

    // const context =await browser.newContext()
    // const page=await context.newPage()
    await page.goto("https://www.amazon.in/ref=nav_logo")
    await page.locator("#twotabsearchtextbox").first().fill("iphone 11")
    await page.keyboard.press('Enter')
    
    const [child]=await Promise.all([
        // context.waitForEvent('page'),
        page.waitForEvent('popup'),
        await page.locator("//span[contains(text(),'iPhone Air 256 GB')]").click()
    ])
    // await child.waitForLoadState()
    await child.getByTitle("Add to Shopping Cart").click()
    await page.waitForTimeout(4000)
})