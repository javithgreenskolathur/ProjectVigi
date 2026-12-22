


import test from '@playwright/test'


test("Dropdown",async ({page})=>{

    // Single Select Dropdown 
    await page.goto("https://demoqa.com/select-menu")
    // const drop=await page.locator("#oldSelectMenu")
    // await page.selectOption("#oldSelectMenu","Yellow")// select by Text
    //  await page.waitForTimeout(3000)
    // await page.selectOption("#oldSelectMenu",{value:"5"})//select by value
    //  await page.waitForTimeout(3000)
    // await page.selectOption("#oldSelectMenu",{index:0})//select by index
    // const allOptions= page.locator("#oldSelectMenu>option");
    // console.log(await allOptions.allTextContents());//to get all options in array form
    // // get a count of all options 
    // const count=await page.locator("#oldSelectMenu>option").count();
    // console.log(count);
    // // print all in iteration form 
    // for(let i=0;i<count;i++){
    //     console.log(await allOptions.nth(i).textContent());
        
    // }
    // // selected option --> print 
    // const selectedValue=await page.locator("#oldSelectMenu").inputValue()
    // console.log("selectedValue:"+selectedValue);
    
    // Multiple Dropdown 
    // scroll--> 
    await page.locator("#cars").scrollIntoViewIfNeeded()
    await page.selectOption("#cars",["Saab","Audi"])//text
    await page.waitForTimeout(3000)
    // for deselect --> click the same option it will perform as deselect by value
    await page.selectOption("#cars",[{value:"saab"},{value:"volvo"}])//value
    await page.waitForTimeout(3000)
// for deselect --> click the same option it will perform as deselect by index
    await page.selectOption("#cars",[{index:2},{index:3}])//index
    await page.waitForTimeout(3000)
     const allOptions= page.locator("#cars>option");
    console.log(await allOptions.allTextContents());//to get all options in array form
    // get a count of all options 
    const count=await page.locator("#cars>option").count();
    console.log(count);
    // print all in iteration form 
    for(let i=0;i<count;i++){
        console.log(await allOptions.nth(i).textContent());
        
    }
    // // selected option --> print 
    const selectedValue=await page.locator("#cars").evaluate((select)=>{
        return Array.from(select.selectedOptions).map(option=>option.text)
    })//text 
    // const selectedValue=await page.locator("#cars>option").evaluate((select)=>{
    //     return Array.from(select.selectedOptions).map(option=>option.value);
    // })//value
    console.log("selectedValue:"+selectedValue);
    // deselect all 
     await page.selectOption("#cars",[])
     await page.waitForTimeout(3000)

})