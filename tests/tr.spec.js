

import test from "@playwright/test";


test("Trace",async({context,page})=>{
    await context.tracing.start({
        screenshots:true,
        snapshots:true,
        sources:true
    })
    await page.goto("https://the-internet.herokuapp.com/")
    await page.getByText("Challenging DOM").click()
    await context.tracing.stop({path:'pl.zip'})
})