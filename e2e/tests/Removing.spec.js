import {test,expect} from "@playwright/test"

test("Removing an item takes it out of the cart and returns the updated cart.",async({page})=>{
    await page.goto("http://localhost:5173/");
    await page.pause()
  await page.getByTestId('product-1').getByRole('button', { name: 'Add to Cart' }).click();
  await page.getByTestId('product-2').getByRole('button', { name: 'Add to Cart' }).click();
  await page.getByTestId('product-3').getByRole('button', { name: 'Add to Cart' }).click();
  await page.getByTestId('cart-item-1').getByRole('button', { name: 'Remove' }).click();
  await page.getByTestId('cart-item-2').getByRole('button', { name: 'Remove' }).click();
  await page.getByTestId('cart-item-3').getByRole('button', { name: 'Remove' }).click();
  await page.locator('body').press('ControlOrMeta+r');
  await page.getByTestId('empty-cart').click();
});

