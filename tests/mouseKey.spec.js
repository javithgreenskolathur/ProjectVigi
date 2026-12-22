

import test, { chromium } from '@playwright/test'


test("Mouse actions",async ({page})=>{

    // mouse hover ,double ,right click()
//    const browser= await chromium.launch()
//     const context= await browser.newContext()
//     const page = await context.newPage()
    // await page.goto("https://www.amazon.in/ref=nav_logo")
    // // await page.locator("#nav-link-accountList").hover()//mouse hover
    // const search=await page.locator("#twotabsearchtextbox").first();
    // await search.fill("iphone");
    // await search.dblclick()//double click
    // await page.waitForTimeout(2000)
    // await search.click({button:'right'})
    //  await page.waitForTimeout(2000)

    // Keyboard actions 
    //  await page.keyboard.press("ArrowDown")// inbuilt we have down and up
    //  await page.keyboard.down('ArrowDown')//press --> to hold the btn
    //  await page.waitForTimeout(2000)
    //  await page.keyboard.up('ArrowDown')//release
    //  await page.waitForTimeout(2000)
    //   await page.goto("http://www.facebook.com")
    //  await page.keyboard.down("AB")
    //  await page.keyboard.up("AB")
    // down  & up can --> execute single character 
    // press --> to use any special like ctrl ,alt ,shift 
    // await page.keyboard.press("KeyA")
    // await page.locator("#_R_1h6kqsqppb6amH1_");
    // await page.keyboard.type("hello")
   
    // mouse drag and drop 
    await page.goto("https://demo.automationtesting.in/Dynamic.html")
                    // source ,destination 
    await page.dragAndDrop("#node","#droparea")
        await page.waitForTimeout(2000)
})

