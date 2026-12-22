


import test from "@playwright/test";

test("WebT,Trace",async({page})=>{
    await page.goto("https://demoqa.com/webtables")
    const table= page.locator(".-striped")
    const tRow= table.locator("tr")
   console.log(  tRow.count());

   for(let i=0;i<await tRow.count();i++){
    const col= await tRow.nth(i)//row
    for(let j=0;j<await col.count();j++){
        //  await col.nth(j)
        console.log(await col.nth(j).textContent());
        
    }
   }

    const tHead= table.locator("th")
   console.log( await tHead.count());

   for(let i=0;i<await tHead.count();i++){
    const head= await tHead.nth(i)
    console.log(await head.textContent());
   }
    const td= table.locator("td")
   console.log( await td.count());

   for(let i=0;i<await td.count();i++){
    const data= await td.nth(i)
    console.log(await data.textContent());
    
   
   }
   
})