

import test from '@playwright/test'

test("alert",async ({browser})=>{
    const page=await browser.newPage()
    await page.goto("https://demo.automationtesting.in/Alerts.html#google_vignette")
    
    page.on("dialog",async (dialog)=>{
        // console.log(await dialog.type());
        //       console.log(await dialog.message());
        const type=await dialog.type()
        switch(type){
            case "alert":
                await dialog.accept();
                console.log(await dialog.message());
                break;
             case "confirm":
                await dialog.dismiss();
                console.log(await dialog.message());
                   break;
               case "prompt":
                await dialog.accept("Chitra")
                console.log(await dialog.message());  
                break;
               default:
                console.log("No alert");
        }
              
    })
    // simple alert 
    await page.locator(".btn.btn-danger").click()
    // confirm alert 
    await page.getByText("Cancel").click()
    await page.locator(".btn.btn-primary").click()
    //   // promp alert 
    await page.getByText("Textbox").click()
    await page.locator(".btn.btn-info").click()
    await page.waitForTimeout(3000)

})