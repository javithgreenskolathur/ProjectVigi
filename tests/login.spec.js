

import test from '@playwright/test'

    test("Launch the browser",async ({page})=>{          
   await page.goto("https://www.amazon.in/ref=nav_logo")

    // const title=await page.title()
    // console.log(title);
    
    // const url=await page.url()
    // console.log(url);
    // //    await page.close()
    await page.locator("#twotabsearchtextbox").first().fill("Mobile Phone")
    await page.locator("#nav-search-submit-button").click()
    await page.getByText("realme narzo 100 Lite 5G ").click()
    await page.waitForTimeout(4000)
    // screenshot ,navigation,debug ,radio,checkbox


        })


