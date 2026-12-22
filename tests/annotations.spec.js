


// playwright Annotations

import test, { expect } from "@playwright/test";

// order 

// test.beforeAll(async()=>{
//     console.log("BeforeAll");})
// test.beforeEach(async()=>{
//     console.log("BeforeEach");})
// test("Annotations",async()=>{//main test without this wont execute
//     console.log("Test");})
// test.afterEach(async()=>{
//     console.log("AfterEach");})
// test.afterAll(async()=>{
//     console.log("AfterAll");})


// test.beforeAll(async()=>{//before the all test
//     console.log("BeforeAll");})
// test.beforeEach(async()=>{//before the each test
//     console.log("BeforeEach");})
// test("test1",async()=>{ //test1
//     console.log("Test");})
//     test("test2",async()=>{ //test2
//     console.log("Test");})
// test.afterEach(async()=>{//after the each test
//     console.log("AfterEach");})
// test.afterAll(async()=>{ // after the all test
//     console.log("AfterAll");})

test.beforeAll(async()=>{
    // configuration,property,excel ,database 
    console.log("Before All");
})
test.beforeEach(async({page})=>{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await page.locator("[name='username']").fill("Admin")
    await page.locator("[name='password']").fill("admin123")
    await page.locator("[type=submit]").click()
})
test("validation",async({page})=>{
    await expect(page).toHaveTitle("OrangeHRM")
    console.log("Validated");
    
})
test("admin module",async({page})=>{
    const text=await page.locator("//span[text()='Admin']").textContent()
    console.log(text);
    await page.locator("//span[text()='Admin']//ancestor::a").click()
    await page.waitForTimeout(3000)

})
test.afterEach(async({page})=>{
    // logout
    // await page.selectOption("//p[text()='manda user']//parent::span",)
    await page.locator(".oxd-userdropdown-tab").click()    
    await page.locator("//a[text()='Logout']").click()    
    // await page.screenshot({path:'test-results/abc.png'})
    })
 test.afterAll(async()=>{
    console.log("afterall");
    
 })   
 // Playwright Annotations 
    // test.beforeAll --> run before all tests --> Preconditions
    // test.beforeEach--> before every test--> Preconditions
    // testannotations  --> without test cant access the order  of annotations
    // test -->skip,only,describe,fail,fixme,slow
    // test.afterEach --> after every test --> Postconditions
    // test.afterAll -> after all the test--> Postconditions

    // import {test,chromium} from "@playwright/test";


 / // this is another way bcz in beforeall and afterall page and browser fixtures not 
    // // available that scope in individual test
    // // we should mention manually the browser and page fixtures
    // let browser;
    // let context
    // let page;
    
    // test.beforeAll(async()=>{
    //     // launch browser
        
    //      browser = await chromium.launch()
    //     context=await browser.newContext()
    //     page=await context.newPage()
    //         await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    // })
    //  test("Test1",async()=>{
    //     // testcases 
    //     await page.locator("[name=username]").fill("Admin")
    //     await page.locator("[name=password]").fill("admin123")
    // })
    //   test.afterAll(async()=>{
    //    await page.waitForTimeout(3000)
    //    await page.close()
    //    await context.close()
    //    await browser.close()    
    // })
     
//    import test from "@playwright/test";

   test.describe("title",()=>{
    test("msg",async()=>{
        await test.step("oneby one",async()=>{
            console.log("HIi");
        })
    })
    test.only("login",async({page})=>{
        await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
          await page.locator("[name=username]").fill("Admin")
        await page.locator("[name=password]").fill("admin123")
    })
    // skip --> when the build broken 
     test.fixme("broken module",async()=>{
        console.log("broken cases");
        
    })
    // skip --> always ignore the part 
    test.skip("delete module",async()=>{
        console.log("Delete cases");
        
    })
    // test which is to fail expectation 
    // test.fail("fail module",async()=>{
    //     console.log("failing cases");//it should not execute in successful manner 
    //     // always it should fail
        
    // })
    test("slow module",async({page})=>{
        test.slow()
        await page.goto("https://demoqa.com/upload-download")
        await page.waitForTimeout(5000)
        
    })
   })
