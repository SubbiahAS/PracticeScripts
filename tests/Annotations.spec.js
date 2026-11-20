import {test, expect, chromium} from '@playwright/test'
import { only, skip } from 'node:test';

test('Test1', async ({page}) => {
    console.log("This is test1");
})

test('Test2', async ({page, browserName}) => {
    console.log("This is test2");
    if(browserName === 'chromium')
    {
        test.skip()
    }
})

test('Test3', async ({page}) => {
    test.fixme()
    console.log("This is test3");
})

test('Test4', async ({page}) => {
    test.fail()
    console.log("This is Test4");
    // expect(1).toBe(1)
    expect(1).toBe(2)
})

test('Test5', async ({page, browserName}) => {
console.log("This is Test5");
// if(browserName === 'chromium')
if(browserName === 'firefox')
{
    test.fail()
}
})

test('Test6', async ({page}) => {
    test.slow()
    test.setTimeout(5000)
    await page.goto('https://demoblaze.com/')
    console.log("This is Test6");
})

// // Types of Annotations
// only
// skip
// fixme  --> This also used to "SKIP" the test
// fail
// slow  --> This increases the time upto 3X