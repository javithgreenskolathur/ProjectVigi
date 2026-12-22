

import test from '@playwright/test'


test("Frames",async ({page})=>{
        // single frame 
    // await page.goto("https://demo.automationtesting.in/Frames.html")
    // const frame=await page.frameLocator("#singleframe")
    // await frame.locator("[type=text]").first().fill("Fren")
   
    // multiple frame 
    // await page.getByText("an Iframe").click();
    // const parent=await page.frameLocator("#Multiple>iframe");
    // const child=await parent.frameLocator(".iframe-container>iframe");
    // await child.locator("[type=text]").fill("Hello");
    // const text=await parent.getByText("Nested iFrames").textContent();
    // console.log(text);
    

    // frame(manuaal handling the each frame)
    //  await page.goto("https://demo.automationtesting.in/Frames.html")
    // // const frame=await page.frame({name:'SingleFrame'})
    // // const frame=await page.frame({url:/SingleFrame/})
    // await frame.locator("[type=text]").first().fill("Fren")
    // ,frames(store all frames),
         await page.goto("https://demo.automationtesting.in/Frames.html")
         const frames=await page.frames()
         console.log(frames.length)
            for(const f of frames){
                console.log(f.url());
                console.log(f.name());
                
            }
         
    // frameLocator(has inbuilt locating action)
    await page.waitForTimeout(3000)


})