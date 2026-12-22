import {test,expect} from "@playwright/test"

test('quantity must be a whole number from 1 to 5. Anything else returns 400',async({page})=>{
    await page.goto("http://localhost:5173/");
    await page.pause();
  await page.getByRole('spinbutton', { name: 'Quantity for Blender' }).fill('05');
  await page.getByTestId('product-1').getByRole('button', { name: 'Add to Cart' });
  await page.getByRole('spinbutton', { name: 'Quantity for Blender' }).fill('5');
  await page.getByTestId('product-1').getByRole('button', { name: 'Add to Cart' });

  
 const response = await page.waitForResponse(
    (res) => res.url().includes('/api/cart/items') && res.status() === 400
  );
  expect(response.status()).toBe(400);
})