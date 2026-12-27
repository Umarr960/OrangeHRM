import {test , expect} from '@playwright/test';
test('login to demoqa',async({page})=>{
    await page.goto('https://demoqa.com/') ; await page.waitForTimeout(1000);

    await page.getByText("Elements").click(); await page.waitForTimeout(1000);

    await page.getByText("Web Tables").click(); await page.waitForTimeout(1000);
    await page.getByRole('button', { name: 'Add' }).click(); await page.waitForTimeout(1000);


    await page.getByPlaceholder('First Name').fill('Umarali');await page.waitForTimeout(1000);
    await page.getByPlaceholder('Last Name').fill('Mulla'); await page.waitForTimeout(1000);
    await page.getByPlaceholder('name@example.com').fill('umaralimulla123@gmail.com'); await page.waitForTimeout(1000);
    await page.getByPlaceholder('Age').fill('24'); await page.waitForTimeout(1000);
    await page.getByPlaceholder('Salary').fill('9000'); await page.waitForTimeout(1000);
    await page.getByPlaceholder('Department').fill('AT'); await page.waitForTimeout(1000);

    await page.locator('#submit').click();
})