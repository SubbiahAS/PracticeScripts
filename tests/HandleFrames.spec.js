import {test, expect} from '@playwright/test'

test('frames', async ({page}) =>{

    await page.goto('https://ui.vision/demo/webtest/frames/')

    // Total no of frames
    let totalFrames = await page.frames()
    console.log("Total no of frames:", totalFrames.length);

    // Approach 1: Using name or URL
    // const frame1= await page.frame('name')   // Use this if the name of the frame is available

    // const frame1= await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1.html'})    //-----> Method 1
    // await frame1.fill("[name='mytext1']",'Hello')

    const frame1= await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1.html'})    //-----> Method 2
    await frame1.locator("[name='mytext1']").fill("Hello")

    // const frame1= await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1.html'}).locator("[name='mytext1']")
    // await frame1.fill('Hello')                                                                             //---> Method 3

    // Approach 2: Using frame locator
    // const inputBox = await page.frameLocator("frame[src='frame_1.html']").locator("input[name='mytext1']")
    const inputBox = await page.frameLocator("frame[src='frame_1.html']").locator("[name='mytext1']")
    await inputBox.fill("Hi")

    // const inputBox = await page.frameLocator("frame[src='frame_1.html']").locator("[name='mytext1']").fill("Hi") // Method 2

    await page.waitForTimeout(2000)
})