


import test from "@playwright/test";

test("screenshot,radio, checkbox,nav,debug",async ({page})=>{

    // radio 
    // await page.goto("https://demoqa.com/radio-button")
    // await page.locator("#yesRadio").check()

    // checkbox 
    // await page.pause()//debug
     await page.goto("https://demoqa.com/checkbox")
     await page.getByLabel("Select Home").check()
     
    // debug --> find the error --> will process step by step
    // await page.pause()

    // navgations 
    await page.goto("https://www.facebook.com")
    await page.waitForTimeout(2000)
    await page.goBack()
    await page.waitForTimeout(2000)
    await page.goForward()
    await page.waitForTimeout(2000)
    const em=await page.locator("#_R_1h6kqsqppb6amH1_").fill("Tamil")
    // screenshot 
    // whole page 
    // await page.screenshot({path:"abc.png"})
    // await page.screenshot({path:"D:/Js/Fren/xyz.png"})
    // particular --> from locator
    // await page.locator("#_R_1h6kqsqppb6amH1_").screenshot({path:"xyz.png"})
    await page.waitForTimeout(2000)
    await page.reload()
    await page.waitForTimeout(4000)

})