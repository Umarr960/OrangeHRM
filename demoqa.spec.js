import {test , expect} from '@playwright/test';
test('login to demoqa',async({page})=>{
    await page.goto('https://demoqa.com/'); page.setDefaultTimeout(3000);

    await page.getByText("Elements").click(); page.setDefaultTimeout(3000);

    await page.getByText("Text Box").click(); page.setDefaultTimeout(3000);

    await page.getByPlaceholder('Full Name').fill('Umarali'); page.setDefaultTimeout(3000);
    await page.getByPlaceholder('name@example.com').fill('umaralimulla123@gmail.com'); page.setDefaultTimeout(3000);
    await page.getByPlaceholder('Current Address').fill('warje'); page.setDefaultTimeout(3000);

    await page.locator('#permanentAddress').fill('warje'); page.setDefaultTimeout(3000);
    await page.locator('#submit').click(); page.setDefaultTimeout(3000);
})