import {test, expect} from '@playwright/test'

test('Inner frames', async ({page}) =>{

    await page.goto('https://ui.vision/demo/webtest/frames/')

    let frame3= await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_3.html'})
    await frame3.locator("input[name='mytext3']").fill('Welcome')

    // Inner/Nested frame
    let childFrames= await frame3.childFrames()
    console.log("Total child frames:", childFrames.length);
    await childFrames[0].locator("//*[@id='i6']/div[3]/div").check()  //To get The locator - inspect, right click the mouse and copy the xpath
    await page.waitForTimeout(2000)
})