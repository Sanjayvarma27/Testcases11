import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {

await page.goto('https://automationexercise.com/');
await expect(page.getByRole('link',{name :'Website for automation practice'})).toBeVisible();
await page.locator("//i[@class='fa fa-shopping-cart']").first().click();

await page.getByPlaceholder('Your email address').scrollIntoViewIfNeeded();
await page.getByPlaceholder('Your email address').fill("sagisanjayvarma@gmail.com");
//await page.locator("//i[@id='susbscribe_email']").fill("sagisanjayvarma@gmail.com");
await page.locator("//i[@class='fa fa-arrow-circle-o-right']").click();
await expect(page.getByText("You have been successfully subscribed!")).toBeVisible();

console.log("test cases 11 is passed");




});