import { test, expect } from '@playwright/test';

test('Login and Logout to OrangeHRM', async ({ page }) => {

    // 1. Navigate to OrangeHRM login page
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
0
    // 2. Enter username
    await page.getByPlaceholder('Username').fill('Admin');

    // 3. Enter password
    await page.getByPlaceholder('Password').fill('admin123');

    // 4. Click Login button
    await page.getByRole('button', { name: 'Login' }).click();

    // 5. Verify successful login
    await expect(page).toHaveURL(/dashboard/);
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();

    // 6. Click profile dropdown
    await page.getByAltText('profile picture').click();

    // 7. Click Logout
    await page.getByRole('menuitem', { name: 'Logout' }).click();

    // 8. Verify successful logout
    await expect(page).toHaveURL(/auth\/login/);
    await expect(page.getByPlaceholder('Username')).toBeVisible();

});